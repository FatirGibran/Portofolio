import React, { useState, useCallback, memo } from 'react';
import { ArrowRight, MapPin, RotateCw } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

function Hero() {
  const { t, lang, playSound } = usePortfolio();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [isFlipped, setIsFlipped] = useState(false);

  const handleCardMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 16, ry: x * 18 });
  }, []);

  const handleCardLeave = useCallback(() => {
    setTilt({ rx: 0, ry: 0 });
  }, []);

  return (
    <header
      id="hero"
      className="relative overflow-hidden emerald-ambient pt-8 pb-20 sm:pt-12 sm:pb-28 px-4 sm:px-8 md:px-12 max-w-6xl mx-auto min-h-[82vh] flex items-center"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left: Split Solid + Hollow Name & Editorial Intro */}
        <div className="lg:col-span-7 text-left">
          <div style={{ animationDelay: '60ms' }} className="animate-hero-enter inline-flex items-center gap-2 text-xs font-mono text-teal-600 dark:text-teal-400 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
            <span>{lang === 'en' ? 'hello, i am' : 'halo, saya'}</span>
          </div>

          <h1 style={{ animationDelay: '140ms' }} className="animate-hero-enter font-space font-extrabold leading-[0.95] tracking-tight mb-5 select-none">
            <span className="block text-5xl sm:text-7xl lg:text-[5.25rem] text-slate-900 dark:text-white">
              FATIR
            </span>
            <span className="block text-5xl sm:text-7xl lg:text-[5.25rem] text-hollow mt-1">
              GIBRAN
            </span>
          </h1>

          <p style={{ animationDelay: '220ms' }} className="animate-hero-enter text-sm sm:text-base font-space font-medium text-slate-600 dark:text-slate-300 mb-4">
            {lang === 'en' ? 'Informatics Engineering Student • ' : 'Mahasiswa Teknik Informatika • '}
            <span className="text-teal-600 dark:text-teal-400 font-bold">
              Full-Stack &amp; Edge AI
            </span>
          </p>

          <p style={{ animationDelay: '290ms' }} className="animate-hero-enter text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl mb-6">
            {t.hero.bio}
          </p>

          <div style={{ animationDelay: '350ms' }} className="animate-hero-enter flex flex-wrap items-center gap-4 text-xs font-mono text-slate-500 dark:text-slate-400 mb-8">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-teal-500" />
              Purwokerto, ID
            </span>
            <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              {lang === 'en' ? 'Available for work' : 'Terbuka untuk kolaborasi'}
            </span>
          </div>

          <div style={{ animationDelay: '420ms' }} className="animate-hero-enter flex flex-wrap items-center gap-3">
            <a
              href="#proyek"
              onClick={() => playSound('tab')}
              className="inline-flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-space font-bold py-3 px-6 rounded-xl text-sm spring-transition-fast active:scale-95 shadow-lg shadow-teal-500/20 min-h-[46px]"
            >
              <span>{lang === 'en' ? 'View Projects' : 'Lihat Proyek'}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#kontak"
              onClick={() => playSound('click')}
              className="inline-flex items-center justify-center gap-2 bg-white dark:bg-[#0B1714] border border-slate-200 dark:border-[#18332B] hover:border-teal-500/60 text-slate-800 dark:text-slate-200 font-space font-semibold py-3 px-6 rounded-xl text-sm spring-transition-fast active:scale-95 min-h-[46px]"
            >
              <span>{t.hero.ctaProjects}</span>
            </a>
          </div>
        </div>

        {/* Right: Hanging 3D Interactive Lanyard ID Card */}
        <div style={{ animationDelay: '220ms' }} className="animate-hero-enter lg:col-span-5 flex flex-col items-center justify-start relative pt-2 lg:-mt-16">
          <div className="animate-lanyard-sway flex flex-col items-center">
            {/* Lanyard Strap */}
            <div className="w-9 h-24 sm:h-28 bg-gradient-to-b from-slate-900 via-[#0E1B18] to-slate-800 border-x border-slate-700/60 flex flex-col items-center justify-center overflow-hidden shadow-md">
              <span className="text-[8px] font-mono tracking-[0.25em] text-teal-400/70 -rotate-90 whitespace-nowrap select-none">
                FATIR GIBRAN • DEV
              </span>
            </div>

            {/* Metal Swivel Clip */}
            <div className="w-7 h-5 rounded-md bg-gradient-to-b from-slate-300 to-slate-500 border border-slate-600 shadow-sm flex items-center justify-center -mt-1 z-10">
              <div className="w-3 h-1.5 rounded-full bg-slate-800" />
            </div>

            {/* Interactive 3D ID Badge */}
            <div
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              onClick={() => {
                playSound('tab');
                setIsFlipped((prev) => !prev);
              }}
              title={lang === 'en' ? 'Click to flip ID pass' : 'Klik untuk membalik kartu ID'}
              style={{
                transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (isFlipped ? 180 : 0)}deg)`,
                transformStyle: 'preserve-3d',
                transition: tilt.rx === 0 && tilt.ry === 0 ? 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)' : 'transform 0.08s ease-out',
              }}
              className="relative w-64 sm:w-72 h-[370px] sm:h-[400px] -mt-1 cursor-pointer select-none"
            >
              {/* Front Face */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'translateZ(1px)',
                  opacity: isFlipped ? 0 : 1,
                  pointerEvents: isFlipped ? 'none' : 'auto',
                  transition: 'opacity 0.2s ease',
                }}
                className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#0F241E] via-[#091512] to-[#050C0A] border border-[#1E3F35] p-5 flex flex-col justify-between archive-shadow overflow-hidden"
              >
                {/* Slot Hole */}
                <div className="w-10 h-2 rounded-full bg-[#050C0A] border border-[#1E3F35] mx-auto mb-2" />

                {/* Top Header */}
                <div className="flex items-center justify-between text-[10px] font-mono text-teal-400/90 uppercase tracking-widest">
                  <span>ID // 2026</span>
                  <span>TUP • IF</span>
                </div>

                {/* Portrait */}
                <div className="relative my-3 mx-auto w-36 h-40 sm:w-40 sm:h-44 rounded-2xl overflow-hidden border border-teal-500/30 bg-[#050C0A]">
                  <img
                    src="Image/fotomuka.webp"
                    alt="Fatir Gibran"
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'Image/fotomuka.jpg';
                    }}
                  />
                </div>

                {/* Name & Role */}
                <div className="text-center">
                  <div className="font-space font-extrabold text-xl text-white tracking-tight">
                    FATIR GIBRAN
                  </div>
                  <div className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest mt-0.5">
                    SOFTWARE &amp; EDGE AI
                  </div>
                </div>

                {/* Footer Pill */}
                <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>fatirgibran.my.id</span>
                  <span className="inline-flex items-center gap-1 text-teal-400">
                    <RotateCw className="w-3 h-3" />
                    Flip
                  </span>
                </div>
              </div>

              {/* Back Face */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg) translateZ(1px)',
                  opacity: isFlipped ? 1 : 0,
                  pointerEvents: isFlipped ? 'auto' : 'none',
                  transition: 'opacity 0.2s ease',
                }}
                className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#0B1714] via-[#07110E] to-[#050C0A] border border-teal-500/40 p-6 flex flex-col justify-between archive-shadow overflow-hidden"
              >
                <div className="w-10 h-2 rounded-full bg-[#050C0A] border border-[#1E3F35] mx-auto" />

                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-teal-400 block mb-2">
                    Engineering Credentials
                  </span>
                  <h3 className="font-space font-bold text-lg text-white mb-3">
                    Core Focus
                  </h3>
                  <ul className="space-y-2 text-xs font-mono text-slate-300">
                    <li>• Next.js 15 / React 19 / TS</li>
                    <li>• Python / FastAPI / Go</li>
                    <li>• MediaPipe WASM / YOLOv8</li>
                    <li>• AES-128 Fernet / Docker</li>
                    <li>• 95.8% PyTest Coverage</li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-teal-400">
                  <span>Chairman HMIF 25/26</span>
                  <span className="inline-flex items-center gap-1">
                    <RotateCw className="w-3 h-3" />
                    Front
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default memo(Hero);
