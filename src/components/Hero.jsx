import React, { useState, useEffect, useRef, memo } from 'react';
import { ArrowRight, FolderOpen } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

function Hero() {
  const { t, lang, playSound } = usePortfolio();
  const [scrollY, setScrollY] = useState(0);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const canMotionRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    canMotionRef.current = !reduced;
    if (reduced) return;

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrollY(Math.min(window.scrollY, 600));
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handlePointerMove = (e) => {
    if (!canMotionRef.current) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointerOffset({ x: nx * 10, y: ny * 8 });
  };

  const handlePointerLeave = () => {
    setPointerOffset({ x: 0, y: 0 });
  };

  return (
    <header
      id="hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden pt-10 sm:pt-16 pb-16 sm:pb-24 px-4 sm:px-8 md:px-12 max-w-6xl mx-auto min-h-[82vh] flex flex-col justify-between"
    >
      {/* Top Row: Compact Intro Tag + Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 z-20">
        <p className="font-space font-semibold text-sm sm:text-base text-slate-700 dark:text-slate-300">
          {lang === 'en' ? "Hello, I'm Fatir Gibran" : 'Halo, Saya Fatir Gibran'}
        </p>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
          {t.hero.statusBadge}
        </span>
      </div>

      {/* Center Stage: Giant Backdrop Name + Highlighted Large Portrait */}
      <div className="relative my-6 sm:my-10 flex flex-col items-center justify-center min-h-[340px] sm:min-h-[440px]">
        {/* Giant Horizontal Backdrop Typography */}
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${-pointerOffset.x * 0.6}px, ${scrollY * 0.14 - pointerOffset.y * 0.4}px, 0)`,
          }}
          className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center overflow-hidden z-0 transition-transform duration-300 ease-out"
        >
          <span className="font-space font-extrabold tracking-tighter text-[15.5vw] sm:text-[138px] lg:text-[184px] leading-none text-slate-900/[0.06] dark:text-white/[0.055] whitespace-nowrap">
            Fatir Gibran
          </span>
        </div>

        {/* Highlighted Large Portrait Layered in Front of Giant Text */}
        <div
          style={{
            transform: `translate3d(${pointerOffset.x * 0.4}px, ${scrollY * -0.06 + pointerOffset.y * 0.3}px, 0)`,
          }}
          className="relative z-10 w-64 sm:w-80 md:w-[340px] aspect-[4/5] rounded-3xl overflow-hidden bg-slate-100 dark:bg-[#11141B] border border-slate-200/80 dark:border-[#1D2330] archive-shadow transition-transform duration-300 ease-out"
        >
          <picture>
            <source srcSet="Image/fotomuka.webp" type="image/webp" />
            <img
              src="Image/fotomuka.jpg"
              alt="Fatir Gibran"
              width="340"
              height="425"
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover object-top"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=800&q=80';
              }}
            />
          </picture>
          {/* Soft Bottom Fade into Canvas (matching video's feathered bottom) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-canvas-light/95 via-canvas-light/40 to-transparent dark:from-canvas-dark/95 dark:via-canvas-dark/40" />
          <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-xs font-mono">
            <span className="font-bold text-slate-900 dark:text-white">
              Telkom University Purwokerto
            </span>
            <span className="text-cobalt dark:text-sky-400 font-semibold">
              2023 – 2026
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Row: Concise Editorial Pitch + Actions */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end z-20 pt-4 border-t border-slate-200/70 dark:border-[#1D2330]">
        <div className="md:col-span-7">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-space font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug mb-2">
            {lang === 'en'
              ? 'Full-Stack Engineering, On-Device Edge AI & Local Security.'
              : 'Rekayasa Full-Stack, Edge AI Lokal & Keamanan Sistem.'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            {t.hero.bio}
          </p>
        </div>

        <div className="md:col-span-5 flex flex-wrap md:justify-end items-center gap-3">
          <a
            href="#proyek"
            onClick={() => playSound('tab')}
            className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 font-space font-semibold py-3 px-5 rounded-xl text-sm spring-transition-fast active:scale-95 min-h-[46px]"
          >
            <FolderOpen className="w-4 h-4 text-cobalt dark:text-cobalt" />
            <span>{lang === 'en' ? 'Visual Archive (20)' : 'Arsip Karya (20)'}</span>
          </a>

          <a
            href="#kontak"
            onClick={() => playSound('click')}
            className="inline-flex items-center justify-center gap-2 bg-cobalt hover:bg-cobalt-hover text-white font-space font-semibold py-3 px-5 rounded-xl text-sm spring-transition-fast active:scale-95 min-h-[46px]"
          >
            <span>{t.hero.ctaProjects}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>
  );
}

export default memo(Hero);
