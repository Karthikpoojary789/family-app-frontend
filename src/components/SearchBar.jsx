import React from 'react';

function SearchBar({ value, onChange, placeholder = 'Search by groom or bride name', suggestions, onSelectSuggestion }) {
  return (
    <div className="relative">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
      />
      {suggestions && suggestions.length > 0 && (
        <div className="absolute z-10 mt-1 w-full rounded-md border border-slate-200 bg-white shadow-lg max-h-56 overflow-y-auto text-sm">
          {suggestions.map((s) => (
            <button
              key={s._id}
              type="button"
              onClick={() => onSelectSuggestion(s)}
              className="w-full text-left px-3 py-2 hover:bg-slate-50"
            >
              <span className="font-medium">
                {s.groomName} &amp; {s.brideName}
              </span>
              <span className="block text-xs text-slate-500">
                {s.district}, {s.state}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchBar;

