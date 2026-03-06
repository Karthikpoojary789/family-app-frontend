import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import NoticeCard from '../components/NoticeCard';
import SearchBar from '../components/SearchBar';
import Loader from '../components/Loader';
import { fetchMarriages, searchMarriages } from '../services/api';
import useDebounce from '../hooks/useDebounce';
import { useToast } from '../components/ToastProvider';

function Home() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const debouncedSearch = useDebounce(search, 400);
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const data = await fetchMarriages({ page: 1, limit: 6 });
        setNotices(data.data || []);
      } catch (e) {
        setError('Unable to load recent notices.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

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
        // ignore suggestion errors
      }
    }
    loadSuggestions();
    return () => {
      cancelled = true;
    };
  }, [debouncedSearch]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!search.trim()) {
      showToast('Enter a name or location to search.');
      return;
    }
    navigate(`/notices?search=${encodeURIComponent(search.trim())}`);
  };

  return (
    <div className="animate-fade-in px-4 md:px-8 lg:px-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 lg:pt-32 lg:pb-24">
        {/* Decorative background blur */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-indigo-500/20 rounded-full blur-[80px] md:blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-pink-500/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none"></div>

        <div className="container-page relative">
          <div className="max-w-4xl text-center lg:text-left mx-auto lg:mx-0">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
              Ensuring <span className="text-gradient">Transparency</span> in Civil Marriage
            </h1>
            <p className="text-base sm:text-lg text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Access official public marriage notices with ease. Our platform bridges the gap between traditional notice boards and modern digital citizens, ensuring legal visibility for everyone.
            </p>

            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mb-12">
              <Link to="/notices" className="btn-premium text-center">
                Browse All Notices
              </Link>
              <Link to="/about" className="px-6 py-3 rounded-full font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-all text-center">
                How it Works
              </Link>
            </div>

            <div className="glass-effect p-2 rounded-2xl md:rounded-3xl max-w-xl mx-auto lg:mx-0">
              <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-2">
                <div className="flex-1 relative">
                  <SearchBar
                    value={search}
                    onChange={setSearch}
                    suggestions={suggestions}
                    onSelectSuggestion={(s) => navigate(`/notices/${s._id}`)}
                  />
                </div>
                <button type="submit" className="px-6 py-3 bg-slate-900 text-white rounded-xl md:rounded-2xl font-medium hover:bg-slate-800 transition-colors">
                  Search
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white/50 border-y border-slate-100 rounded-3xl mb-12">
        <div className="container-page grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: 'Total Notices', value: '2.4k+' },
            { label: 'Active Objections', value: '42' },
            { label: 'Districts Covered', value: '28' },
            { label: 'Trust Score', value: '99.9%' }
          ].map((stat, i) => (
            <div key={i} className="text-center p-4">
              <p className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</p>
              <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Notices */}
      <section className="container-page py-12 lg:py-20">
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between mb-12 gap-6 md:gap-0">
          <div className="text-center md:text-left">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">Recent Notifications</h2>
            <p className="text-slate-500">Stay informed about the latest civil marriage filings in your region.</p>
          </div>
          <Link to="/notices" className="text-indigo-600 font-semibold hover:text-indigo-700 underline decoration-indigo-200 underline-offset-8 transition-all shrink-0">
            View all registers
          </Link>
        </div>

        {loading && <Loader />}
        {!loading && error && (
          <div className="card-premium border-red-100 bg-red-50 text-red-800 p-8 text-center">{error}</div>
        )}
        {!loading && !error && notices.length === 0 && (
          <div className="card-premium text-center py-20 px-8">
            <p className="text-slate-500 text-lg">No notices available at the moment.</p>
          </div>
        )}
        {!loading && !error && notices.length > 0 && (
          <div className="grid gap-6 md:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {notices.map((n) => (
              <NoticeCard key={n._id} notice={n} />
            ))}
          </div>
        )}
      </section>
    </div>
  );

}

export default Home;

