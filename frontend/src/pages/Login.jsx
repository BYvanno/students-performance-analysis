import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('student'); // Default for register
    const [fullName, setFullName] = useState('');
    const [studentId, setStudentId] = useState('');

    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        if (isLogin) {
            try {
                await login(username, password);
                const storedRole = localStorage.getItem('role');
                if (storedRole === 'admin') navigate('/admin');
                else if (storedRole === 'lecturer') navigate('/lecturer');
                else navigate('/student');
            } catch (err) {
                setError('Invalid credentials');
            }
        } else {
            // Register
            try {
                await api.post('/auth/register', {
                    username,
                    password,
                    role,
                    fullName: role === 'student' ? fullName : undefined,
                    studentId: role === 'student' ? studentId : undefined
                });
                setMessage('Registration successful! Please login.');
                setIsLogin(true);
            } catch (err) {
                setError(err.response?.data?.message || 'Registration failed');
            }
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="px-8 py-6 mt-4 text-left bg-white shadow-lg rounded-lg w-full max-w-md">
                <h3 className="text-2xl font-bold text-center">{isLogin ? 'Login' : 'Register'}</h3>
                {message && <p className="text-green-500 text-sm mt-2 text-center">{message}</p>}

                <form onSubmit={handleSubmit}>
                    <div className="mt-4">
                        <div>
                            <label className="block text-gray-700">Username</label>
                            <input
                                type="text"
                                placeholder="Username"
                                className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>
                        <div className="mt-4">
                            <label className="block text-gray-700">Password</label>
                            <input
                                type="password"
                                placeholder="Password"
                                className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        {!isLogin && (
                            <>
                                <div className="mt-4">
                                    <label className="block text-gray-700">Role</label>
                                    <select
                                        value={role}
                                        onChange={(e) => setRole(e.target.value)}
                                        className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
                                    >
                                        <option value="student">Student</option>
                                        <option value="lecturer">Lecturer</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                </div>
                                {role === 'student' && (
                                    <>
                                        <div className="mt-4">
                                            <label className="block text-gray-700">Full Name</label>
                                            <input
                                                type="text"
                                                placeholder="John Doe"
                                                className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
                                                value={fullName}
                                                onChange={(e) => setFullName(e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="mt-4">
                                            <label className="block text-gray-700">Student ID</label>
                                            <input
                                                type="text"
                                                placeholder="ST12345"
                                                className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
                                                value={studentId}
                                                onChange={(e) => setStudentId(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </>
                                )}
                            </>
                        )}

                        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

                        <div className="flex flex-col items-center justify-between mt-6">
                            <button className="w-full px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-900">
                                {isLogin ? 'Login' : 'Register'}
                            </button>
                            <button
                                type="button"
                                onClick={() => { setIsLogin(!isLogin); setError(''); setMessage(''); }}
                                className="mt-4 text-sm text-blue-600 hover:underline"
                            >
                                {isLogin ? 'Need an account? Register' : 'Already have an account? Login'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
