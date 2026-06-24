import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Sprout, Building2, LayoutGrid, Phone, Award, Zap, Droplets, ChevronDown } from 'lucide-react';
import { fetchStats, fetchNews } from '../services/api';
import NewsCard from '../components/NewsCard';
import { useTranslation } from '../hooks/useTranslation';

function AnimatedCounter({ target }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const done = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !done.current) {
        done.current = true;
        let c = 0; const inc = target / 100;
        const t = setInterval(() => { c += inc; if (c >= target) { c = target; clearInterval(t); } setCount(Math.ceil(c)); }, 16);
      }
    }, { threshold: 0.3 });
    ref.current && obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{count.toLocaleString('en-IN')}</span>;
}

export default function Home() {
  const [latestNews, setLatestNews] = useState([]);
  const [stats, setStats] = useState([]);
  const { t } = useTranslation();

  useEffect(() => {
    fetchStats().then(r => setStats(r.data.data)).catch(() => {});
    fetchNews({ limit: 3 }).then(r => setLatestNews(r.data.data)).catch(() => {});
  }, []);

  return (
    <div className="page-enter">
      {/* ── HERO ── */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&auto=format&fit=crop&q=80"
          alt="Village"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0C6124]/30 via-[#f7fbf2]/40 to-[#f7fbf2]/90" />

        <div className="relative z-10 text-center px-4 md:px-16 max-w-4xl mx-auto">
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold bg-[#2d7a3a]/20 text-[#0C6124] rounded-full backdrop-blur-sm border border-[#2d7a3a]/30">
            🌅 {t.hero.badge}
          </span>
          <h1 className="font-['Yatra_One'] text-[28px] sm:text-[32px] md:text-[52px] text-[#181d18] mb-4 sm:mb-6 leading-tight">
            {t.hero.heading}
          </h1>
          <p className="text-[16px] sm:text-[18px] text-[#40493e] mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed">
            {t.hero.subheading}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center w-full max-w-md mx-auto sm:max-w-none">
            <Link to="/vikas" className="inline-flex justify-center items-center gap-2 w-full sm:w-auto px-8 py-3.5 bg-[#0C6124] text-white font-semibold rounded-xl shadow-lg hover:bg-[#1d6c2e] hover:shadow-xl transition-all duration-300">
              <LayoutGrid size={20} /> {t.hero.btnPrimary}
            </Link>
            <Link to="/sampark" className="inline-flex justify-center items-center gap-2 w-full sm:w-auto px-8 py-3.5 bg-white border border-[#8B5E3C]/20 text-[#794E2E] font-semibold rounded-xl hover:bg-[#f1f5ec] transition-all duration-300">
              <Phone size={20} /> {t.hero.btnSecondary}
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce opacity-70">
          <span className="text-xs text-[#40493e] mb-1 font-medium">{t.hero.scrollLabel}</span>
          <ChevronDown size={24} className="text-[#0C6124]" />
        </div>
      </section>

      {/* ── STATS BANNER ── */}
      <section className="bg-[#0C6124] py-6">
        <div className="max-w-7xl mx-auto px-4 md:px-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            t.hero.stats.citizens,
            t.hero.stats.literacy,
            t.hero.stats.digital,
            t.hero.stats.projects,
          ].map((s, i) => (
            <div key={i}>
              <div className="text-white font-['Yatra_One'] text-[24px] sm:text-[28px] md:text-[36px] flex items-baseline justify-center gap-0.5">
                {s.value}
              </div>
              <div className="text-white/70 text-sm font-medium mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURE CARDS ── */}
      <section className="py-16 md:py-24 px-4 md:px-16 bg-[#f7fbf2]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-[#E8720C]" />
              <span className="text-[#E8720C] text-sm font-bold uppercase tracking-widest">{t.about.eyebrow}</span>
              <span className="w-8 h-[2px] bg-[#E8720C]" />
            </div>
            <h2 className="font-['Yatra_One'] text-[28px] sm:text-[32px] md:text-[40px] text-[#181d18] mb-4">{t.about.heading}</h2>
            <p className="text-[#40493e] text-base sm:text-lg max-w-2xl mx-auto">{t.about.subheading}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { to:'/shiksha', icon:GraduationCap, color:'#0C6124', bg:'#0C6124', title: t.education.eyebrow, desc: t.education.heading },
              { to:'/krishi',  icon:Sprout,        color:'#E8720C', bg:'#E8720C', title: t.agriculture.eyebrow, desc: t.agriculture.heading },
              { to:'/vikas',   icon:Building2,     color:'#1A6B9A', bg:'#1A6B9A', title: t.projects.eyebrow, desc: t.projects.heading },
            ].map(({ to, icon: Icon, color, bg, title, desc }) => (
              <Link key={to} to={to} className="group card-lift bg-white rounded-2xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.07)] block">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors" style={{ background:`${bg}18` }}>
                  <Icon size={28} style={{ color }} />
                </div>
                <h3 className="font-semibold text-[#181d18] text-xl mb-3">{title}</h3>
                <p className="text-[#40493e] text-sm leading-relaxed mb-4">{desc}</p>
                <span className="font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all" style={{ color }}>
                  {t.education.learnMore} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUICK NAV ── */}
      <section className="py-16 md:py-24 px-4 md:px-16 bg-[#f1f5ec] dot-pattern">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-['Yatra_One'] text-[28px] sm:text-[32px] md:text-[36px] text-[#181d18] mb-2 sm:mb-3">{t.contact.eyebrow}</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { to:'/gram',     icon:'🏘️', label:t.nav.village,    bg:'#0C6124' },
              { to:'/shiksha',  icon:'📚', label:t.nav.education,  bg:'#1A6B9A' },
              { to:'/krishi',   icon:'🌾', label:t.nav.agriculture,bg:'#E8720C' },
              { to:'/vikas',    icon:'🏗️', label:t.nav.development,bg:'#8c3450' },
              { to:'/samachar', icon:'📰', label:t.nav.news,       bg:'#805533' },
              { to:'/sampark',  icon:'📞', label:t.nav.contact,    bg:'#1A6B9A' },
            ].map(({ to, icon, label, bg }) => (
              <Link key={to} to={to} className="card-lift bg-white rounded-2xl p-5 flex flex-col items-center gap-3 text-center border border-transparent hover:border-[#0C6124] transition-all">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ background:`${bg}18` }}>{icon}</div>
                <span className="font-semibold text-sm text-[#181d18]">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── LATEST NEWS ── */}
      <section className="py-16 md:py-24 px-4 md:px-16 bg-[#f7fbf2]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 sm:mb-10">
            <h2 className="font-['Yatra_One'] text-[28px] md:text-[36px] text-[#181d18]">{t.news.heading}</h2>
            <Link to="/samachar" className="text-[#0C6124] font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all self-start sm:self-auto">
              {t.news.viewAll} →
            </Link>
          </div>
          {latestNews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {latestNews.map(a => <NewsCard key={a._id} article={a} />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1,2,3].map(i => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.07)] animate-pulse">
                  <div className="h-44 bg-gray-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-3 bg-gray-200 rounded w-20" />
                    <div className="h-4 bg-gray-200 rounded" />
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-200 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
