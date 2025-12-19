import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const StudentDashboard = () => {
    const { logout, user } = useAuth();
    const [performance, setPerformance] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // In a real app we'd get ID from token or context properly
                // Here we might fail if we don't have a specific student ID logic 
                // mapped to the user ID easily without an endpoint /me/student-profile.
                // For demo, we'll try to fetch for ID=1 or just handle empty state graciously.
                // Ideally, fetch '/students/me/performance'
                // But for now let's mock the data if call fails or just show structure

                // const res = await api.get(`/students/${user.id}/performance`);
                // setPerformance(res.data);

                // MOCK DATA FOR UI VISUALIZATION
                setPerformance({
                    grades: [
                        { course_name: 'Math', final_score: 85 },
                        { course_name: 'Science', final_score: 78 },
                        { course_name: 'History', final_score: 92 },
                        { course_name: 'Art', final_score: 88 },
                    ],
                    prediction: {
                        predicted_final_score: 82.5,
                        risk_level: 'Low'
                    }
                });
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [user]);

    if (loading) return <div className="p-8">Loading...</div>;

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Student Dashboard</h1>
                <button onClick={logout} className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">Logout</button>
            </div>

            {performance ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Performance Overview */}
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-xl font-semibold mb-4">Performance Overview</h2>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={performance.grades}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="course_name" />
                                    <YAxis domain={[0, 100]} />
                                    <Tooltip />
                                    <Legend />
                                    <Bar dataKey="final_score" fill="#2563eb" name="Final Score" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Prediction & Risk */}
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-xl font-semibold mb-4">AI Prediction Analysis</h2>
                        <div className="flex flex-col items-center justify-center h-64 space-y-4">
                            <div className="text-center">
                                <p className="text-gray-500">Predicted Semester Score</p>
                                <p className="text-4xl font-bold text-blue-600">{performance.prediction?.predicted_final_score || 'N/A'}</p>
                            </div>

                            <div className="w-full border-t border-gray-200"></div>

                            <div className="text-center">
                                <p className="text-gray-500">Risk Level</p>
                                <div className={`inline-block px-4 py-2 mt-2 rounded-full text-white font-bold
                                    ${performance.prediction?.risk_level === 'High' ? 'bg-red-500' :
                                        performance.prediction?.risk_level === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'}`}>
                                    {performance.prediction?.risk_level || 'Unknown'}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <p>No performance data available.</p>
            )}
        </div>
    );
};

export default StudentDashboard;
