import { Link } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';

export default function Footer() {
  const { t } = useTranslation();
  
  return (
    <footer className="bg-[#181d18] w-full pt-16 pb-8 mt-0 border-t-4 border-[#0C6124]">
      <div className="max-w-7xl mx-auto px-4 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand & Tagline */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2 text-[#2D7A3A] font-['Yatra_One'] text-[24px]">
              <span className="text-2xl">🌾</span>
              <span className="text-white">{t.footer.logo}</span>
            </Link>
            <p className="text-[#bfc9bb]/80 text-sm">{t.footer.tagline}</p>
            <div className="inline-block px-3 py-1 bg-[#2D7A3A]/20 text-[#2D7A3A] text-xs font-semibold rounded-full border border-[#2D7A3A]/30">
              {t.footer.badge}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t.footer.quickLinksTitle}</h4>
            <ul className="space-y-2">
              {[
                { label: t.footer.quickLinks[0], to: '/' },
                { label: t.footer.quickLinks[1], to: '/gram' },
                { label: t.footer.quickLinks[2], to: '/shiksha' },
                { label: t.footer.quickLinks[3], to: '/krishi' },
                { label: t.footer.quickLinks[4], to: '/vikas' },
                { label: t.footer.quickLinks[5], to: '/sampark' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-[#bfc9bb]/70 hover:text-white text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Gov Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t.footer.govLinksTitle}</h4>
            <ul className="space-y-2">
              {t.footer.govLinks.map(link => (
                <li key={link.label}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-[#bfc9bb]/70 hover:text-white text-sm transition-colors">
                    {link.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t.footer.contactTitle}</h4>
            <button className="px-5 py-2.5 bg-[#E8720C] text-white text-sm font-semibold rounded-xl hover:bg-[#d4650a] transition-colors w-full sm:w-auto">
              {t.footer.newsletterBtn}
            </button>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-[#bfc9bb]/50 text-xs text-center md:text-left">
            {t.footer.copyright}
          </div>
          <div className="flex gap-4 text-xs">
            <a href="#" className="text-[#bfc9bb]/50 hover:text-white transition-colors">{t.footer.bottomLinks[0]}</a>
            <a href="#" className="text-[#bfc9bb]/50 hover:text-white transition-colors">{t.footer.bottomLinks[1]}</a>
            <a href="#" className="text-[#bfc9bb]/50 hover:text-white transition-colors">{t.footer.bottomLinks[2]}</a>
          </div>
          <button 
            onClick={() => window.scrollTo(0,0)} 
            className="text-[#bfc9bb]/50 hover:text-white text-xs flex items-center gap-1 transition-colors"
          >
            ↑ {t.footer.backToTop}
          </button>
        </div>
      </div>
    </footer>
  );
}
