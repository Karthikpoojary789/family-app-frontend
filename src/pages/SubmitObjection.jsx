import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { submitObjection } from '../services/api';
import { useToast } from '../components/ToastProvider';

function SubmitObjection() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: '',
    contact: '',
    reason: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.contact.trim() || !form.reason.trim()) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }
    try {
      setSubmitting(true);
      await submitObjection(id, form);
      showToast('Objection submitted for review.');
      navigate(`/notices/${id}`);
    } catch (error) {
      showToast('Unable to submit objection. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container-page py-12 animate-fade-in">
      <div className="max-w-2xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Raise Objection</h1>
          <p className="text-lg text-slate-600">
            Submit a formal legal objection for marriage notice <span className="text-indigo-600 font-mono">#{id.substring(0, 8).toUpperCase()}</span>
          </p>
        </header>

        <form onSubmit={handleSubmit} className="card-premium !p-10 space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-900">Full Legal Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-300"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-900">Contact Method</label>
              <input
                type="text"
                name="contact"
                value={form.contact}
                onChange={handleChange}
                placeholder="Email or phone..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-300"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-900">Legal Grounds for Objection</label>
            <textarea
              name="reason"
              value={form.reason}
              onChange={handleChange}
              rows={6}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-300 resize-none"
              placeholder="Please provide specific legal reasons (e.g., existing marriage, minor status, etc.)"
            />
          </div>

          <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 flex gap-4">
            <div className="h-10 w-10 bg-amber-500 rounded-xl flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-amber-200">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            </div>
            <p className="text-xs text-amber-800 font-medium leading-relaxed">
              False submissions are punishable by law. Ensure all information provided is accurate and based on verifiable legal facts.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="submit"
              disabled={submitting}
              className="btn-premium flex-1 py-4 text-sm"
            >
              {submitting ? 'Processing Submission...' : 'Lodge Official Objection'}
            </button>
            <Link
              to={`/notices/${id}`}
              className="px-8 py-4 rounded-full font-bold text-slate-500 bg-white border border-slate-200 hover:bg-slate-50 transition-all text-center text-sm"
            >
              Back to Record
            </Link>
          </div>
        </form>
      </div>
    </div>
  );

}

export default SubmitObjection;

