import React, { useEffect, useState } from 'react';
import { fetchAdminMarriages, deleteAdminMarriage, approveAdminMarriage, createAdminMarriage, updateAdminMarriage } from '../../services/api';
import { useToast } from '../../components/ToastProvider';
import { formatDate } from '../../utils/date';
import Loader from '../../components/Loader';
import NoticeForm from '../../components/admin/NoticeForm';
import BackButton from '../../components/BackButton';

function ManageNotices() {
    const [notices, setNotices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [currentNotice, setCurrentNotice] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const { showToast } = useToast();

    const loadNotices = async () => {
        try {
            setLoading(true);
            const data = await fetchAdminMarriages();
            setNotices(data.data || []);
        } catch (error) {
            showToast('Error loading notices.', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadNotices();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this notice?')) return;
        try {
            await deleteAdminMarriage(id);
            showToast('Notice deleted successfully.');
            loadNotices();
        } catch (error) {
            showToast('Failed to delete notice.', 'error');
        }
    };

    const handleApprove = async (id) => {
        try {
            await approveAdminMarriage(id);
            showToast('Notice approved and published.');
            loadNotices();
        } catch (error) {
            showToast('Approval failed.', 'error');
        }
    };

    const handleSubmit = async (formData) => {
        try {
            setSubmitting(true);
            if (currentNotice) {
                await updateAdminMarriage(currentNotice._id, formData);
                showToast('Notice updated successfully.');
            } else {
                await createAdminMarriage(formData);
                showToast('Notice created successfully.');
            }
            setIsEditing(false);
            setCurrentNotice(null);
            loadNotices();
        } catch (error) {
            showToast('Operation failed. Please check inputs.', 'error');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading && notices.length === 0) return <Loader />;

    if (isEditing) {
        return (
            <div className="space-y-8 animate-fade-in">
                <header className="flex items-center justify-between">
                    <h2 className="text-2xl font-black text-slate-900">
                        {currentNotice ? 'Modify Record' : 'Create New Notice'}
                    </h2>
                    <button onClick={() => { setIsEditing(false); setCurrentNotice(null); }} className="text-slate-400 font-bold hover:text-slate-900">
                        Close Form
                    </button>
                </header>
                <NoticeForm
                    initialData={currentNotice}
                    onSubmit={handleSubmit}
                    onCancel={() => { setIsEditing(false); setCurrentNotice(null); }}
                    submitting={submitting}
                />
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-fade-in">
            <BackButton />
            <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div>
                    <h2 className="text-2xl md:text-3xl font-black text-slate-900">Notice Management</h2>
                    <p className="text-slate-500 font-medium text-sm">Review, verify and moderate all civic filings.</p>
                </div>
                <button
                    onClick={() => setIsEditing(true)}
                    className="btn-premium flex items-center gap-2 w-full sm:w-auto justify-center"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                    Add New Entry
                </button>
            </header>

            <div className="card-premium !p-0 overflow-hidden shadow-xl border-slate-200">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Parties Involved</th>
                                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Location</th>
                                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Marriage Date</th>
                                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 italic font-medium text-slate-700">
                            {notices.map((n) => (
                                <tr key={n._id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-5 not-italic">
                                        <div className="flex items-center gap-3">
                                            <div className="flex -space-x-3">
                                                <img src={n.groomPhoto || 'https://via.placeholder.com/40'} className="w-8 h-8 rounded-lg ring-2 ring-white object-cover" />
                                                <img src={n.bridePhoto || 'https://via.placeholder.com/40'} className="w-8 h-8 rounded-lg ring-2 ring-white object-cover" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-slate-900">{n.groomName} & {n.brideName}</p>
                                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">ID: {n._id.substring(n._id.length - 8).toUpperCase()}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <p className="text-xs font-bold text-slate-600">{n.district}</p>
                                        <p className="text-[10px] text-slate-400 uppercase tracking-widest">{n.state}</p>
                                    </td>
                                    <td className="px-6 py-5 text-xs font-bold font-mono text-indigo-600">
                                        {formatDate(n.intendedMarriageDate)}
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${n.status === 'approved'
                                            ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                                            : n.status === 'pending'
                                                ? 'bg-amber-50 text-amber-600 border-amber-100'
                                                : 'bg-rose-50 text-rose-600 border-rose-100'
                                            }`}>
                                            {n.status?.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5 text-right">
                                        <div className="flex justify-end gap-2">
                                            {n.status === 'PENDING' && (
                                                <button
                                                    onClick={() => handleApprove(n._id)}
                                                    className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors border border-emerald-100"
                                                    title="Approve Notice"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
                                                </button>
                                            )}
                                            <button
                                                onClick={() => { setCurrentNotice(n); setIsEditing(true); }}
                                                className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors border border-indigo-100"
                                                title="Edit"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                            </button>
                                            <button
                                                onClick={() => handleDelete(n._id)}
                                                className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors border border-rose-100"
                                                title="Delete"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {notices.length === 0 && (
                    <div className="py-20 text-center">
                        <p className="text-slate-400 font-bold">No Records Found</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ManageNotices;
