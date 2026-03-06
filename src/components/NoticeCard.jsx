import React from 'react';
import { Link } from 'react-router-dom';
import { formatDate, daysUntil } from '../utils/date';

function NoticeCard({ notice }) {
  const dUntil = daysUntil(notice.intendedMarriageDate);

  return (
    <article className="card-premium group">
      <div className="flex gap-6">
        <div className="relative flex-shrink-0">
          <div className="flex -space-x-6">
            <div className="h-20 w-20 rounded-2xl overflow-hidden ring-4 ring-white shadow-lg z-10 bg-slate-100 flex items-center justify-center">
              {notice.groomPhoto ? (
                <img src={notice.groomPhoto} alt={notice.groomName} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              ) : (
                <span className="text-[10px] font-bold text-slate-400 uppercase">Groom</span>
              )}
            </div>
            <div className="h-20 w-20 rounded-2xl overflow-hidden ring-4 ring-white shadow-lg bg-slate-100 flex items-center justify-center">
              {notice.bridePhoto ? (
                <img src={notice.bridePhoto} alt={notice.brideName} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              ) : (
                <span className="text-[10px] font-bold text-slate-400 uppercase">Bride</span>
              )}
            </div>
          </div>
          {dUntil !== null && dUntil <= 7 && dUntil >= 0 && (
            <div className="absolute -bottom-2 -left-2 bg-rose-500 text-white text-[10px] font-bold px-2 py-1 rounded-lg animate-pulse shadow-lg z-20">
              Expiring Soon
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-slate-900 truncate mb-1">
            {notice.groomName} & {notice.brideName}
          </h3>
          <div className="flex items-center gap-2 text-slate-500 text-sm mb-3">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            <span className="truncate">{notice.district}, {notice.state}</span>
          </div>

          <div className="flex items-center justify-between mt-auto">
            <div className="text-[11px] text-slate-400 font-medium">
              Published {formatDate(notice.noticePublishDate)}
            </div>
            <Link
              to={`/notices/${notice._id}`}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              Details →
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Marriage Date</span>
          <span className="text-sm font-bold text-slate-700">{formatDate(notice.intendedMarriageDate)}</span>
        </div>
        {dUntil !== null && (
          <div className={`px-3 py-1 rounded-full text-[10px] font-bold ${dUntil >= 0 ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-400'}`}>
            {dUntil >= 0 ? `${dUntil} days left` : 'Expired'}
          </div>
        )}
      </div>
    </article>
  );

}

export default NoticeCard;

