import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import LanguageToggle from './ui/LanguageToggle';

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);
  const [progress,    setProgress]    = useState(0);
  const location = useLocation();
  const { t } = useTranslation();

  const navLinks = [
    { to: '/',        label: t.nav.home },
    { to: '/gram',    label: t.nav.village },
    { to: '/shiksha', label: t.nav.education },
    { to: '/krishi',  label: t.nav.agriculture },
    { to: '/vikas',   label: t.nav.development },
    { to: '/samachar',label: t.nav.news },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/sampark', label: t.nav.contact },
  ];

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
    document.body.style.overflow = '';
  }, [location]);

  // Scroll effects
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      const docH = document.body.scrollHeight - window.innerHeight;
      setProgress(docH > 0 ? Math.floor((window.scrollY / docH) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openMenu  = () => { setMenuOpen(true);  document.body.style.overflow = 'hidden'; };
  const closeMenu = () => { setMenuOpen(false); document.body.style.overflow = '';       };

  return (
    <>
      <header
        id="top-nav"
        className={`fixed top-0 w-full z-50 transition-all duration-300 h-16 md:h-[72px] ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.07)]' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 md:px-16 flex justify-between items-center relative">
          {/* Brand */}
          <Link to="/" className="brand-logo flex items-center gap-2 text-[#2D7A3A] font-['Yatra_One'] text-[22px]">
            <span className="wheat-emoji text-2xl">🌾</span>
            <span>{t.nav.logo}</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `nav-link font-medium text-[15px] text-[#181d18] hover:text-[#2D7A3A] transition-colors px-1${isActive ? ' active' : ''}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* CTA & Language */}
          <div className="hidden md:flex items-center gap-4">
            <LanguageToggle variant="navbar" />
            <Link
              to="/sampark"
              className="inline-flex items-center whitespace-nowrap bg-[#E8720C] text-white font-semibold text-sm px-6 py-2.5 rounded-full hover:opacity-90 hover:shadow-md transition-all"
            >
              {t.nav.cta} →
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={openMenu}
            aria-label="मेनू खोलें"
            className="md:hidden flex items-center justify-center p-2 text-[#181d18] hover:text-[#2D7A3A] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2D7A3A]"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Scroll progress bar */}
        <div
          id="scroll-progress"
          className="absolute bottom-0 left-0 h-[3px] transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] bg-white/95 backdrop-blur-md flex flex-col pt-20 px-4 pb-8 overflow-y-auto">
          <button
            onClick={closeMenu}
            aria-label="मेनू बंद करें"
            className="absolute top-4 right-4 p-2 text-[#181d18] hover:text-[#2D7A3A] rounded-lg focus:outline-none"
          >
            <X size={24} />
          </button>
          <nav className="flex flex-col space-y-6 mt-8">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                onClick={closeMenu}
                className="text-2xl font-medium text-[#181d18] hover:text-[#2D7A3A] border-b border-[#e0e4db] pb-2 transition-colors"
              >
                {label}
              </Link>
            ))}
            <div className="pt-4 flex flex-col gap-4">
              <div className="flex justify-center mb-2">
                <LanguageToggle variant="mobile" />
              </div>
              <Link
                to="/sampark"
                onClick={closeMenu}
                className="inline-flex w-full items-center justify-center bg-[#E8720C] text-white font-semibold text-lg px-6 py-4 rounded-full hover:opacity-90 transition-all"
              >
                {t.nav.cta} →
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
