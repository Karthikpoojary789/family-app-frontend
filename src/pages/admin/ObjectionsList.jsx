import React, { useEffect, useState } from 'react';
import { fetchAdminObjections } from '../../services/api';
import { formatDate } from '../../utils/date';
import Loader from '../../components/Loader';
import BackButton from '../../components/BackButton';
import { useToast } from '../../components/ToastProvider';

function ObjectionsList() {
    const [objections, setObjections] = useState([]);
    const [loading, setLoading] = useState(true);
    const { showToast } = useToast();

    useEffect(() => {
        async function loadObjections() {
            try {
                const data = await fetchAdminObjections();
                setObjections(data.data || []);
            } catch (error) {
                showToast('Failed to load objections.', 'error');
            } finally {
                setLoading(false);
            }
        }
        loadObjections();
    }, [showToast]);

    if (loading) return <Loader />;

    return (
        <div className="space-y-8 animate-fade-in">
            <BackButton />
            <header className="space-y-2 text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-black text-slate-900 line-clamp-1">Legal Objections</h2>
                <p className="text-slate-500 font-medium text-sm">Review formal challenges to pending marriage notices.</p>
            </header>

            <div className="grid gap-6">
                {objections.map((obj) => (
                    <div key={obj._id} className="card-premium group hover:border-indigo-200 transition-all !p-8 flex flex-col md:flex-row gap-8">
                        <div className="md:w-64 flex-shrink-0">
                            <div className="mb-4">
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Target Notice</span>
                                <p className="text-sm font-bold text-indigo-600 font-mono">#{obj.marriageNoticeId?.substring(obj.marriageNoticeId.length - 8).toUpperCase() || 'UNLINKED'}</p>
                            </div>
                            <div className="mb-4">
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Submitted On</span>
                                <p className="text-xs font-bold text-slate-700">{formatDate(obj.createdAt)}</p>
                            </div>
                            <div className="px-4 py-2 bg-rose-50 text-rose-600 rounded-xl border border-rose-100 text-[10px] font-bold text-center uppercase tracking-widest">
                                Pending Review
                            </div>
                        </div>

                        <div className="flex-1 space-y-6">
                            <div>
                                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Objector Details</h3>
                                <div className="flex items-center gap-2">
                                    <p className="text-lg font-bold text-slate-900">{obj.name}</p>
                                    <span className="text-slate-300">•</span>
                                    <p className="text-sm font-medium text-slate-500">{obj.contact}</p>
                                </div>
                            </div>

                            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 italic">Stated Legal Grounds</h3>
                                <p className="text-slate-700 leading-relaxed text-sm font-medium">
                                    "{obj.reason}"
                                </p>
                            </div>

                            <div className="flex justify-end gap-3 pt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="px-6 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all">
                                    View Notice
                                </button>
                                <button className="px-6 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-lg shadow-indigo-500/30 hover:bg-indigo-500 transition-all">
                                    Mark as Reviewed
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {objections.length === 0 && (
                    <div className="py-20 text-center card-premium border-dashed border-2">
                        <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                        </div>
                        <p className="text-slate-400 font-bold">Clear Inbox: No pending objections found.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ObjectionsList;
