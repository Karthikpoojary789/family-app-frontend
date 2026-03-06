import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, BookOpen, Heart, ArrowRight, ShieldCheck } from 'lucide-react';

const FamilyAwarenessPage = ({ onLogin, onRegister }) => {
    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center animate-fade-in relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-600 via-indigo-400 to-indigo-600"></div>
            <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-indigo-50 rounded-full blur-[100px] opacity-60"></div>
            <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-slate-50 rounded-full blur-[100px] opacity-60"></div>

            <div className="max-w-3xl w-full relative z-10 space-y-12">
                {/* Header */}
                <header className="space-y-6">
                    <div className="flex justify-center">
                        <div className="w-20 h-20 bg-white rounded-[2rem] shadow-2xl border border-slate-100 flex items-center justify-center text-indigo-600">
                            <Users size={40} strokeWidth={1.5} />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
                            Families Deserve Awareness
                        </h1>
                        <div className="flex items-center justify-center gap-2">
                            <span className="h-px w-8 bg-slate-200"></span>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">Civic Responsibility Protocol</span>
                            <span className="h-px w-8 bg-slate-200"></span>
                        </div>
                    </div>
                </header>

                {/* Message Content */}
                <div className="bg-white/40 backdrop-blur-xl border border-white p-8 md:p-12 rounded-[3rem] shadow-2xl shadow-indigo-500/5 space-y-8 text-left relative overflow-hidden">
                    <div className="flex flex-col gap-6 text-slate-600 leading-relaxed font-medium">
                        <p className="text-lg text-slate-900 font-black italic border-l-4 border-indigo-600 pl-6 py-2 bg-indigo-50/50 rounded-r-xl">
                            "Marriage is a legal and personal decision between two individuals. When all legal requirements and valid documentation are fulfilled, the law protects the rights of the couple to marry."
                        </p>

                        <div className="space-y-4">
                            <div className="flex gap-4 items-start">
                                <div className="mt-1 w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 shrink-0">
                                    <Heart size={12} fill="currentColor" />
                                </div>
                                <p>However, marriage is also a deeply meaningful event within families and communities.</p>
                            </div>

                            <div className="flex gap-4 items-start">
                                <div className="mt-1 w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 shrink-0">
                                    <BookOpen size={12} />
                                </div>
                                <p>
                                    In many situations, parents and guardians learn about their children's marriage only after it has already happened.
                                    This can be emotionally difficult for families who wish to remain involved in important moments of their children's lives.
                                </p>
                            </div>
                        </div>

                        <div className="bg-slate-900 text-slate-200 p-8 rounded-[2rem] shadow-xl space-y-4">
                            <div className="flex items-center gap-3 text-indigo-400 font-black text-[10px] uppercase tracking-widest">
                                <ShieldCheck size={16} />
                                Constitutional Alignment
                            </div>
                            <p className="text-sm font-bold leading-relaxed">
                                This platform does not aim to oppose the law or interfere with lawful marriages.
                                Instead, it explores how digital transparency can make public marriage notices more accessible so that families, guardians, and communities can stay informed.
                            </p>
                            <p className="text-xs text-slate-400 font-medium">
                                The goal is not to separate couples, but simply to promote awareness and transparency in civic records.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
                    <button
                        onClick={onRegister}
                        className="group w-full sm:w-auto px-10 py-5 bg-indigo-600 text-white rounded-2xl font-black text-sm hover:bg-indigo-700 hover:shadow-2xl hover:shadow-indigo-500/40 transition-all duration-500 active:scale-95 flex items-center justify-center gap-3"
                    >
                        Register Here
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button
                        onClick={onLogin}
                        className="group w-full sm:w-auto px-10 py-5 bg-white text-slate-900 border border-slate-200 rounded-2xl font-black text-sm hover:bg-slate-50 hover:border-slate-300 hover:shadow-xl transition-all duration-500 active:scale-95"
                    >
                        Digital Login
                    </button>
                </div>

                {/* Footer Note */}
                <footer className="pt-6">
                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">
                        Official Awareness Portal • 2026
                    </p>
                </footer>
            </div>
        </div>
    );
};

export default FamilyAwarenessPage;
