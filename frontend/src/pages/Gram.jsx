import { useEffect, useState } from 'react';
import { fetchStats } from '../services/api';
import { Users, School, Map, Wifi, Landmark, MapPin, Music } from 'lucide-react';
import StatCard from '../components/StatCard';
import { useTranslation } from '../hooks/useTranslation';

const ICON_MAP = { users:Users, school:School, map:Map, wifi:Wifi };

export default function Gram() {
  const { t } = useTranslation();

  const defaultStats = [
    { key:'population', value:12450, label: t.about.stats.citizens.label,       unit:'',  trend:'+2%',   color:'#0C6124', borderColor:'#2D7A3A', icon:'users' },
    { key:'schools',    value:8,     label: t.about.stats.schools.label,          unit:'',  trend:'+1', color:'#1A6B9A', borderColor:'#1A6B9A', icon:'school' },
    { key:'roads',      value:98,    label: t.about.stats.roads.label,       unit:'%', trend:'+5%',   color:'#E8720C', borderColor:'#E8720C', icon:'map' },
    { key:'internet',   value:100,   label: t.about.stats.internet.label, unit:'%', trend:'100%', color:'#B8860B', borderColor:'#FFD700', icon:'wifi' },
  ];

  const panchayat = [
    { name: t.governance.leaders[0].name, role: t.governance.leaders[0].role, period: t.governance.leaders[0].tenure, letter: t.governance.leaders[0].name.charAt(0), color:['#2D7A3A','#0C6124'], badgeBg:'#0C6124' },
    { name: t.governance.leaders[1].name, role: t.governance.leaders[1].role, period: t.governance.leaders[1].tenure, letter: t.governance.leaders[1].name.charAt(0), color:['#E8720C','#c0520a'], badgeBg:'#E8720C' },
    { name: t.governance.leaders[2].name, role: t.governance.leaders[2].role, period: t.governance.leaders[2].tenure, letter: t.governance.leaders[2].name.charAt(0), color:['#1A6B9A','#145a82'], badgeBg:'#1A6B9A' },
  ];

  const [stats, setStats] = useState(defaultStats);

  useEffect(() => {
    fetchStats().then(r => {
      if (r.data.data?.length > 0) {
        setStats(r.data.data.slice(0,4).map(s => ({
          ...s,
          borderColor: s.color,
          icon: s.icon,
        })));
      }
    }).catch(() => {});
    window.scrollTo(0, 0);
  }, []);

  // Update default stats dynamically when language changes
  useEffect(() => {
    if (stats === defaultStats || stats.length === 0) {
      setStats(defaultStats);
    } else {
      // Keep fetched values but update labels
      setStats(prev => prev.map((s, i) => ({
        ...s,
        label: defaultStats[i]?.label || s.label
      })));
    }
  }, [t]);

  return (
    <div className="page-enter">
      {/* Page Hero */}
      <div className="relative h-[320px] md:h-[400px] overflow-hidden flex items-end">
        <img src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1400&auto=format&fit=crop&q=80" alt="Village View" className="absolute inset-0 w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-t from-[#181d18]/80 via-[#181d18]/40 to-transparent"/>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-16 pb-10 w-full">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-3">
            <a href="/" className="hover:text-white transition-colors">{t.nav.home}</a>
            <span>/</span><span className="text-white">{t.nav.village}</span>
          </div>
          <h1 className="font-['Yatra_One'] text-[28px] sm:text-[32px] md:text-[52px] text-white">{t.about.heading}</h1>
        </div>
      </div>

      <main className="py-16 md:py-24 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-[#E8720C]"/><span className="text-[#E8720C] text-sm font-bold uppercase tracking-widest">{t.about.eyebrow}</span><span className="w-8 h-[2px] bg-[#E8720C]"/>
            </div>
            <p className="text-[#8B5E3C] text-base sm:text-lg max-w-3xl mx-auto">{t.about.subheading}</p>
          </div>

          {/* 12-col Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
            {/* Story Card */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.07)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.13)] transition-shadow">
              <div className="space-y-6 sm:space-y-8">
                {[
                  { icon:Landmark, color:'#2D7A3A', title: t.about.historyTitle, text: t.about.historyBody },
                  { icon:MapPin,   color:'#1A6B9A', title: t.about.locationTitle, text: t.about.locationBody },
                  { icon:Music,    color:'#E8720C', title: t.about.cultureTitle, text: t.about.cultureBody, chips: t.about.cultureTags },
                ].map(({ icon:Icon, color, title, text, chips }) => (
                  <div key={title} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-[#f1f5ec] rounded-full flex items-center justify-center">
                      <Icon size={22} style={{ color }}/>
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#181d18] text-xl mb-2">{title}</h3>
                      <p className="text-[#40493e] text-sm leading-relaxed mb-3">{text}</p>
                      {chips && (
                        <div className="flex flex-wrap gap-2">
                          {chips.map(c => <span key={c} className="px-3 py-1 bg-[#f1f5ec] text-[#0C6124] rounded-full text-xs font-medium hover:scale-105 transition-transform cursor-default">{c}</span>)}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stat Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {stats.map(s => (
                <StatCard key={s.key} value={s.value} label={s.label} unit={s.unit} trend={s.trend} icon={ICON_MAP[s.icon]} color={s.color} borderColor={s.borderColor}/>
              ))}
            </div>
          </div>

          {/* Panchayat Members */}
          <div className="mb-16">
            <h2 className="font-['Yatra_One'] text-[28px] sm:text-[32px] md:text-[36px] text-[#181d18] mb-6 sm:mb-8 text-center">{t.governance.heading}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {panchayat.map(({ name, role, period, letter, color, badgeBg }) => (
                <div key={name} className="card-lift bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.07)] text-center">
                  <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4 text-white text-2xl font-bold"
                    style={{ background:`linear-gradient(135deg, ${color[0]}, ${color[1]})` }}
                  >{letter}</div>
                  <h4 className="font-semibold text-[#181d18] text-[17px]">{name}</h4>
                  <p className="text-[#40493e] text-sm mt-1">{role}</p>
                  <span className="inline-block mt-3 px-3 py-1 text-white text-xs rounded-full font-medium" style={{ background:badgeBg }}>{period}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements strip */}
          <div className="bg-gradient-to-r from-[#2D7A3A] to-[#1A6B9A] rounded-3xl p-6 sm:p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"/>
            <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"/>
            <div className="relative z-10 text-center md:text-left flex-shrink-0">
              <h4 className="font-semibold text-xl text-white mb-1">{t.about.achievementsTitle}</h4>
            </div>
            <div className="relative z-10 flex flex-wrap justify-center gap-4">
              {t.about.achievements.slice(0, 3).map(ach => (
                <div key={ach} className="glass px-5 py-2.5 rounded-full">
                  <span className="text-white text-sm font-medium">{ach}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
