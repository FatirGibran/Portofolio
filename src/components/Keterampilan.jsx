import React, { useState, memo } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { SKILL_ITEMS } from '../data/skillsData';

const TOOL_TILES = [
  {
    id: 'nextjs',
    label: 'Next.js 15',
    short: 'N',
    sub: 'App Router & SSR',
    bg: 'bg-[#0F1219] border-slate-700 text-white',
    tilt: '-rotate-6',
    offset: 'mt-2',
    usedIn: 'PostureLens, VibeDoc, FocuSync, HMIF Eval',
  },
  {
    id: 'react',
    label: 'React 19',
    short: 'Re',
    sub: 'UI Systems',
    bg: 'bg-[#0F1A24] border-sky-500/40 text-sky-400',
    tilt: 'rotate-3',
    offset: '-mt-2',
    usedIn: 'Portfolio, Perintis, Salin Gaya, Gumam',
  },
  {
    id: 'ts',
    label: 'TypeScript',
    short: 'TS',
    sub: 'Strict Typing',
    bg: 'bg-[#1D4ED8] border-blue-400/50 text-white',
    tilt: '-rotate-3',
    offset: 'mt-4',
    usedIn: 'VibeDoc, FocuSync, PostureLens, Gumam',
  },
  {
    id: 'python',
    label: 'Python & FastAPI',
    short: 'Py',
    sub: 'AI & Backend',
    bg: 'bg-[#111E1A] border-emerald-500/40 text-emerald-400',
    tilt: 'rotate-6',
    offset: 'mt-0',
    usedIn: 'VaultSentinel, el_gestur_v2, Perintis, FitTrack',
  },
  {
    id: 'go',
    label: 'Go (Golang)',
    short: 'Go',
    sub: 'Concurrency',
    bg: 'bg-[#0C1C24] border-cyan-500/40 text-cyan-300',
    tilt: '-rotate-2',
    offset: 'mt-3',
    usedIn: 'High-throughput microservices & CLI tooling',
  },
  {
    id: 'mediapipe',
    label: 'MediaPipe & YOLO',
    short: 'CV',
    sub: 'Edge Vision',
    bg: 'bg-[#1E1428] border-purple-500/40 text-purple-300',
    tilt: 'rotate-3',
    offset: '-mt-1',
    usedIn: 'PostureLens WASM, el_gestur_v2, Foto Kita Blur',
  },
  {
    id: 'docker',
    label: 'Docker',
    short: 'Dk',
    sub: 'Containers',
    bg: 'bg-[#0E1826] border-blue-500/40 text-blue-300',
    tilt: '-rotate-3',
    offset: 'mt-2',
    usedIn: 'VaultSentinel, LibraryPro deployment',
  },
  {
    id: 'supabase',
    label: 'Supabase & SQL',
    short: 'PG',
    sub: 'Realtime DB',
    bg: 'bg-[#101C16] border-emerald-500/40 text-emerald-300',
    tilt: 'rotate-2',
    offset: 'mt-1',
    usedIn: 'FocuSync Realtime, HMIF Executive Portal',
  },
  {
    id: 'firebase',
    label: 'Firebase',
    short: 'Fb',
    sub: 'Auth & Hosting',
    bg: 'bg-[#21170E] border-amber-500/40 text-amber-300',
    tilt: '-rotate-6',
    offset: '-mt-2',
    usedIn: 'Salin Gaya RTDB, Gumam, FitTrack, Portfolio',
  },
  {
    id: 'tailwind',
    label: 'Tailwind CSS',
    short: 'Tw',
    sub: 'Design Tokens',
    bg: 'bg-[#0D1A22] border-sky-400/40 text-sky-300',
    tilt: 'rotate-3',
    offset: 'mt-3',
    usedIn: 'Design system across all web apps',
  },
];

function Keterampilan() {
  const { t, lang } = usePortfolio();
  const [activeTool, setActiveTool] = useState(TOOL_TILES[0]);

  return (
    <section
      id="keterampilan"
      className="py-16 sm:py-24 px-4 sm:px-8 md:px-12 max-w-6xl mx-auto scroll-mt-16 border-t border-slate-200/70 dark:border-[#1D2330]"
    >
      {/* Dark Tilted Tool Icons Showcase (Inspired by Reel Sec 6) */}
      <div className="relative rounded-3xl bg-[#0B0E14] text-white p-6 sm:p-10 md:p-12 mb-16 overflow-hidden border border-slate-800 archive-shadow">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />

        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-sky-400 block mb-1.5">
              Tools &amp; Runtime Stack
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-space font-extrabold text-white tracking-tight">
              {t.skills.title}
            </h2>
          </div>

          <div className="text-xs font-mono text-slate-300 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 max-w-sm">
            <span className="text-sky-400 font-bold">{activeTool.label}</span>
            <span className="text-slate-400"> — {activeTool.usedIn}</span>
          </div>
        </div>

        {/* Staggered Tilted Tool Tiles */}
        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-5 gap-4 sm:gap-5 py-2">
          {TOOL_TILES.map((tool) => {
            const isSelected = activeTool.id === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                onMouseEnter={() => setActiveTool(tool)}
                onFocus={() => setActiveTool(tool)}
                onClick={() => setActiveTool(tool)}
                className={`text-left rounded-2xl border p-4 sm:p-5 spring-transition-fast ${tool.bg} ${tool.tilt} ${tool.offset} hover:rotate-0 hover:-translate-y-2 hover:scale-[1.04] active:scale-95 flex flex-col justify-between min-h-[116px] ${
                  isSelected ? 'ring-2 ring-sky-400/70' : ''
                }`}
              >
                <span className="font-space font-extrabold text-2xl sm:text-3xl tracking-tight leading-none">
                  {tool.short}
                </span>
                <div className="mt-4">
                  <div className="font-space font-bold text-xs sm:text-sm text-white leading-tight">
                    {tool.label}
                  </div>
                  <div className="text-[11px] font-mono text-white/60 mt-0.5">
                    {tool.sub}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <p className="relative z-10 text-xs font-mono text-slate-400 mt-8 text-center sm:text-left">
          {lang === 'en'
            ? 'Hover or tap any tool tile to inspect where it is applied.'
            : 'Arahkan kursor atau ketuk ikon tool untuk melihat penerapannya di proyek.'}
        </p>
      </div>

      {/* Structured Capability Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
        {SKILL_ITEMS.map((group, gIdx) => (
          <div key={gIdx}>
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-white pb-3 mb-4 border-b border-slate-200 dark:border-[#1D2330]">
              {t.skills[group.groupKey]}
            </h3>

            <div className="divide-y divide-slate-100 dark:divide-[#1D2330]">
              {group.skills.map((skill, sIdx) => (
                <div key={sIdx} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex justify-between items-baseline gap-3 mb-1">
                    <span className="text-sm font-bold font-space text-slate-900 dark:text-white">
                      {skill.name}
                    </span>
                    <span className="text-xs font-mono text-cobalt dark:text-sky-400 flex-shrink-0">
                      {skill.badge}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {skill.context}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default memo(Keterampilan);
