import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

/**
 * Reusable BackButton component for navigation
 */
const BackButton = () => {
    const navigate = useNavigate();

    return (
        <button
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 backdrop-blur-md border border-slate-200 text-slate-600 hover:text-indigo-600 hover:bg-white hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300 active:scale-95 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            aria-label="Go back"
        >
            <div className="p-1 rounded-full bg-slate-100 group-hover:bg-indigo-50 transition-colors">
                <ChevronLeft size={18} className="group-hover:translate-x-[-1px] transition-transform" />
            </div>
            <span className="text-sm font-bold tracking-tight">Back</span>
        </button>
    );
};

export default BackButton;
