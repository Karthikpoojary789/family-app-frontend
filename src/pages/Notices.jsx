import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import NoticeCard from '../components/NoticeCard';
import Pagination from '../components/Pagination';
import SearchBar from '../components/SearchBar';
import Loader from '../components/Loader';
import BackButton from '../components/BackButton';
import { fetchMarriages, searchMarriages } from '../services/api';
import useDebounce from '../hooks/useDebounce';
import { useToast } from '../components/ToastProvider';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

function Notices() {
  const query = useQuery();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const initialSearch = query.get('search') || '';

  const [search, setSearch] = useState(initialSearch);
  const [district, setDistrict] = useState('');
  const [state, setState] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [suggestions, setSuggestions] = useState([]);

  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError(null);

        const params = { page, limit: 8 };
        if (search.trim()) params.search = search.trim();
        if (district) params.district = district;
        if (state) params.state = state;
        if (fromDate) params.fromDate = fromDate;
        if (toDate) params.toDate = toDate;

        const useSearchEndpoint = !!search.trim();
        const data = useSearchEndpoint ? await searchMarriages(params) : await fetchMarriages(params);
        setNotices(data.data || []);
        setTotalPages(data.pagination?.totalPages || 1);
      } catch (e) {
        setError('Unable to load notices. Please try again.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [page, search, district, state, fromDate, toDate]);

  useEffect(() => {
    let cancelled = false;
    async function loadSuggestions() {
      if (!debouncedSearch || debouncedSearch.length < 2) {
        setSuggestions([]);
        return;
      }
      try {
        const data = await searchMarriages({ q: debouncedSearch, limit: 5 });
        if (!cancelled) {
          setSuggestions(data.data || []);
        }
      } catch {
        // ignore
      }
    }
    loadSuggestions();
    return () => {
      cancelled = true;
    };
  }, [debouncedSearch]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search.trim()) params.set('search', search.trim());
    if (district) params.set('district', district);
    if (state) params.set('state', state);
    if (fromDate) params.set('fromDate', fromDate);
    if (toDate) params.set('toDate', toDate);
    if (page !== 1) params.set('page', String(page));
    navigate({ search: params.toString() }, { replace: true });
  }, [search, district, state, fromDate, toDate, page, navigate]);

  const districtsFromData = useMemo(() => {
    const set = new Set();
    notices.forEach((n) => {
      if (n.district) set.add(n.district);
    });
    return Array.from(set).sort();
  }, [notices]);

  const statesFromData = useMemo(() => {
    const set = new Set();
    notices.forEach((n) => {
      if (n.state) set.add(n.state);
    });
    return Array.from(set).sort();
  }, [notices]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!search.trim()) {
      showToast('Enter a name or location to search.');
      return;
    }
    setPage(1);
  };

  return (
    <div className="container-page py-8 lg:py-16 animate-fade-in px-4 md:px-8 lg:px-12">
      <div className="mb-8">
        <BackButton />
      </div>
      <header className="mb-12 text-center lg:text-left">
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">Official Notices</h1>
        <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0">
          Search and filter through the authorized civic marriage notice register.
        </p>
      </header>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Sidebar Filters */}
        <aside className="lg:w-[320px] shrink-0">
          <div className="card-premium !p-6 md:!p-8 space-y-8 lg:sticky lg:top-24">
            <div>
              <label className="block text-sm font-bold text-slate-900 mb-3">Search Names</label>
              <SearchBar
                value={search}
                onChange={setSearch}
                suggestions={suggestions}
                onSelectSuggestion={(s) => navigate(`/notices/${s._id}`)}
                placeholder="Groom or Bride name..."
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-900 mb-3">District</label>
                <select
                  value={district}
                  onChange={(e) => { setDistrict(e.target.value); setPage(1); }}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                >
                  <option value="">All Regions</option>
                  {districtsFromData.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-900 mb-3">Notice Period</label>
                <div className="space-y-3">
                  <input
                    type="date"
                    value={fromDate}
                    onChange={(e) => { setFromDate(e.target.value); setPage(1); }}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <input
                    type="date"
                    value={toDate}
                    onChange={(e) => { setToDate(e.target.value); setPage(1); }}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setSearch(''); setDistrict(''); setState('');
                setFromDate(''); setToDate(''); setPage(1);
              }}
              className="w-full py-3 text-sm font-bold text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors border border-indigo-100 mt-2"
            >
              Reset All Filters
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          {loading && (
            <div className="grid gap-6 md:grid-cols-2">
              {[1, 2, 3, 4].map(i => <div key={i} className="h-48 bg-slate-50 rounded-3xl animate-pulse border border-slate-100"></div>)}
            </div>
          )}

          {!loading && error && (
            <div className="card-premium border-red-100 bg-red-50 text-red-800 p-8 text-center">{error}</div>
          )}

          {!loading && !error && notices.length === 0 && (
            <div className="card-premium text-center py-20 px-8">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </div>
              <p className="text-slate-500 text-lg font-medium">No results found for your search.</p>
              <button onClick={() => setSearch('')} className="mt-4 text-indigo-600 font-bold hover:underline">Clear search</button>
            </div>
          )}

          {!loading && !error && notices.length > 0 && (
            <div className="space-y-10">
              <div className="grid gap-6 md:gap-8 grid-cols-1 md:grid-cols-2">
                {notices.map((n) => (
                  <NoticeCard key={n._id} notice={n} />
                ))}
              </div>
              <div className="pt-8 border-t border-slate-100">
                <Pagination page={page} totalPages={totalPages} onChange={setPage} />
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );

}

export default Notices;

