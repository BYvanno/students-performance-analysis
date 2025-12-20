import pool from '../config/db.js';
import axios from 'axios';

// Get student performance (grades + prediction)
export const getStudentPerformance = async (req, res) => {
    const studentId = req.params.id; // This is the ID from the `students` table, not `users`

    try {
        // 1. Fetch Grades
        const [grades] = await pool.query(
            `SELECT g.*, c.course_name, c.course_code 
             FROM grades g 
             JOIN courses c ON g.course_id = c.id 
             WHERE g.student_id = ?`,
            [studentId]
        );

        if (grades.length === 0) {
            return res.json({ message: 'No grades found', grades: [], prediction: null });
        }

        // 2. Prepare Data for ML (Aggregation or Single Prediction?)
        // Assuming we predict based on the LATEST course or an AVERAGE. 
        // For simplicity, let's take the average of all courses to predict overall semester performance.

        const avgStats = {
            attendance_rate: 0,
            assignment_score: 0,
            quiz_score: 0,
            midterm_score: 0,
            study_hours: 0,
            previous_gpa: 0
        };

        grades.forEach(g => {
            avgStats.attendance_rate += g.attendance_rate;
            avgStats.assignment_score += g.assignment_score;
            avgStats.quiz_score += g.quiz_score;
            avgStats.midterm_score += g.midterm_score;
            avgStats.study_hours += g.study_hours_per_week;
            avgStats.previous_gpa = g.previous_gpa; // Assuming GPA is constant or taking last
        });

        const count = grades.length;
        if (count > 0) {
            avgStats.attendance_rate /= count;
            avgStats.assignment_score /= count;
            avgStats.quiz_score /= count;
            avgStats.midterm_score /= count;
            avgStats.study_hours /= count;
        }

        // 3. Call ML API
        let prediction = null;
        try {
            const mlServiceUrl = process.env.ML_SERVICE_URL || 'http://localhost:8000';
            const mlResponse = await axios.post(`${mlServiceUrl}/predict`, avgStats);
            prediction = mlResponse.data;

            // 4. Save Prediction
            await pool.query(
                'INSERT INTO predictions (student_id, predicted_final_score, risk_level) VALUES (?, ?, ?)',
                [studentId, prediction.predicted_final_score, prediction.risk_level]
            );

        } catch (mlError) {
            console.error('ML Service Error:', mlError.message);
            // Don't fail the request, just return w/o prediction
        }

        res.json({
            studentId,
            grades,
            averageStats: avgStats,
            prediction
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Add Grade (Lecturer)
export const addGrade = async (req, res) => {
    // Inputs are likely Codes (e.g. ST12345, CS101), not internal IDs
    const { studentId: studentCode, courseId: courseCode, attendance, assignment, quiz, midterm, studyHours, prevGpa } = req.body;

    try {
        // 1. Resolve Student ID
        const [students] = await pool.query('SELECT id FROM students WHERE student_code = ?', [studentCode]);
        if (students.length === 0) {
            return res.status(404).json({ message: `Student with code ${studentCode} not found` });
        }
        const internalStudentId = students[0].id;

        // 2. Resolve or Create Course ID
        let internalCourseId;
        const [courses] = await pool.query('SELECT id FROM courses WHERE course_code = ?', [courseCode]);

        if (courses.length > 0) {
            internalCourseId = courses[0].id;
        } else {
            // Auto-create course if not exists (for prototype simplicity)
            const [newCourse] = await pool.query(
                'INSERT INTO courses (course_code, course_name) VALUES (?, ?)',
                [courseCode, courseCode] // Use code as name for now
            );
            internalCourseId = newCourse.insertId;
        }

        // 3. Insert Grade
        await pool.query(
            `INSERT INTO grades 
            (student_id, course_id, attendance_rate, assignment_score, quiz_score, midterm_score, study_hours_per_week, previous_gpa)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [internalStudentId, internalCourseId, attendance, assignment, quiz, midterm, studyHours, prevGpa]
        );

        // 4. Trigger Prediction Update immediately
        // Fetch aggregated data for this student
        const [grades] = await pool.query(`SELECT * FROM grades WHERE student_id = ?`, [internalStudentId]);

        let avgStats = {
            attendance: 0, assignment: 0, quiz: 0, midterm: 0, studyHours: 0, prevGpa: 0
        };
        const count = grades.length;
        grades.forEach(g => {
            avgStats.attendance += g.attendance_rate;
            avgStats.assignment += g.assignment_score;
            avgStats.quiz += g.quiz_score;
            avgStats.midterm += g.midterm_score;
            avgStats.studyHours += g.study_hours_per_week;
            avgStats.prevGpa = g.previous_gpa;
        });

        // Compute averages
        Object.keys(avgStats).forEach(k => avgStats[k] /= count);

        // Call ML API
        try {
            const mlServiceUrl = process.env.ML_SERVICE_URL || 'http://localhost:8000';
            const mlResponse = await axios.post(`${mlServiceUrl}/predict`, {
                attendance: avgStats.attendance,
                assignment: avgStats.assignment,
                quiz: avgStats.quiz,
                midterm: avgStats.midterm,
                study_hours: avgStats.studyHours,
                prev_gpa: avgStats.prevGpa
            });
            const { predicted_final_score, risk_level } = mlResponse.data;

            await pool.query(
                'INSERT INTO predictions (student_id, predicted_final_score, risk_level) VALUES (?, ?, ?)',
                [internalStudentId, predicted_final_score, risk_level]
            );
        } catch (err) {
            console.error("ML prediction failed during grade add:", err.message);
        }

        res.status(201).json({ message: 'Grade added and prediction updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error: ' + error.message });
    }
};
