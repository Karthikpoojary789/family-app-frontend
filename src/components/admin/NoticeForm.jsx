import React, { useState, useEffect } from 'react';

function NoticeForm({ initialData, onSubmit, onCancel, submitting }) {
    const [form, setForm] = useState({
        groomName: '',
        groomAge: '',
        brideName: '',
        brideAge: '',
        address: '',
        district: '',
        state: '',
        intendedMarriageDate: '',
    });

    const [groomPhoto, setGroomPhoto] = useState(null);
    const [bridePhoto, setBridePhoto] = useState(null);
    const [previews, setPreviews] = useState({ groom: '', bride: '' });

    useEffect(() => {
        if (initialData) {
            setForm({
                groomName: initialData.groomName || '',
                groomAge: initialData.groomAge || '',
                brideName: initialData.brideName || '',
                brideAge: initialData.brideAge || '',
                address: initialData.address || '',
                district: initialData.district || '',
                state: initialData.state || '',
                intendedMarriageDate: initialData.intendedMarriageDate ? initialData.intendedMarriageDate.split('T')[0] : '',
            });
            setPreviews({
                groom: initialData.groomPhoto || '',
                bride: initialData.bridePhoto || '',
            });
        }
    }, [initialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e, type) => {
        const file = e.target.files[0];
        if (file) {
            if (type === 'groom') setGroomPhoto(file);
            else setBridePhoto(file);

            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviews(prev => ({ ...prev, [type]: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        // Step 3 & 4: Validate required fields before sending
        if (!form.groomName || !form.brideName || !form.intendedMarriageDate) {
            setError('Please fill all required fields: Groom Name, Bride Name, and Marriage Date');
            return;
        }

        const formData = new FormData();

        // Step 2: Print the request payload before sending (using a temporary object for logging)
        const payload = { ...form };
        console.log("Notice Payload:", payload);

        // Step 5: Ensure images + fields are uploaded correctly using FormData
        Object.keys(form).forEach(key => formData.append(key, form[key]));

        // Include noticePublishDate (fallback if missing in schema requirements)
        if (!form.noticePublishDate) {
            formData.append('noticePublishDate', new Date().toISOString());
        }

        if (groomPhoto) formData.append('groomPhoto', groomPhoto);
        if (bridePhoto) formData.append('bridePhoto', bridePhoto);

        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8 animate-fade-in">
            {error && (
                <div className="p-4 bg-rose-50 border border-rose-200 text-rose-600 rounded-xl text-sm font-bold animate-shake text-center">
                    {error}
                </div>
            )}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12">
                {/* Person 1: Groom */}
                <div className="card-premium !p-6 md:!p-8 space-y-6">
                    <div className="flex items-center gap-4 mb-4 md:mb-6">
                        <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center font-bold">1</div>
                        <h3 className="text-xl font-bold text-slate-900">Groom Details</h3>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                        <div className="relative group shrink-0">
                            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-slate-100 overflow-hidden ring-4 ring-white shadow-xl">
                                {previews.groom ? (
                                    <img src={previews.groom} className="w-full h-full object-cover" alt="Preview" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-slate-300">
                                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                    </div>
                                )}
                            </div>
                            <label className="absolute -bottom-2 -right-2 bg-white p-2 rounded-xl shadow-lg border border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors">
                                <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24 font-bold"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'groom')} />
                            </label>
                        </div>
                        <div className="w-full space-y-4">
                            <input
                                type="text"
                                name="groomName"
                                value={form.groomName}
                                onChange={handleChange}
                                placeholder="Full Legal Name"
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                                required
                            />
                            <input
                                type="number"
                                name="groomAge"
                                value={form.groomAge}
                                onChange={handleChange}
                                placeholder="Current Age"
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                                required
                            />
                        </div>
                    </div>
                </div>

                {/* Person 2: Bride */}
                <div className="card-premium !p-6 md:!p-8 space-y-6">
                    <div className="flex items-center gap-4 mb-4 md:mb-6">
                        <div className="w-10 h-10 bg-pink-100 text-pink-600 rounded-xl flex items-center justify-center font-bold">2</div>
                        <h3 className="text-xl font-bold text-slate-900">Bride Details</h3>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                        <div className="relative group shrink-0">
                            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-slate-100 overflow-hidden ring-4 ring-white shadow-xl">
                                {previews.bride ? (
                                    <img src={previews.bride} className="w-full h-full object-cover" alt="Preview" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-slate-300">
                                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                    </div>
                                )}
                            </div>
                            <label className="absolute -bottom-2 -right-2 bg-white p-2 rounded-xl shadow-lg border border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors">
                                <svg className="w-4 h-4 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24 font-bold"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'bride')} />
                            </label>
                        </div>
                        <div className="w-full space-y-4">
                            <input
                                type="text"
                                name="brideName"
                                value={form.brideName}
                                onChange={handleChange}
                                placeholder="Full Legal Name"
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                                required
                            />
                            <input
                                type="number"
                                name="brideAge"
                                value={form.brideAge}
                                onChange={handleChange}
                                placeholder="Current Age"
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                                required
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="card-premium !p-6 md:!p-8 space-y-6 md:space-y-8">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center font-bold">3</div>
                    <h3 className="text-xl font-bold text-slate-900">Logistics & Schedule</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    <div className="space-y-4">
                        <textarea
                            name="address"
                            value={form.address}
                            onChange={handleChange}
                            placeholder="Full Address of Venue"
                            rows={4}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                            required
                        />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <input
                                type="text"
                                name="district"
                                value={form.district}
                                onChange={handleChange}
                                placeholder="District"
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                                required
                            />
                            <input
                                type="text"
                                name="state"
                                value={form.state}
                                onChange={handleChange}
                                placeholder="State"
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Intended Marriage Date</label>
                            <input
                                type="date"
                                name="intendedMarriageDate"
                                value={form.intendedMarriageDate}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                                required
                            />
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button
                                type="submit"
                                disabled={submitting}
                                className="flex-1 btn-premium py-4 font-bold order-2 sm:order-1"
                            >
                                {submitting ? 'Processing...' : (initialData ? 'Apply Updates' : 'Publish Notice')}
                            </button>
                            <button
                                type="button"
                                onClick={onCancel}
                                className="flex-1 sm:flex-none px-8 py-4 rounded-full font-bold text-slate-500 bg-white border border-slate-200 hover:bg-slate-50 transition-all order-1 sm:order-2"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
}

export default NoticeForm;
