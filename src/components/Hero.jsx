import React, { useState, useEffect, useRef, memo } from 'react';
import { ArrowRight, FolderOpen } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { ALL_PROJECTS } from '../data/projectsData';

function Hero() {
  const { t, lang, playSound, setSelectedProjectForModal } = usePortfolio();
  const [hoveredId, setHoveredId] = useState(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);
  const canParallaxRef = useRef(false);

  const showcaseIds = ['posturelens', 'vaultsentinel', 'vibedoc'];
  const showcaseProjects = showcaseIds
    .map((id) => ALL_PROJECTS.find((p) => p.id === id))
    .filter(Boolean);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    canParallaxRef.current = !reduced && finePointer;
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const startLerp = () => {
    if (rafRef.current) return;
    const step = () => {
      const dx = targetRef.current.x - currentRef.current.x;
      const dy = targetRef.current.y - currentRef.current.y;
      currentRef.current.x += dx * 0.09;
      currentRef.current.y += dy * 0.09;

      setParallax({ x: currentRef.current.x, y: currentRef.current.y });

      if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(step);
  };

  const handlePointerMove = (e) => {
    if (!canParallaxRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    targetRef.current = { x: nx * 12, y: ny * 10 };
    startLerp();
  };

  const handlePointerLeave = () => {
    targetRef.current = { x: 0, y: 0 };
    startLerp();
  };

  const handleOpenProject = (project) => {
    playSound('modal');
    setSelectedProjectForModal(project);
  };

  const getPlateFocusClass = (id) => {
    if (!hoveredId) return 'opacity-100';
    return hoveredId === id ? 'opacity-100' : 'opacity-65';
  };

  return (
    <header
      id="hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28 px-4 sm:px-8 md:px-12 max-w-6xl mx-auto"
    >
      {/* Subtle Oversized Editorial Backdrop Typography (Inverse Depth Plane) */}
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${-parallax.x * 0.45}px, ${-parallax.y * 0.35}px, 0)`,
        }}
        className="pointer-events-none select-none absolute inset-x-0 top-6 sm:top-10 flex justify-center overflow-hidden -z-10 will-change-transform"
      >
        <span className="font-space font-extrabold tracking-tighter text-[15vw] sm:text-[130px] lg:text-[175px] leading-none text-slate-900/[0.035] dark:text-white/[0.03] whitespace-nowrap">
          Visual Archive
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left: Editorial Introduction */}
        <div className="lg:col-span-6 text-left">
          <div className="flex items-center gap-3.5 mb-7">
            <picture>
              <source srcSet="Image/fotomuka.webp" type="image/webp" />
              <img
                src="Image/fotomuka.jpg"
                alt="Fatir Gibran"
                width="56"
                height="56"
                loading="eager"
                decoding="async"
                className="w-14 h-14 rounded-2xl object-cover object-top border border-slate-200 dark:border-[#1D2330] shadow-sm"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=400&q=80';
                }}
              />
            </picture>
            <div>
              <div className="font-space font-bold text-base text-slate-900 dark:text-white leading-tight">
                Fatir Gibran
              </div>
              <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                {t.hero.statusBadge}
              </div>
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-space font-extrabold text-slate-900 dark:text-white leading-[1.08] tracking-tight mb-5">
            {lang === 'en' ? (
              <>
                Software, Edge AI &amp;{' '}
                <span className="text-cobalt dark:text-sky-400">Systems Archive.</span>
              </>
            ) : (
              <>
                Arsip Rekayasa Web,{' '}
                <span className="text-cobalt dark:text-sky-400">Edge AI &amp; Sistem.</span>
              </>
            )}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8 max-w-xl">
            {t.hero.bio}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#proyek"
              onClick={() => playSound('tab')}
              className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 font-space font-semibold py-3 px-6 rounded-xl text-sm spring-transition-fast active:scale-95 min-h-[46px]"
            >
              <span>{lang === 'en' ? 'Browse Archive' : 'Jelajahi Arsip'}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#kontak"
              onClick={() => playSound('click')}
              className="inline-flex items-center justify-center gap-2 bg-white dark:bg-[#11141B] border border-slate-200 dark:border-[#1D2330] hover:border-slate-300 dark:hover:border-slate-700 text-slate-800 dark:text-slate-200 font-space font-semibold py-3 px-6 rounded-xl text-sm spring-transition-fast active:scale-95 min-h-[46px]"
            >
              <span>{t.hero.ctaProjects}</span>
            </a>
          </div>
        </div>

        {/* Right: Spatial Interactive Visual Archive Cluster */}
        <div className="lg:col-span-6 relative">
          <div className="relative mx-auto max-w-lg sm:max-w-xl pt-2 pb-8">
            <div className="grid grid-cols-2 gap-4 items-start">
              {/* Plate 1: PostureLens (Depth 0.7x) */}
              {showcaseProjects[0] && (
                <div
                  style={{
                    transform: `translate3d(${parallax.x * 0.7}px, ${parallax.y * 0.7}px, 0)`,
                  }}
                  className="will-change-transform"
                >
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredId(showcaseProjects[0].id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => handleOpenProject(showcaseProjects[0])}
                    className={`w-full text-left bg-white dark:bg-[#11141B] p-2 rounded-2xl border border-slate-200/90 dark:border-[#1D2330] archive-shadow hover:archive-shadow-hover spring-transition-fast -rotate-2 hover:rotate-0 hover:-translate-y-2 hover:scale-[1.02] hover:z-20 active:scale-[0.98] group ${getPlateFocusClass(showcaseProjects[0].id)}`}
                  >
                    <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-100 dark:bg-[#090B10]">
                      <img
                        src={showcaseProjects[0].image}
                        alt={showcaseProjects[0].title}
                        decoding="async"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="px-2 pt-2.5 pb-1 flex items-center justify-between gap-2">
                      <span className="font-space font-bold text-xs sm:text-sm text-slate-900 dark:text-white group-hover:text-cobalt dark:group-hover:text-sky-400 transition-colors">
                        {showcaseProjects[0].title}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">Edge AI</span>
                    </div>
                  </button>
                </div>
              )}

              {/* Plate 2: VaultSentinel (Depth 1.0x) */}
              {showcaseProjects[1] && (
                <div
                  style={{
                    transform: `translate3d(${parallax.x * 1.0}px, ${parallax.y * 1.0}px, 0)`,
                  }}
                  className="will-change-transform mt-6"
                >
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredId(showcaseProjects[1].id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => handleOpenProject(showcaseProjects[1])}
                    className={`w-full text-left bg-white dark:bg-[#11141B] p-2 rounded-2xl border border-slate-200/90 dark:border-[#1D2330] archive-shadow hover:archive-shadow-hover spring-transition-fast rotate-2 hover:rotate-0 hover:-translate-y-2 hover:scale-[1.02] hover:z-20 active:scale-[0.98] group ${getPlateFocusClass(showcaseProjects[1].id)}`}
                  >
                    <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-100 dark:bg-[#090B10]">
                      <img
                        src={showcaseProjects[1].image}
                        alt={showcaseProjects[1].title}
                        decoding="async"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="px-2 pt-2.5 pb-1 flex items-center justify-between gap-2">
                      <span className="font-space font-bold text-xs sm:text-sm text-slate-900 dark:text-white group-hover:text-cobalt dark:group-hover:text-sky-400 transition-colors">
                        {showcaseProjects[1].title}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">Security</span>
                    </div>
                  </button>
                </div>
              )}

              {/* Plate 3: VibeDoc (Depth 0.85x) */}
              {showcaseProjects[2] && (
                <div
                  style={{
                    transform: `translate3d(${parallax.x * 0.85}px, ${parallax.y * 0.85}px, 0)`,
                  }}
                  className="will-change-transform -mt-2"
                >
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredId(showcaseProjects[2].id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => handleOpenProject(showcaseProjects[2])}
                    className={`w-full text-left bg-white dark:bg-[#11141B] p-2 rounded-2xl border border-slate-200/90 dark:border-[#1D2330] archive-shadow hover:archive-shadow-hover spring-transition-fast rotate-1 hover:rotate-0 hover:-translate-y-2 hover:scale-[1.02] hover:z-20 active:scale-[0.98] group ${getPlateFocusClass(showcaseProjects[2].id)}`}
                  >
                    <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-100 dark:bg-[#090B10]">
                      <img
                        src={showcaseProjects[2].image}
                        alt={showcaseProjects[2].title}
                        decoding="async"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="px-2 pt-2.5 pb-1 flex items-center justify-between gap-2">
                      <span className="font-space font-bold text-xs sm:text-sm text-slate-900 dark:text-white group-hover:text-cobalt dark:group-hover:text-sky-400 transition-colors">
                        {showcaseProjects[2].title}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">Spec AI</span>
                    </div>
                  </button>
                </div>
              )}

              {/* Archive Folder Node (Foreground Depth 1.2x) */}
              <div
                style={{
                  transform: `translate3d(${parallax.x * 1.2}px, ${parallax.y * 1.2}px, 0)`,
                }}
                className="will-change-transform mt-4"
              >
                <a
                  href="#proyek"
                  onMouseEnter={() => setHoveredId('folder')}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => playSound('tab')}
                  className={`bg-gradient-to-br from-[#2575FC] to-[#0052CC] text-white p-5 rounded-2xl archive-shadow hover:archive-shadow-hover spring-transition-fast hover:-translate-y-2 hover:scale-[1.02] active:scale-[0.98] flex flex-col justify-between min-h-[140px] group ${getPlateFocusClass('folder')}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 spring-transition-fast">
                      <FolderOpen className="w-5 h-5 text-white" />
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/75 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <div>
                    <div className="font-space font-bold text-base leading-snug">
                      {lang === 'en' ? '20 Works' : '20 Proyek'}
                    </div>
                    <div className="text-xs font-mono text-white/80 mt-0.5">
                      {lang === 'en' ? '12 UI/UX Captures' : '12 Tangkapan UI/UX'}
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default memo(Hero);
