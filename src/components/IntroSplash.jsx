import React, { useState, useEffect, memo } from 'react';

const FLOATING_TILES = [
  {
    name: 'TypeScript',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
    pos: 'top-[14%] left-[12%] sm:left-[18%] -rotate-12',
    delay: '0s',
  },
  {
    name: 'React',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
    pos: 'top-[16%] right-[12%] sm:right-[18%] rotate-12',
    delay: '0.4s',
  },
  {
    name: 'Next.js',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg',
    pos: 'bottom-[18%] left-[14%] sm:left-[22%] rotate-6',
    delay: '0.8s',
  },
  {
    name: 'Vite',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg',
    pos: 'bottom-[16%] right-[14%] sm:right-[20%] -rotate-6',
    delay: '0.2s',
  },
  {
    name: 'Python',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
    pos: 'top-[48%] left-[6%] sm:left-[10%] -rotate-6 hidden sm:flex',
    delay: '0.6s',
  },
  {
    name: 'Tailwind',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
    pos: 'top-[48%] right-[6%] sm:right-[10%] rotate-6 hidden sm:flex',
    delay: '1.0s',
  },
];

function IntroSplash() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return !sessionStorage.getItem('fatir_splash_shown');
  });
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!visible) return;
    sessionStorage.setItem('fatir_splash_shown', '1');
    const fadeTimer = setTimeout(() => setFading(true), 1250);
    const hideTimer = setTimeout(() => setVisible(false), 1650);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      onClick={() => {
        setFading(true);
        setTimeout(() => setVisible(false), 300);
      }}
      className={`fixed inset-0 z-[9999] bg-[#050C0A] flex flex-col items-center justify-center overflow-hidden cursor-pointer transition-opacity duration-400 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Emerald Ambient Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(20, 184, 166, 0.22) 0%, rgba(5, 12, 10, 0) 65%)',
        }}
      />

      {/* Floating Tool Logo Tiles */}
      {FLOATING_TILES.map((tile) => (
        <div
          key={tile.name}
          style={{ animationDelay: tile.delay }}
          className={`absolute ${tile.pos} w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#0B1714]/90 border border-[#18332B] shadow-2xl flex items-center justify-center p-2.5 animate-splash-float`}
        >
          <img src={tile.logo} alt={tile.name} className="w-full h-full object-contain" />
        </div>
      ))}

      {/* Center Welcome Typography */}
      <div className="relative z-10 text-center px-4 select-none">
        <span className="block text-[11px] sm:text-xs font-mono uppercase tracking-[0.35em] text-teal-400/80 mb-2">
          WELCOME TO MY
        </span>
        <div className="font-space font-extrabold text-4xl sm:text-6xl tracking-tight text-white">
          Porto<span className="italic font-normal text-teal-400">folio</span>
        </div>
      </div>
    </div>
  );
}

export default memo(IntroSplash);
