import React from 'react';

const LoadingScreen = () => {
    return (
        <div className="fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center p-6 text-center animate-fade-in">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-50"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 opacity-50"></div>

            <div className="relative max-w-xl space-y-10">
                {/* Logo Icon */}
                <div className="flex justify-center">
                    <div className="w-24 h-24 bg-white rounded-3xl shadow-2xl flex items-center justify-center border border-slate-100 relative group overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-transparent"></div>
                        <svg className="w-12 h-12 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                    </div>
                </div>

                {/* Branding */}
                <div className="space-y-3">
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center justify-center gap-3">
                        Civic Marriage Notices
                    </h1>
                    <div className="flex items-center justify-center gap-2">
                        <span className="h-px w-8 bg-slate-200"></span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">Official Transparency Portal</span>
                        <span className="h-px w-8 bg-slate-200"></span>
                    </div>
                </div>

                {/* Message */}
                <div className="bg-slate-50/80 backdrop-blur-sm border border-slate-100 p-8 rounded-[2rem] shadow-sm">
                    <p className="text-slate-600 leading-relaxed font-medium text-sm italic">
                        "Marriage is a personal choice, but families deserve awareness.
                        This platform promotes transparency by allowing public access to marriage notices before they are finalized."
                    </p>
                </div>

                {/* Spinner */}
                <div className="flex flex-col items-center gap-4">
                    <div className="relative">
                        <div className="w-10 h-10 border-4 border-slate-100 rounded-full"></div>
                        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin absolute top-0 left-0 shadow-lg shadow-indigo-500/20"></div>
                    </div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest animate-pulse">
                        Establishing Secure Connection (10s)...
                    </span>
                </div>
            </div>
        </div>
    );
};

export default LoadingScreen;
