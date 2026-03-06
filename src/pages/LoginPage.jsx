import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, Loader2 } from 'lucide-react';
import BackButton from '../components/BackButton';

const LoginPage = ({ onBack, onAuthSuccess }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        setLoading(true);
        setError('');

        // Mock login logic with localStorage
        setTimeout(() => {
            try {
                const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
                const user = registeredUsers.find(u => u.email === email && u.password === password);

                if (user) {
                    if (onAuthSuccess) {
                        onAuthSuccess();
                    } else {
                        navigate('/initiative');
                    }
                } else {
                    setError('Invalid email or password. Please register first.');
                    setLoading(false);
                }
            } catch (err) {
                setError('Authentication service error. Please try again.');
                setLoading(false);
            }
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 animate-fade-in relative overflow-hidden">
            {/* Decorative Gradients */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-600 via-indigo-400 to-indigo-600"></div>
            <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-indigo-50 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-slate-100 rounded-full blur-3xl opacity-50"></div>

            {/* Navigation */}
            <div className="absolute top-8 left-8">
                <Link
                    to="/"
                    className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 backdrop-blur-md border border-slate-200 text-slate-600 hover:text-indigo-600 hover:bg-white hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300 active:scale-95 focus:outline-none"
                >
                    <div className="p-1 rounded-full bg-slate-100 group-hover:bg-indigo-50 transition-colors">
                        <svg className="w-4 h-4 group-hover:translate-x-[-1px] transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                        </svg>
                    </div>
                    <span className="text-sm font-bold tracking-tight">Back</span>
                </Link>
            </div>

            <div className="w-full max-w-md relative z-10">
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-xl border border-slate-100 mb-6 group hover:scale-105 transition-transform duration-500">
                        <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.14A15 15 0 0110 3m4.308 2.93A15.002 15.002 0 0115 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.14A15 15 0 0110 3m4.308 2.93A15.002 15.002 0 0115 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.14A15 15 0 0110 3m4.308 2.93A15.002 15.002 0 0115 11" />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Sign in to Civic Marriage Notices</h1>
                    <p className="text-slate-500 font-medium text-sm italic">Access your account to manage or view public records.</p>
                </div>

                <div className="card-premium !p-10 bg-white/80 backdrop-blur-xl border-white shadow-2xl shadow-slate-200">
                    <form onSubmit={handleLogin} className="space-y-6">
                        {error && (
                            <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 text-xs font-bold animate-shake text-center">
                                {error}
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Official Email</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 group-focus-within:text-indigo-600 transition-colors" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@gov.demo"
                                    className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none font-medium text-slate-900 placeholder:text-slate-300"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Secure Password</label>
                                <button type="button" className="text-[10px] font-bold text-indigo-600 hover:text-indigo-400 transition-colors uppercase tracking-widest">Forgot?</button>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 group-focus-within:text-indigo-600 transition-colors" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-3.5 pl-12 pr-12 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none font-medium text-slate-900 placeholder:text-slate-300"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                                >
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-slate-900 text-white rounded-xl py-4 font-black text-sm hover:bg-indigo-600 hover:shadow-xl hover:shadow-indigo-500/30 transition-all duration-300 active:scale-95 disabled:opacity-70 flex items-center justify-center gap-3"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Verifying Identity...
                                </>
                            ) : (
                                'Sign In'
                            )}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-sm font-medium text-slate-500">
                        Don't have an account?{' '}
                        <Link to="/register" className="text-indigo-600 font-bold hover:underline decoration-2 underline-offset-4 decoration-indigo-200">
                            Register Here
                        </Link>
                    </p>
                </div>

                <div className="mt-12 flex justify-center gap-8">
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Secure TLS 1.3</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">EU Data Protected</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
