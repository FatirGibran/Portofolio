import React, { useState, useEffect, useCallback, memo } from 'react';
import { Menu, X, Sun, Moon, Globe, Search, Volume2, VolumeX } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const InsigniaFG = memo(({ className = "w-7 h-7" }) => (
  <div className={`relative flex items-center justify-center ${className} group`}>
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full transform-gpu transition-transform duration-200 group-hover:scale-105">
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="9"
        className="fill-slate-900 dark:fill-white stroke-slate-800 dark:stroke-slate-200"
        strokeWidth="1.2"
      />
      <path
        d="M11 11H23M11 11V25M11 18H20"
        className="stroke-white dark:stroke-slate-900"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25 21V25H18"
        className="stroke-white dark:stroke-slate-900"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="25" cy="11" r="2.2" fill="#0066FF" />
    </svg>
  </div>
));

function Navbar() {
  const {
    isDark,
    toggleTheme,
    lang,
    toggleLang,
    soundEnabled,
    toggleSound,
    playSound,
    setIsCommandPaletteOpen,
  } = usePortfolio();

  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'tentang', label: lang === 'en' ? 'About' : 'Tentang' },
    { id: 'keterampilan', label: lang === 'en' ? 'Skills' : 'Keahlian' },
    { id: 'proyek', label: lang === 'en' ? 'Projects' : 'Proyek' },
    { id: 'kontak', label: lang === 'en' ? 'Contact' : 'Kontak' },
  ];

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
          const currentProgress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
          setScrollProgress(Math.min(100, Math.max(0, currentProgress)));

          const sections = ['hero', 'proyek', 'tentang', 'keterampilan', 'kontak'];
          let current = 'hero';
          for (const section of sections) {
            const el = document.getElementById(section);
            if (el && window.scrollY >= el.offsetTop - 220) {
              current = section;
            }
          }
          setActiveSection(current);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = useCallback(
    (id) => {
      playSound('tab');
      setIsOpen(false);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [playSound]
  );

  return (
    <>
      {/* Subtle 2px Top Scroll Progress */}
      <div
        className="fixed top-0 left-0 h-[2px] z-[100] bg-cobalt transition-all duration-75 ease-out pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
      />

      <header className="sticky top-0 z-50 w-full bg-canvas-light/85 dark:bg-[#050C0A]/85 backdrop-blur-md border-b border-slate-200/70 dark:border-[#18332B] transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 md:px-12 h-16 flex items-center justify-between">
          {/* Brand */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              setIsOpen(false);
              playSound('click');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 group min-h-[40px]"
          >
            <InsigniaFG className="w-7 h-7 flex-shrink-0" />
            <span className="font-space font-bold text-sm sm:text-base tracking-tight text-slate-900 dark:text-white">
              Fatir Gibran
            </span>
          </a>

          {/* Center Minimal Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'text-teal-700 dark:text-teal-300 bg-teal-500/10 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="hidden md:flex items-center gap-1.5">
            <button
              onClick={() => {
                setIsCommandPaletteOpen(true);
                playSound('modal');
              }}
              title="Command Palette (Cmd + K)"
              className="flex items-center gap-1.5 h-8 px-2.5 rounded-lg border border-slate-200 dark:border-[#1D2330] bg-white dark:bg-[#11141B] text-xs font-mono text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <span>Cmd+K</span>
            </button>

            <button
              onClick={() => {
                playSound('tab');
                toggleLang();
              }}
              title={lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
              className="flex items-center justify-center gap-1 h-8 px-2.5 rounded-lg border border-slate-200 dark:border-[#1D2330] bg-white dark:bg-[#11141B] text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-slate-400" />
              <span>{lang.toUpperCase()}</span>
            </button>

            <button
              onClick={() => {
                playSound('toggle');
                toggleTheme();
              }}
              title={isDark ? 'Mode Terang' : 'Mode Gelap'}
              className="flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 dark:border-[#1D2330] bg-white dark:bg-[#11141B] text-slate-700 dark:text-amber-400 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => {
                playSound('toggle');
                toggleTheme();
              }}
              className="flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-[#1D2330] bg-white dark:bg-[#11141B] text-slate-700 dark:text-amber-400"
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => {
                setIsOpen(!isOpen);
                playSound('click');
              }}
              className="flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-[#1D2330] bg-white dark:bg-[#11141B] text-slate-700 dark:text-slate-200"
              aria-label="Menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {isOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-[#1D2330] bg-canvas-light dark:bg-canvas-dark px-4 py-4 space-y-3">
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-medium min-h-[44px] ${
                      activeSection === item.id
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-semibold'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-slate-200 dark:border-[#1D2330] grid grid-cols-3 gap-2">
              <button
                onClick={() => {
                  setIsOpen(false);
                  setIsCommandPaletteOpen(true);
                  playSound('modal');
                }}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-mono font-semibold min-h-[42px]"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Cmd+K</span>
              </button>

              <button
                onClick={toggleSound}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-slate-200 dark:border-[#1D2330] text-xs font-medium text-slate-700 dark:text-slate-300 min-h-[42px]"
              >
                {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-emerald-600" /> : <VolumeX className="w-3.5 h-3.5 text-slate-400" />}
                <span>{soundEnabled ? 'Sound' : 'Muted'}</span>
              </button>

              <button
                onClick={() => {
                  playSound('tab');
                  toggleLang();
                }}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-slate-200 dark:border-[#1D2330] text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 min-h-[42px]"
              >
                <Globe className="w-3.5 h-3.5 text-cobalt" />
                <span>{lang.toUpperCase()}</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

export default memo(Navbar);
