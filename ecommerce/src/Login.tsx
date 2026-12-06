
import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL;

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async () => {
        if (!username || !password) {
            setError('Please enter username and password');
            return;
        }

        try {
            setLoading(true);
            setError('');

            const response = await axios.post(
                `${API_URL}/api/users/login`,
                { username, password }
            );

            if (response.status === 200 && response.data.status === 1) {
                localStorage.setItem('username', username);
                localStorage.setItem('password', password);
                navigate('/');
            } else {
                setError('Invalid username or password');
            }
        } catch (err) {
            setError('Login failed. Please check your credentials.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090f] px-5 py-12">

            {/* Background Glow */}
            <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-purple-600/15 blur-[120px]" />
            <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-blue-600/15 blur-[120px]" />

            {/* Login Card */}
            <div className="relative w-full max-w-md animate-[fadeIn_0.6s_ease-out]">

                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-10">

                    {/* Header */}
                    <div className="mb-8 text-center">

                        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 text-3xl font-bold text-white shadow-lg shadow-purple-900/40">
                            E
                        </div>

                        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
                            Welcome Back
                        </p>

                        <h1 className="text-3xl font-bold tracking-tight text-white">
                            Sign In
                        </h1>

                        <p className="mt-2 text-gray-400">
                            Login to access your collection.
                        </p>
                    </div>

                    {/* Form */}
                    <div className="space-y-5">

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-300">
                                Username
                            </label>

                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Enter your username"
                                className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3.5 text-white outline-none transition-all duration-300 placeholder:text-gray-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-300">
                                Password
                            </label>

                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') handleSubmit();
                                }}
                                className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3.5 text-white outline-none transition-all duration-300 placeholder:text-gray-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                            />
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                                {error}
                            </div>
                        )}

                        {/* Submit */}
                        <button
                            onClick={handleSubmit}
                            disabled={loading}
                            className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-purple-900/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-500/20 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <span className="relative z-10">
                                {loading ? 'Signing In...' : 'Sign In →'}
                            </span>
                        </button>

                    </div>

                    {/* Footer */}
                    <div className="mt-8 border-t border-white/10 pt-6 text-center">
                        <p className="text-sm text-gray-500">
                            Secure access to your product collection
                        </p>
                    </div>

                </div>

            </div>

            <style>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(15px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>

        </div>
    );
};

export default Login;
