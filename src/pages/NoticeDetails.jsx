import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Loader from '../components/Loader';
import BackButton from '../components/BackButton';
import { fetchMarriageById } from '../services/api';
import { formatDate, daysUntil } from '../utils/date';

function NoticeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [notice, setNotice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    if (!notice) return;

    const target = new Date(notice.intendedMarriageDate).getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = target - now;

      if (distance < 0) {
        setTimeLeft('MARRIAGE DATE PASSED');
        clearInterval(interval);
      } else {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s`);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [notice]);

  if (loading) return <Loader />;

  if (error || !notice) {
    return (
      <div className="container-page py-12">
        <div className="card-premium border-red-100 bg-red-50 text-red-800 p-8 text-center">
          <h2 className="text-xl font-bold mb-2">Notice Not Found</h2>
          <p className="mb-6">{error}</p>
          <button onClick={() => navigate('/notices')} className="btn-premium">Back to notices</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-12 animate-fade-in">
      <div className="mb-8">
        <BackButton />
      </div>
      <div className="flex flex-col lg:flex-row gap-4 justify-between items-start mb-12">
        <div>
          <nav className="text-sm text-slate-400 font-medium mb-4 flex gap-2">
            <Link to="/" className="hover:text-indigo-600">Home</Link>
            <span>/</span>
            <Link to="/notices" className="hover:text-indigo-600">Notices</Link>
            <span>/</span>
            <span className="text-indigo-600">Current Notice</span>
          </nav>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Digital Marriage Record
          </h1>
          <p className="text-lg text-slate-500 mt-2">ID: {notice._id.substring(0, 8).toUpperCase()}</p>
        </div>

        <div className="bg-slate-900 text-white px-8 py-6 rounded-3xl shadow-2xl flex flex-col items-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-400 mb-2">Countdown to Union</span>
          <span className="text-2xl font-mono font-bold">{timeLeft || 'Initializing...'}</span>
        </div>
      </div>

      <div className="grid gap-12 lg:grid-cols-[1fr,400px]">
        <div className="space-y-12">
          {/* Identity Section */}
          <section className="card-premium !p-10">
            <div className="grid md:grid-cols-2 gap-16 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:block">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border border-slate-100 font-bold text-slate-300">VS</div>
              </div>

              {/* Groom */}
              <div className="text-center group">
                <div className="relative inline-block mb-6">
                  <div className="h-40 w-40 rounded-[2.5rem] overflow-hidden bg-slate-100 ring-8 ring-slate-50 shadow-inner">
                    {notice.groomPhoto ? (
                      <img src={notice.groomPhoto} alt={notice.groomName} className="h-full w-full object-cover transition-transform group-hover:scale-110" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-300">Photo</div>
                    )}
                  </div>
                  <div className="absolute -bottom-2 right-0 bg-indigo-600 text-white px-3 py-1 rounded-full text-[10px] font-bold shadow-lg">GROOM</div>
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{notice.groomName}</h3>
                <p className="text-indigo-600 font-bold mt-1">Age: {notice.groomAge}</p>
              </div>

              {/* Bride */}
              <div className="text-center group">
                <div className="relative inline-block mb-6">
                  <div className="h-40 w-40 rounded-[2.5rem] overflow-hidden bg-slate-100 ring-8 ring-slate-50 shadow-inner">
                    {notice.bridePhoto ? (
                      <img src={notice.bridePhoto} alt={notice.brideName} className="h-full w-full object-cover transition-transform group-hover:scale-110" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-300">Photo</div>
                    )}
                  </div>
                  <div className="absolute -bottom-2 right-0 bg-pink-500 text-white px-3 py-1 rounded-full text-[10px] font-bold shadow-lg">BRIDE</div>
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{notice.brideName}</h3>
                <p className="text-pink-500 font-bold mt-1">Age: {notice.brideAge}</p>
              </div>
            </div>
          </section>

          {/* Location & Dates */}
          <section className="grid md:grid-cols-3 gap-8">
            <div className="card-premium !p-6 flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4">Location</span>
              <p className="text-lg font-bold text-slate-900 leading-tight">{notice.address}</p>
              <p className="text-slate-500 mt-2">{notice.district}, {notice.state}</p>
            </div>

            <div className="card-premium !p-6 flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4">Published On</span>
              <p className="text-lg font-bold text-slate-900 mt-auto">{formatDate(notice.noticePublishDate)}</p>
              <div className="h-1 w-full bg-slate-100 mt-4 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500" style={{ width: '40%' }}></div>
              </div>
            </div>

            <div className="card-premium !p-6 flex flex-col border-indigo-200 bg-indigo-50/10">
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400 mb-4">Intended Date</span>
              <p className="text-xl font-black text-indigo-600 mt-auto tracking-tighter">{formatDate(notice.intendedMarriageDate)}</p>
            </div>
          </section>
        </div>

        <aside className="space-y-8">
          <div className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl"></div>
            <h2 className="text-2xl font-bold mb-6">Legal Safeguards</h2>
            <div className="space-y-6 text-sm text-slate-300 leading-relaxed font-medium">
              <p>Citizens have a legal right to review public marriage notices within the mandatory 30-day period.</p>
              <p>If you identify any legal barrier to this intended union, you may proceed to file an official objection.</p>
              <div className="pt-4">
                <Link to={`/notices/${notice._id}/objection`} className="btn-premium w-full text-center inline-block">
                  Submit Legal Objection
                </Link>
              </div>
            </div>
          </div>

          <div className="card-premium flex items-center gap-4 bg-emerald-50 border-emerald-100">
            <div className="h-12 w-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-200 flex-shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            </div>
            <div>
              <p className="text-xs font-bold text-emerald-900">Verified Notice</p>
              <p className="text-[10px] text-emerald-700">Digital signature active</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );

}

export default NoticeDetails;

