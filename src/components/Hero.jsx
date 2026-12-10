import React, { useState, useEffect, useRef, memo } from 'react';
import { ArrowRight, FolderOpen } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { ALL_PROJECTS } from '../data/projectsData';

const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

const ORBIT_TOOLS = [
  {
    name: 'TypeScript',
    logo: `${DEVICON_BASE}/typescript/typescript-original.svg`,
    pos: 'top-4 -left-4 sm:-left-10 -rotate-6',
    delay: '0s',
  },
  {
    name: 'React',
    logo: `${DEVICON_BASE}/react/react-original.svg`,
    pos: 'top-8 -right-4 sm:-right-10 rotate-6',
    delay: '0.4s',
  },
  {
    name: 'Python',
    logo: `${DEVICON_BASE}/python/python-original.svg`,
    pos: 'bottom-24 -left-5 sm:-left-12 rotate-3',
    delay: '0.8s',
  },
  {
    name: 'Next.js',
    logo: `${DEVICON_BASE}/nextjs/nextjs-original.svg`,
    pos: 'bottom-20 -right-5 sm:-right-12 -rotate-3',
    delay: '1.1s',
    invertDark: true,
  },
  {
    name: 'Docker',
    logo: `${DEVICON_BASE}/docker/docker-original.svg`,
    pos: 'top-1/2 -left-8 sm:-left-16 -translate-y-1/2 -rotate-3 hidden md:flex',
    delay: '0.6s',
  },
  {
    name: 'Firebase',
    logo: `${DEVICON_BASE}/firebase/firebase-original.svg`,
    pos: 'top-1/2 -right-8 sm:-right-16 -translate-y-1/2 rotate-3 hidden md:flex',
    delay: '0.9s',
  },
];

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
    setPointerOffset({ x: nx * 12, y: ny * 10 });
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
      <div style={{ animationDelay: '60ms' }} className="animate-hero-enter flex flex-col sm:flex-row sm:items-center justify-between gap-2 z-20">
        <p className="font-space font-semibold text-sm sm:text-base text-slate-700 dark:text-slate-300">
          {lang === 'en' ? "Hello, I'm Fatir Gibran" : 'Halo, Saya Fatir Gibran'}
        </p>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
          {t.hero.statusBadge}
        </span>
      </div>

      {/* Center Stage: Giant Backdrop Name + Highlighted Large Portrait + Floating Internet Logos */}
      <div className="relative my-6 sm:my-10 flex flex-col items-center justify-center min-h-[360px] sm:min-h-[450px]">
        {/* Giant Horizontal Backdrop Typography */}
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${-pointerOffset.x * 0.65}px, ${scrollY * 0.16 - pointerOffset.y * 0.45}px, 0)`,
          }}
          className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center overflow-hidden z-0 transition-transform duration-300 ease-out"
        >
          <span className="font-space font-extrabold tracking-tighter text-[15.5vw] sm:text-[138px] lg:text-[184px] leading-none text-slate-900/[0.06] dark:text-white/[0.055] whitespace-nowrap">
            Fatir Gibran
          </span>
        </div>

        {/* Highlighted Portrait + Orbiting Official Tool Logos */}
        <div style={{ animationDelay: '160ms' }} className="animate-hero-enter relative z-10">
          <div
            style={{
              transform: `perspective(1000px) rotateX(${-pointerOffset.y * 0.45}deg) rotateY(${pointerOffset.x * 0.5}deg) translate3d(${pointerOffset.x * 0.4}px, ${scrollY * -0.06 + pointerOffset.y * 0.3}px, 0)`,
            }}
            className="relative transition-transform duration-300 ease-out"
          >
            {/* Floating Official CDN Tool Pills */}
            {ORBIT_TOOLS.map((tool) => (
              <div
                key={tool.name}
                className={`hidden sm:flex absolute ${tool.pos} z-20 pointer-events-none select-none`}
              >
                <div
                  style={{ animationDelay: tool.delay }}
                  title={tool.name}
                  className="animate-float-gentle flex items-center gap-2 px-3 py-2 rounded-2xl bg-white/95 dark:bg-[#11141B]/95 border border-slate-200/90 dark:border-[#1D2330] archive-shadow backdrop-blur-md"
                >
                  <img
                    src={tool.logo}
                    alt={tool.name}
                    className={`w-5 h-5 object-contain ${tool.invertDark ? 'dark:invert' : ''}`}
                  />
                  <span className="text-[11px] font-space font-bold text-slate-800 dark:text-slate-100">
                    {tool.name}
                  </span>
                </div>
              </div>
            ))}

            <div className="animate-float-gentle w-64 sm:w-80 md:w-[340px] aspect-[4/5] rounded-3xl overflow-hidden bg-slate-100 dark:bg-[#11141B] border border-slate-200/80 dark:border-[#1D2330] archive-shadow relative group">
            <picture>
              <source srcSet="Image/fotomuka.webp" type="image/webp" />
              <img
                src="Image/fotomuka.jpg"
                alt="Fatir Gibran"
                width="340"
                height="425"
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=800&q=80';
                }}
              />
            </picture>
            {/* Soft Bottom Fade into Canvas */}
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
        </div>
      </div>

      {/* Bottom Row: Concise Editorial Pitch + Actions */}
      <div style={{ animationDelay: '280ms' }} className="animate-hero-enter grid grid-cols-1 md:grid-cols-12 gap-6 items-end z-20 pt-4 border-t border-slate-200/70 dark:border-[#1D2330]">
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
            className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 font-space font-semibold py-3 px-5 rounded-xl text-sm spring-transition-fast hover:-translate-y-0.5 active:scale-95 min-h-[46px]"
          >
            <FolderOpen className="w-4 h-4 text-cobalt dark:text-cobalt" />
            <span>
              {lang === 'en' ? `Visual Archive (${ALL_PROJECTS.length})` : `Arsip Karya (${ALL_PROJECTS.length})`}
            </span>
          </a>

          <a
            href="#kontak"
            onClick={() => playSound('click')}
            className="inline-flex items-center justify-center gap-2 bg-cobalt hover:bg-cobalt-hover text-white font-space font-semibold py-3 px-5 rounded-xl text-sm spring-transition-fast hover:-translate-y-0.5 active:scale-95 shadow-md shadow-cobalt/20 min-h-[46px]"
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
