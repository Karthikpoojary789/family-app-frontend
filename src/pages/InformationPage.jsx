import React from 'react';
import { Shield, Info, Eye, Users, ArrowRight } from 'lucide-react';

const InformationPage = ({ onContinue }) => {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 animate-fade-in py-20">
            <div className="max-w-3xl w-full">
                {/* Header Section */}
                <header className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 text-white rounded-2xl shadow-xl shadow-indigo-200 mb-6">
                        <Shield size={32} />
                    </div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-4">
                        Public Notice Transparency Initiative
                    </h1>
                    <p className="text-indigo-600 font-bold uppercase tracking-widest text-xs">
                        Official Platform Disclaimer & Purpose
                    </p>
                </header>

                {/* Content Card */}
                <div className="card-premium !p-12 space-y-8 bg-white shadow-2xl shadow-slate-200/60 border-slate-200/60">
                    <div className="space-y-6 text-slate-600 leading-relaxed font-medium">
                        <p className="text-lg text-slate-900 font-bold">
                            This platform is a digital demonstration project designed to improve transparency in civic marriage notices.
                        </p>

                        <p>
                            Its purpose is not to interfere with lawful marriages or separate couples. Marriages conducted according to legal requirements, valid documentation, and applicable laws remain fully protected.
                        </p>

                        <div className="grid md:grid-cols-2 gap-8 py-4">
                            <div className="flex gap-4">
                                <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 shrink-0">
                                    <Eye size={20} />
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 mb-1">Digital Accessibility</h3>
                                    <p className="text-xs">Exploring how physical notice boards can be modernized for wider community reach.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 shrink-0">
                                    <Users size={20} />
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 mb-1">Social Harmony</h3>
                                    <p className="text-xs">Supporting the balance between legal rights and traditional family awareness.</p>
                                </div>
                            </div>
                        </div>

                        <p>
                            Traditionally, marriage notices are displayed on physical notice boards in registration offices. This project explores how such public notices could be made more accessible through digital platforms, allowing information to reach families and communities more easily.
                        </p>

                        <p>
                            Marriage is both a legal process and an important social event in people’s lives. While the law protects the rights of adults to marry, awareness within families is also an important aspect of human relationships and social harmony.
                        </p>

                        <div className="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
                            <p className="text-indigo-900 text-sm font-bold">
                                Therefore, the goal of this platform is not to oppose existing laws, but to demonstrate how technology can make public notice systems more transparent and accessible.
                            </p>
                        </div>
                    </div>

                    {/* Action Button */}
                    <div className="pt-8 flex justify-center">
                        <button
                            onClick={onContinue}
                            className="group flex items-center gap-3 px-10 py-4 bg-slate-900 text-white rounded-2xl font-black text-sm hover:bg-indigo-600 hover:shadow-2xl hover:shadow-indigo-500/40 transition-all duration-500 active:scale-95"
                        >
                            Continue to Platform
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>

                {/* Footer */}
                <footer className="mt-12 text-center">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">
                        Digital Governance Prototype • 2026 CivicTech
                    </p>
                </footer>
            </div>
        </div>
    );
};

export default InformationPage;
