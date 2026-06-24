import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Road, Droplets, Zap, Wind, Wifi, Trash2, Building2 } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

export default function Vikas() {
  const { t } = useTranslation();

  const iconMapping = [
    Road, Droplets, Zap, Wifi, Building2, Wind
  ];
  const colorMapping = [
    '#0C6124', '#1A6B9A', '#E8720C', '#8c3450', '#2D7A3A', '#B8860B'
  ];

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="page-enter">
      <div className="relative h-[320px] md:h-[420px] overflow-hidden flex items-end">
        <img src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&auto=format&fit=crop&q=80" alt="Development" className="absolute inset-0 w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-t from-[#181d18]/85 via-[#181d18]/40 to-transparent"/>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-16 pb-10 w-full">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-3">
            <Link to="/" className="hover:text-white">{t.nav.home}</Link><span>/</span><span className="text-white">{t.nav.development}</span>
          </div>
          <h1 className="font-['Yatra_One'] text-[28px] sm:text-[32px] md:text-[52px] text-white mb-3">{t.projects.heading}</h1>
          <p className="text-white/80 text-lg">{t.projects.eyebrow}</p>
        </div>
      </div>

      <main className="py-16 md:py-24 px-4 md:px-16">
        <div className="max-w-7xl mx-auto space-y-16">

          {/* Dashboard Stats */}
          <div>
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="w-8 h-[2px] bg-[#E8720C]"/><span className="text-[#E8720C] text-sm font-bold uppercase tracking-widest">{t.dashboard.eyebrow}</span><span className="w-8 h-[2px] bg-[#E8720C]"/>
              </div>
              <h2 className="font-['Yatra_One'] text-[28px] sm:text-[32px] md:text-[36px] text-[#181d18]">{t.dashboard.heading}</h2>
              <p className="text-[#40493e] mt-2">{t.dashboard.subtitle}</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
              <div className="bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.07)] text-center border-b-4 border-[#0C6124]">
                <div className="text-[28px] md:text-[36px] font-['Yatra_One'] text-[#0C6124]">{t.dashboard.summaryStats.sectors.value}</div>
                <div className="text-[#40493e] text-sm font-medium mt-1">{t.dashboard.summaryStats.sectors.label}</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.07)] text-center border-b-4 border-[#1A6B9A]">
                <div className="text-[28px] md:text-[36px] font-['Yatra_One'] text-[#1A6B9A]">{t.dashboard.summaryStats.score.value}</div>
                <div className="text-[#40493e] text-sm font-medium mt-1">{t.dashboard.summaryStats.score.label}</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.07)] text-center border-b-4 border-[#E8720C]">
                <div className="text-[28px] md:text-[36px] font-['Yatra_One'] text-[#E8720C]">{t.dashboard.summaryStats.investment.value}</div>
                <div className="text-[#40493e] text-sm font-medium mt-1">{t.dashboard.summaryStats.investment.label}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {t.projects.items.map((item, idx) => {
                const Icon = iconMapping[idx % iconMapping.length];
                const color = colorMapping[idx % colorMapping.length];
                const statusColor = item.status === 'complete' ? 'bg-green-100 text-green-700' : item.status === 'active' ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-700';
                
                return (
                  <div key={item.title} className="card-lift bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background:`${color}18` }}>
                        <Icon size={22} style={{ color }}/>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold text-[#181d18]">{item.title}</h3>
                          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${statusColor}`}>
                            {t.projects.statusLabels[item.status]}
                          </span>
                        </div>
                        <p className="text-[#40493e] text-sm">{item.desc}</p>
                        <p className="text-xs font-semibold mt-2" style={{ color }}>{t.projects.budgetLabel}: {item.budget} | {item.year}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2.5 bg-[#f1f5ec] rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-1000" style={{ width:`${item.percent}%`, background:color }}/>
                      </div>
                      <span className="text-sm font-bold" style={{ color }}>{item.percent}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
