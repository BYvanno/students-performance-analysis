import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const LecturerDashboard = () => {
    const { logout } = useAuth();
    const [formData, setFormData] = useState({
        studentId: '',
        courseId: '',
        attendance: '',
        assignment: '',
        quiz: '',
        midterm: '',
        studyHours: '',
        prevGpa: ''
    });
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/students/grade', formData);
            setMessage('Grade added and prediction updated!');
            // Reset form
            setFormData({
                studentId: '', courseId: '', attendance: '', assignment: '', quiz: '', midterm: '', studyHours: '', prevGpa: ''
            });
        } catch (error) {
            setMessage('Error adding grade.');
            console.error(error);
        }
    };

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Lecturer Dashboard</h1>
                <button onClick={logout} className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">Logout</button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto">
                <h2 className="text-xl font-semibold mb-4">Input Student Grades</h2>
                {message && <p className="mb-4 text-green-600 font-semibold">{message}</p>}

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input name="studentId" placeholder="Student ID" value={formData.studentId} onChange={handleChange} className="border p-2 rounded" required />
                    <input name="courseId" placeholder="Course ID" value={formData.courseId} onChange={handleChange} className="border p-2 rounded" required />

                    <input name="attendance" type="number" placeholder="Attendance %" value={formData.attendance} onChange={handleChange} className="border p-2 rounded" />
                    <input name="assignment" type="number" placeholder="Assignment Score" value={formData.assignment} onChange={handleChange} className="border p-2 rounded" />

                    <input name="quiz" type="number" placeholder="Quiz Score" value={formData.quiz} onChange={handleChange} className="border p-2 rounded" />
                    <input name="midterm" type="number" placeholder="Midterm Score" value={formData.midterm} onChange={handleChange} className="border p-2 rounded" />

                    <input name="studyHours" type="number" placeholder="Study Hours/Week" value={formData.studyHours} onChange={handleChange} className="border p-2 rounded" />
                    <input name="prevGpa" type="number" step="0.1" placeholder="Previous GPA" value={formData.prevGpa} onChange={handleChange} className="border p-2 rounded" />

                    <div className="md:col-span-2">
                        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Submit Grade & Predict</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LecturerDashboard;
