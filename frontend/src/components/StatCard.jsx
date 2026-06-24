import { useEffect, useRef, useState } from 'react';

export default function StatCard({ value, label, unit = '', trend = '', icon: Icon, color = '#0C6124', borderColor }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          const duration = 1600;
          const step     = 16;
          const steps    = duration / step;
          const inc      = value / steps;
          let current    = 0;
          const timer = setInterval(() => {
            current += inc;
            if (current >= value) { current = value; clearInterval(timer); }
            setCount(Math.ceil(current));
          }, step);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <div
      ref={ref}
      className="bg-white rounded-xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.07)] card-lift flex flex-col justify-center border-t-4"
      style={{ borderColor: borderColor || color }}
    >
      <div className="flex items-center justify-between mb-4">
        {Icon && (
          <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: `${color}18` }}>
            <Icon size={20} style={{ color }} />
          </div>
        )}
        {trend && (
          <span className="bg-[#0C6124]/10 text-[#0C6124] px-2 py-0.5 rounded text-[10px] font-bold">{trend}</span>
        )}
      </div>
      <div className="flex items-baseline gap-0.5 mb-1">
        <span className="font-['Yatra_One'] text-[36px] text-[#181d18] leading-tight">
          {count.toLocaleString('hi-IN')}
        </span>
        {unit && <span className="text-xl font-bold text-[#181d18]">{unit}</span>}
      </div>
      <div className="text-[#40493e] text-xs uppercase tracking-wide font-medium">{label}</div>
    </div>
  );
}
