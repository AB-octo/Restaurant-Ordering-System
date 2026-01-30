import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Register = ({ onSwitchToLogin }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { register } = useAuth(); // Need to add this to AuthContext

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await register(name, email, password);
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10">
                <div className="flex flex-col items-center mb-10">
                    <div className="w-16 h-16 bg-teal-600 rounded-2xl flex items-center justify-center mb-4">
                        <div className="w-8 h-8 bg-white rounded-full"></div>
                    </div>
                    <h2 className="text-3xl font-black text-gray-900">Foodcode</h2>
                    <p className="text-gray-500 mt-2">Create your account</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                        <div className="bg-red-50 text-red-500 p-4 rounded-xl text-sm font-bold border border-red-100 text-center">
                            {error}
                        </div>
                    )}
                    <div>
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2 px-1">Full Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all font-medium"
                            placeholder="John Doe"
                            required
                        />
                    </div>
                    <div>
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2 px-1">Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all font-medium"
                            placeholder="name@company.com"
                            required
                        />
                    </div>
                    <div>
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2 px-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all font-medium"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-teal-900 text-white font-bold py-4 rounded-2xl hover:bg-teal-950 transform hover:scale-[1.02] transition-all shadow-lg shadow-teal-900/20 mt-4"
                    >
                        Sign Up
                    </button>

                    <div className="text-center mt-6">
                        <p className="text-sm text-gray-400">
                            Already have an account? <span
                                onClick={onSwitchToLogin}
                                className="text-teal-600 font-bold cursor-pointer underline-offset-4 hover:underline"
                            >Sign In</span>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
