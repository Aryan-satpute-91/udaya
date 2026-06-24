import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Droplets, Shield, Store, Sun, ArrowRight, Sprout } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

export default function Krishi() {
  const { t } = useTranslation();

  const stats = [
    { value: t.agriculture.stats.farmers.value, label: t.agriculture.stats.farmers.label, color:'#0C6124', border:'#0C6124' },
    { value: t.agriculture.stats.acres.value, label: t.agriculture.stats.acres.label, color:'#E8720C', border:'#E8720C' },
    { value: t.agriculture.stats.savings.value, label: t.agriculture.stats.savings.label, color:'#1A6B9A', border:'#1A6B9A' },
  ];

  const features = [
    { icon:Leaf,        color:'#0C6124', title: t.agriculture.features[0].title, desc: t.agriculture.features[0].desc },
    { icon:Sun,         color:'#E8720C', title: t.agriculture.features[1].title, desc: t.agriculture.features[1].desc },
    { icon:Sprout,      color:'#1A6B9A', title: t.agriculture.features[2].title, desc: t.agriculture.features[2].desc },
    { icon:Store,       color:'#8c3450', title: t.agriculture.features[3].title, desc: t.agriculture.features[3].desc },
    { icon:Droplets,    color:'#B8860B', title: t.agriculture.features[4].title, desc: t.agriculture.features[4].desc },
    { icon:Shield,      color:'#2D7A3A', title: t.agriculture.features[5].title, desc: t.agriculture.features[5].desc },
  ];

  const testimonials = [
    { letter: t.agriculture.testimonials[0].name.charAt(0), colors:['#2D7A3A','#0C6124'], name: t.agriculture.testimonials[0].name, role: t.agriculture.testimonials[0].role, badge: t.agriculture.testimonials[0].badge, stars:5, border:'#0C6124', text: t.agriculture.testimonials[0].quote },
    { letter: t.agriculture.testimonials[1].name.charAt(0), colors:['#E8720C','#c0520a'], name: t.agriculture.testimonials[1].name, role: t.agriculture.testimonials[1].role, badge: t.agriculture.testimonials[1].badge, stars:5, border:'#E8720C', text: t.agriculture.testimonials[1].quote },
    { letter: t.agriculture.testimonials[2].name.charAt(0), colors:['#1A6B9A','#145a82'], name: t.agriculture.testimonials[2].name, role: t.agriculture.testimonials[2].role, badge: t.agriculture.testimonials[2].badge, stars:5, border:'#1A6B9A', text: t.agriculture.testimonials[2].quote },
  ];

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="page-enter">
      <div className="relative h-[320px] md:h-[420px] overflow-hidden flex items-end">
        <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1400&auto=format&fit=crop&q=80" alt="Farm" className="absolute inset-0 w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-t from-[#181d18]/85 via-[#181d18]/40 to-transparent"/>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-16 pb-10 w-full">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-3">
            <Link to="/" className="hover:text-white">{t.nav.home}</Link><span>/</span><span className="text-white">{t.nav.agriculture}</span>
          </div>
          <h1 className="font-['Yatra_One'] text-[28px] sm:text-[32px] md:text-[52px] text-white mb-3">{t.agriculture.heading}</h1>
          <p className="text-white/80 text-lg">{t.agriculture.body}</p>
        </div>
      </div>

      <main className="py-16 md:py-24 px-4 md:px-16">
        <div className="max-w-7xl mx-auto space-y-16">

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {stats.map(s => (
              <div key={s.label} className="bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.07)] text-center card-lift border-b-4" style={{ borderColor:s.border }}>
                <div className="text-[28px] md:text-[36px] font-['Yatra_One']" style={{ color:s.color }}>{s.value}</div>
                <div className="text-[#40493e] text-sm font-medium mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Features */}
          <div>
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="w-8 h-[2px] bg-[#E8720C]"/><span className="text-[#E8720C] text-sm font-bold uppercase tracking-widest">{t.agriculture.eyebrow}</span><span className="w-8 h-[2px] bg-[#E8720C]"/>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map(({ icon:Icon, color, title, desc }) => (
                <div key={title} className="card-lift bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background:`${color}18` }}>
                    <Icon size={24} style={{ color }}/>
                  </div>
                  <h3 className="font-semibold text-[#181d18] text-[17px] mb-2">{title}</h3>
                  <p className="text-[#40493e] text-sm">{desc}</p>
                  <Link to="/sampark" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold hover:gap-2 transition-all" style={{ color }}>
                    {t.agriculture.portalBtn} <ArrowRight size={14}/>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Crop Score */}
          <div>
            <h2 className="font-['Yatra_One'] text-[28px] sm:text-[32px] md:text-[36px] text-[#181d18] mb-6 md:mb-8 text-center">{t.agriculture.chartTitle}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {t.agriculture.crops.map((crop, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.07)] text-center">
                  <h3 className="font-semibold text-[#181d18] mb-2">{crop.name}</h3>
                  <div className="text-[24px] font-bold text-[#0C6124]">{crop.percent}%</div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div>
            <h2 className="font-['Yatra_One'] text-[28px] sm:text-[32px] md:text-[36px] text-[#181d18] mb-6 md:mb-8 text-center">Success Stories</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map(({ letter, colors, name, role, badge, stars, border, text }) => (
                <div key={name} className="card-lift bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.07)] border-l-4" style={{ borderColor:border }}>
                  <div className="flex gap-4 mb-4">
                    <div className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xl font-bold flex-shrink-0"
                      style={{ background:`linear-gradient(135deg, ${colors[0]}, ${colors[1]})` }}>{letter}</div>
                    <div>
                      <h4 className="font-semibold text-[#181d18]">{name}</h4>
                      <p className="text-[#40493e] text-xs">{role}</p>
                      <span className="inline-block px-2 py-0.5 mt-1 bg-green-100 text-green-800 text-[10px] font-bold rounded">{badge}</span>
                    </div>
                  </div>
                  <p className="text-[#40493e] text-sm italic leading-relaxed">"{text}"</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
