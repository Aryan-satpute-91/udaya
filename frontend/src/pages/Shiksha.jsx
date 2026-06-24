import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Book, GraduationCap, Briefcase, Monitor, Star, FileText } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

export default function Shiksha() {
  const { t } = useTranslation();

  const stats = [
    { value: t.education.highlightStats.literacy.value, label: t.education.highlightStats.literacy.label, color:'#0C6124' },
    { value: t.education.highlightStats.passouts.value, label: t.education.highlightStats.passouts.label, color:'#1A6B9A' },
    { value: t.education.highlightStats.budget.value, label: t.education.highlightStats.budget.label, color:'#E8720C' },
    { value: t.education.institutions[4].students, label: t.education.institutions[4].name, color:'#8c3450' },
  ];

  const programs = [
    { icon:Book,         color:'#0C6124', bg:'#0C6124', title: t.education.institutions[0].name,   desc: t.education.institutions[0].desc },
    { icon:GraduationCap,color:'#1A6B9A', bg:'#1A6B9A', title: t.education.institutions[1].name,   desc: t.education.institutions[1].desc },
    { icon:Monitor,      color:'#E8720C', bg:'#E8720C', title: t.education.institutions[2].name, desc: t.education.institutions[2].desc },
    { icon:Briefcase,    color:'#8c3450', bg:'#8c3450', title: t.education.institutions[3].name,   desc: t.education.institutions[3].desc },
  ];

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="page-enter">
      <div className="relative h-[320px] md:h-[420px] overflow-hidden flex items-end">
        <img src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1400&auto=format&fit=crop&q=80" alt="School" className="absolute inset-0 w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-t from-[#181d18]/85 via-[#181d18]/40 to-transparent"/>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-16 pb-10 w-full">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-3">
            <Link to="/" className="hover:text-white">{t.nav.home}</Link><span>/</span><span className="text-white">{t.nav.education}</span>
          </div>
          <h1 className="font-['Yatra_One'] text-[28px] sm:text-[32px] md:text-[52px] text-white mb-3">{t.education.heading}</h1>
          <p className="text-white/80 max-w-2xl text-lg">{t.education.subheading}</p>
        </div>
      </div>

      <main className="py-16 md:py-24 px-4 md:px-16">
        <div className="max-w-7xl mx-auto space-y-16">

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map(s => (
              <div key={s.label} className="bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.07)] text-center card-lift">
                <div className="text-[32px] md:text-[40px] font-['Yatra_One']" style={{ color:s.color }}>{s.value}</div>
                <div className="text-[#40493e] text-sm font-medium mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Programs */}
          <div>
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="w-8 h-[2px] bg-[#E8720C]"/><span className="text-[#E8720C] text-sm font-bold uppercase tracking-widest">{t.education.eyebrow}</span><span className="w-8 h-[2px] bg-[#E8720C]"/>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {programs.map(({ icon:Icon, color, bg, title, desc }) => (
                <div key={title} className="card-lift bg-white rounded-2xl p-7 shadow-[0_4px_24px_rgba(0,0,0,0.07)] flex gap-5">
                  <div className="w-12 h-12 md:w-14 md:h-14 flex-shrink-0 rounded-2xl flex items-center justify-center" style={{ background:`${bg}18` }}>
                    <Icon size={28} style={{ color }}/>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#181d18] text-[18px] mb-2">{title}</h3>
                    <p className="text-[#40493e] text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-br from-[#0C6124] to-[#2D7A3A] rounded-3xl p-8 md:p-10 text-center relative overflow-hidden">
            <div className="relative z-10">
              <Star size={48} className="text-yellow-300 mx-auto mb-4"/>
              <h3 className="font-['Yatra_One'] text-[24px] md:text-[26px] text-white mb-3">{t.education.institutions[4].name}</h3>
              <p className="text-white/80 max-w-xl mx-auto mb-6">{t.education.institutions[4].desc}</p>
              <Link to="/sampark" className="inline-flex items-center gap-2 bg-white text-[#0C6124] font-bold px-8 py-3 rounded-full hover:shadow-lg transition-all">
                <FileText size={18}/> {t.education.learnMore}
              </Link>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
