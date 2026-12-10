import React, { memo } from 'react';
import { GraduationCap, MapPin, ShieldCheck, Terminal } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { CAREER_TIMELINE_DATA } from '../data/timelineData';

function About() {
  const { t, lang } = usePortfolio();

  const quickFacts = [
    {
      icon: Terminal,
      label: lang === 'en' ? 'Focus' : 'Fokus',
      value: 'Full-Stack, Edge AI & Security',
    },
    {
      icon: GraduationCap,
      label: lang === 'en' ? 'Degree' : 'Pendidikan',
      value: 'S1 Teknik Informatika',
    },
    {
      icon: MapPin,
      label: lang === 'en' ? 'Campus' : 'Institusi',
      value: 'Telkom University Purwokerto',
    },
    {
      icon: ShieldCheck,
      label: lang === 'en' ? 'Standard' : 'Standar',
      value: 'Clean Architecture & 95.8% Coverage',
    },
  ];

  // Stepped vertical offsets on desktop to mirror the diagonal milestone staircase
  const stepOffsets = ['lg:mt-0', 'lg:mt-10', 'lg:mt-20'];

  return (
    <section
      id="tentang"
      className="relative py-20 sm:py-28 px-4 sm:px-8 md:px-12 max-w-6xl mx-auto scroll-mt-16 border-t border-slate-200/70 dark:border-[#18332B]"
    >
      {/* Top 2-Column Intro: Narrative + Circular Emerald Spotlight Portrait */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center mb-24">
        <div className="lg:col-span-7 space-y-6 scroll-reveal">
          <div className="space-y-3">
            <span className="inline-block text-xs font-mono font-semibold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
              01 / PORTOFOLIO
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-space font-extrabold tracking-tight text-slate-900 dark:text-white">
              {lang === 'en' ? (
                <>
                  About <span className="text-teal-600 dark:text-teal-400">Me</span>
                </>
              ) : (
                <>
                  Tentang <span className="text-teal-600 dark:text-teal-400">Saya</span>
                </>
              )}
            </h2>
          </div>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            {t.about.subtitle}
          </p>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
            {lang === 'en'
              ? 'I build web systems, local-first computer vision tools, and desktop security utilities with an emphasis on deterministic behavior, clean architecture, and measurable reliability.'
              : 'Saya merancang aplikasi web modern, sistem Computer Vision lokal yang menjaga privasi, serta utilitas keamanan desktop dengan fokus pada arsitektur bersih dan keandalan terukur.'}
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {quickFacts.map((fact, idx) => {
              const Icon = fact.icon;
              return (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-white/70 dark:bg-[#0B1714] border border-slate-200/80 dark:border-[#18332B]"
                >
                  <div className="w-9 h-9 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center flex-shrink-0 text-teal-600 dark:text-teal-400">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <dt className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {fact.label}
                    </dt>
                    <dd className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                      {fact.value}
                    </dd>
                  </div>
                </div>
              );
            })}
          </dl>
        </div>

        {/* Right: Glowing Emerald-Teal Radar Spotlight Portrait */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end scroll-reveal">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
            {/* Ambient Emerald Glow */}
            <div
              className="absolute inset-0 rounded-full bg-teal-500/20 dark:bg-teal-400/15 blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            {/* Outer Radar Ring */}
            <div
              className="absolute inset-2 rounded-full border border-teal-500/20 dark:border-teal-400/20"
              aria-hidden="true"
            />
            {/* Inner Dashed Orbital Ring */}
            <div
              className="absolute inset-5 rounded-full border border-dashed border-teal-500/35 dark:border-teal-400/30"
              aria-hidden="true"
            />
            {/* Portrait Frame */}
            <div className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-full p-1.5 bg-gradient-to-br from-teal-400/80 via-emerald-500/40 to-teal-900/60 shadow-[0_0_50px_rgba(20,184,166,0.28)]">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#050C0A] relative">
                <picture>
                  <source srcSet="Image/fotomuka.webp" type="image/webp" />
                  <img
                    src="Image/fotomuka.jpg"
                    alt="Fatir Gibran"
                    loading="lazy"
                    className="w-full h-full object-cover object-top scale-105 contrast-105"
                  />
                </picture>
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#050C0A]/60 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Subtle Status Pill */}
            <div className="absolute -bottom-2 px-3.5 py-1.5 rounded-full bg-[#0B1714] border border-[#18332B] shadow-lg flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" aria-hidden="true" />
              <span className="text-[11px] font-mono text-slate-200 tracking-wide">
                {t.about.badgeStatus}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom: Stepped Diagonal Education Journey */}
      <div className="pt-14 border-t border-slate-200/70 dark:border-[#18332B]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-block text-xs font-mono font-semibold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400 mb-2">
              02 / {lang === 'en' ? 'TIMELINE' : 'PERJALANAN'}
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-space font-extrabold text-slate-900 dark:text-white tracking-tight">
              {lang === 'en' ? (
                <>
                  Education <span className="text-teal-600 dark:text-teal-400">Journey</span>
                </>
              ) : (
                <>
                  Perjalanan <span className="text-teal-600 dark:text-teal-400">Pendidikan</span>
                </>
              )}
            </h3>
          </div>
          <p className="text-xs sm:text-sm font-mono text-slate-500 dark:text-slate-400">
            2023 — {lang === 'en' ? 'Present' : 'Sekarang'} · Telkom University Purwokerto
          </p>
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start scroll-reveal-stagger">
          {CAREER_TIMELINE_DATA.map((item, idx) => (
            <div key={idx} className={`relative scroll-reveal ${stepOffsets[idx] || ''}`}>
              {/* Curved SVG Connector Arrow to Next Card (Desktop only) */}
              {idx < CAREER_TIMELINE_DATA.length - 1 && (
                <svg
                  className="hidden lg:block absolute -right-8 top-10 w-8 h-16 text-teal-400/70 pointer-events-none z-10 overflow-visible"
                  viewBox="0 0 40 64"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 2 10 C 20 10, 22 44, 38 48"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    className="animate-pcb-dash"
                  />
                  <path
                    d="M 32 43 L 38 48 L 32 53"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}

              <article className="group relative rounded-2xl p-6 bg-white/80 dark:bg-[#0B1714] border border-slate-200/80 dark:border-[#18332B] hover:border-teal-500/50 dark:hover:border-teal-400/50 transition-all duration-300 shadow-sm hover:shadow-[0_12px_36px_rgba(20,184,166,0.12)]">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20">
                    {item.year}
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {item.phase}
                  </span>
                </div>

                <h4 className="text-lg font-space font-bold text-slate-900 dark:text-white mb-2.5 group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors">
                  {item.title}
                </h4>

                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  {item.desc}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200/70 dark:border-[#18332B]">
                  {item.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-[#050C0A] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#18332B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(About);
