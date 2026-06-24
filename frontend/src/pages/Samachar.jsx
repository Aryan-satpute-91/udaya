import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchNews } from '../services/api';
import NewsCard from '../components/NewsCard';
import { Search, ChevronLeft, ChevronRight, Bell } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

export default function Samachar() {
  const { t } = useTranslation();
  
  const [news, setNews]         = useState([]);
  const [loading, setLoading]   = useState(true);
  const [page, setPage]         = useState(1);
  const [pagination, setPagination] = useState({});
  const [category, setCategory] = useState('');
  const [search, setSearch]     = useState('');

  const CATEGORIES = t.news.tabs;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    setLoading(true);
    // category mapping may need to translate back if backend expects Hindi, 
    // assuming backend can return all, we just pass the selected string.
    fetchNews({ page, limit: 6, ...(category ? { category } : {}) })
      .then(r => {
        setNews(r.data.data);
        setPagination(r.data.pagination);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [page, category]);

  const filtered = search
    ? news.filter(n => n.title.includes(search) || n.excerpt.includes(search))
    : news;

  return (
    <div className="page-enter">
      {/* Hero */}
      <div className="relative h-[280px] md:h-[360px] overflow-hidden flex items-end">
        <img src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1400&auto=format&fit=crop&q=80" alt="News" className="absolute inset-0 w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-t from-[#181d18]/85 via-[#181d18]/40 to-transparent"/>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-16 pb-10 w-full">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-3">
            <Link to="/" className="hover:text-white">{t.nav.home}</Link><span>/</span><span className="text-white">{t.nav.news}</span>
          </div>
          <h1 className="font-['Yatra_One'] text-[28px] sm:text-[32px] md:text-[52px] text-white mb-3">{t.news.heading}</h1>
          <p className="text-white/80 max-w-xl">{t.news.eyebrow}</p>
        </div>
      </div>

      <main className="py-16 md:py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">

          {/* Announcement Banner */}
          <div className="mb-10 bg-[#E8720C]/10 border border-[#E8720C]/30 rounded-xl p-4 flex items-start sm:items-center gap-3 shadow-sm">
            <Bell className="text-[#E8720C] flex-shrink-0 mt-1 sm:mt-0" size={20} />
            <p className="text-[#181d18] text-sm">
              <strong className="text-[#E8720C] mr-2">{t.news.announcementLabel}</strong>
              {t.news.announcementText}
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-10">
            <div className="relative flex-1 max-w-md">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#707a6d]"/>
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-[#bfc9bb] rounded-xl text-sm focus:border-[#2D7A3A] focus:ring-2 focus:ring-[#2D7A3A]/20 outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat, idx) => (
                <button
                  key={cat}
                  onClick={() => { setCategory(idx === 0 ? '' : cat); setPage(1); }}
                  className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                    (idx === 0 && !category) || category === cat
                      ? 'bg-[#0C6124] text-white shadow-md'
                      : 'bg-white border border-[#bfc9bb] text-[#40493e] hover:border-[#0C6124]'
                  }`}
                >{cat}</button>
              ))}
            </div>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.07)] animate-pulse">
                  <div className="h-44 bg-gray-200"/><div className="p-5 space-y-3">
                    <div className="h-3 bg-gray-200 rounded w-20"/><div className="h-4 bg-gray-200 rounded"/>
                    <div className="h-4 bg-gray-200 rounded w-3/4"/><div className="h-3 bg-gray-200 rounded w-1/2"/>
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map(a => <NewsCard key={a._id} article={a}/>)}
            </div>
          ) : (
            <div className="text-center py-20 text-[#40493e]">
              <div className="text-5xl mb-4">📰</div>
              <p className="text-lg font-medium">No news found</p>
            </div>
          )}

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="flex items-center justify-center gap-4 mt-12">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="flex items-center gap-1 px-4 py-2 bg-white border border-[#bfc9bb] rounded-lg text-sm font-medium disabled:opacity-50 hover:border-[#0C6124] transition-colors"
              ><ChevronLeft size={16}/> Prev</button>
              <span className="text-[#40493e] text-sm">Page {page} / {pagination.pages}</span>
              <button
                onClick={() => setPage(p => Math.min(pagination.pages, p + 1))}
                disabled={page === pagination.pages}
                className="flex items-center gap-1 px-4 py-2 bg-white border border-[#bfc9bb] rounded-lg text-sm font-medium disabled:opacity-50 hover:border-[#0C6124] transition-colors"
              >Next <ChevronRight size={16}/></button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
