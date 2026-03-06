import React from 'react';

function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const pages = [];
  for (let p = 1; p <= totalPages; p += 1) {
    pages.push(p);
  }

  return (
    <nav className="flex items-center justify-between mt-4 text-xs">
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className="px-2 py-1 rounded border border-slate-300 text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed bg-white hover:bg-slate-50"
      >
        Previous
      </button>
      <div className="flex gap-1">
        {pages.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onChange(p)}
            className={`px-2 py-1 rounded border text-xs ${
              p === page
                ? 'border-primary-600 bg-primary-50 text-primary-700'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {p}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        className="px-2 py-1 rounded border border-slate-300 text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed bg-white hover:bg-slate-50"
      >
        Next
      </button>
    </nav>
  );
}

export default Pagination;

