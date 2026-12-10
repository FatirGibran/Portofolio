import React, { useState, memo } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { SKILL_ITEMS } from '../data/skillsData';

const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

const TOOL_TILES = [
  {
    id: 'nextjs',
    label: 'Next.js 15',
    short: 'N',
    logo: `${DEVICON_BASE}/nextjs/nextjs-original.svg`,
    invertLogo: true,
    sub: 'App Router & SSR',
    bg: 'bg-[#0F1219] border-slate-700',
    tilt: '-rotate-6',
    offset: 'mt-2',
    usedIn: 'PostureLens, VibeDoc, FocuSync, HMIF Eval',
  },
  {
    id: 'react',
    label: 'React 19',
    short: 'Re',
    logo: `${DEVICON_BASE}/react/react-original.svg`,
    sub: 'UI Systems',
    bg: 'bg-[#0F1A24] border-sky-500/40',
    tilt: 'rotate-3',
    offset: '-mt-2',
    usedIn: 'Telco-Health Connect, Portfolio, Perintis, Salin Gaya',
  },
  {
    id: 'ts',
    label: 'TypeScript',
    short: 'TS',
    logo: `${DEVICON_BASE}/typescript/typescript-original.svg`,
    sub: 'Strict Typing',
    bg: 'bg-[#0D1E38] border-blue-400/50',
    tilt: '-rotate-3',
    offset: 'mt-4',
    usedIn: 'Generatics 2026, Telco-Health, VibeDoc, FocuSync',
  },
  {
    id: 'python',
    label: 'Python & FastAPI',
    short: 'Py',
    logo: `${DEVICON_BASE}/python/python-original.svg`,
    sub: 'AI & Backend',
    bg: 'bg-[#111E1A] border-emerald-500/40',
    tilt: 'rotate-6',
    offset: 'mt-0',
    usedIn: 'LiteraX, sabarschool, WebAssetify, Automation Tele Prodi',
  },
  {
    id: 'go',
    label: 'Go (Golang)',
    short: 'Go',
    logo: `${DEVICON_BASE}/go/go-original.svg`,
    sub: 'Concurrency',
    bg: 'bg-[#0C1C24] border-cyan-500/40',
    tilt: '-rotate-2',
    offset: 'mt-3',
    usedIn: 'High-throughput microservices & CLI tooling',
  },
  {
    id: 'fastapi',
    label: 'FastAPI',
    short: 'FA',
    logo: `${DEVICON_BASE}/fastapi/fastapi-original.svg`,
    sub: 'Async APIs',
    bg: 'bg-[#0C211D] border-teal-500/40',
    tilt: 'rotate-3',
    offset: '-mt-1',
    usedIn: 'LiteraX, VaultSentinel API, Vision Pipelines',
  },
  {
    id: 'docker',
    label: 'Docker',
    short: 'Dk',
    logo: `${DEVICON_BASE}/docker/docker-original.svg`,
    sub: 'Containers',
    bg: 'bg-[#0E1826] border-blue-500/40',
    tilt: '-rotate-3',
    offset: 'mt-2',
    usedIn: 'VaultSentinel, LibraryPro deployment',
  },
  {
    id: 'postgres',
    label: 'PostgreSQL & pgvector',
    short: 'PG',
    logo: `${DEVICON_BASE}/postgresql/postgresql-original.svg`,
    sub: 'Vector & SQL',
    bg: 'bg-[#101C28] border-sky-500/40',
    tilt: 'rotate-2',
    offset: 'mt-1',
    usedIn: 'LiteraX pgvector, FocuSync, HMIF Executive Portal',
  },
  {
    id: 'firebase',
    label: 'Firebase',
    short: 'Fb',
    logo: `${DEVICON_BASE}/firebase/firebase-original.svg`,
    sub: 'Auth & Hosting',
    bg: 'bg-[#21170E] border-amber-500/40',
    tilt: '-rotate-6',
    offset: '-mt-2',
    usedIn: 'Generatics 2026, Salin Gaya RTDB, FitTrack, Portfolio',
  },
  {
    id: 'tailwind',
    label: 'Tailwind CSS',
    short: 'Tw',
    logo: `${DEVICON_BASE}/tailwindcss/tailwindcss-original.svg`,
    sub: 'Design Tokens',
    bg: 'bg-[#0B1922] border-cyan-400/40',
    tilt: 'rotate-6',
    offset: 'mt-3',
    usedIn: 'All web applications & design systems',
  },
  {
    id: 'supabase',
    label: 'Supabase',
    short: 'Sb',
    logo: `${DEVICON_BASE}/supabase/supabase-original.svg`,
    sub: 'Realtime DB',
    bg: 'bg-[#0E1F17] border-emerald-500/40',
    tilt: '-rotate-2',
    offset: 'mt-1',
    usedIn: 'FocuSync Realtime & presence sync',
  },
  {
    id: 'github',
    label: 'GitHub',
    short: 'GH',
    logo: `${DEVICON_BASE}/github/github-original.svg`,
    invertLogo: true,
    sub: 'CI/CD & Open Source',
    bg: 'bg-[#12161F] border-slate-600/50',
    tilt: 'rotate-3',
    offset: '-mt-1',
    usedIn: '29+ projects & repositories on github.com/FatirGibran',
  },
];

function TileIcon({ tool }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="font-space font-extrabold text-xl sm:text-2xl tracking-tight text-white">
        {tool.short}
      </span>
    );
  }

  return (
    <img
      src={tool.logo}
      alt={tool.label}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`w-8 h-8 sm:w-9 sm:h-9 object-contain transition-transform duration-300 group-hover:scale-110 ${
        tool.invertLogo ? 'invert brightness-200' : ''
      }`}
    />
  );
}

function Keterampilan() {
  const { t, lang, playSound } = usePortfolio();
  const [selectedTool, setSelectedTool] = useState(TOOL_TILES[0]);

  return (
    <section
      id="keterampilan"
      className="py-16 sm:py-24 px-4 sm:px-8 md:px-12 max-w-6xl mx-auto scroll-mt-16 border-t border-slate-200/70 dark:border-[#1D2330]"
    >
      {/* Dark Staggered Tool Showcase Block with Official CDN Logos */}
      <div className="scroll-reveal rounded-3xl bg-[#0B0D12] border border-slate-800 p-8 sm:p-12 md:p-14 mb-16 archive-shadow text-white overflow-hidden relative">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-mono font-semibold uppercase tracking-widest text-sky-400 block mb-2">
            {t.skills.badgeCore}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-space font-extrabold tracking-tight text-white mb-3">
            {lang === 'en' ? 'Tools & Stack I Use' : 'Perangkat & Tech Stack'}
          </h2>
          <p className="text-sm text-slate-400">
            {lang === 'en'
              ? 'Click any tool tile to inspect where it is used in production.'
              : 'Klik ikon tools di bawah untuk melihat penggunaannya di proyek nyata.'}
          </p>
        </div>

        {/* Staggered Tilted Tool Icon Cluster */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 max-w-4xl mx-auto py-4 scroll-reveal-stagger">
          {TOOL_TILES.map((tool, idx) => {
            const isSelected = selectedTool.id === tool.id;
            return (
              <div
                key={tool.id}
                style={{ animationDelay: `${idx * 0.22}s` }}
                className="animate-float-gentle scroll-reveal"
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTool(tool);
                    playSound('tab');
                  }}
                  className={`group w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border ${tool.bg} ${tool.tilt} ${tool.offset} flex items-center justify-center shadow-lg spring-transition-fast hover:rotate-0 hover:-translate-y-2.5 hover:scale-110 active:scale-95 ${
                    isSelected ? 'ring-2 ring-sky-400 scale-110 rotate-0 z-10 shadow-sky-500/20' : 'opacity-90 hover:opacity-100'
                  }`}
                  aria-label={tool.label}
                  title={tool.label}
                >
                  <TileIcon tool={tool} />
                </button>
              </div>
            );
          })}
        </div>

        {/* Selected Tool Readout Pill */}
        <div
          key={selectedTool.id}
          className="animate-plate-enter mt-10 max-w-xl mx-auto rounded-2xl bg-[#131722] border border-slate-800 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs transition-all duration-300"
        >
          <div className="flex items-center gap-2.5">
            <span className="font-space font-bold text-white text-sm">{selectedTool.label}</span>
            <span className="font-mono text-sky-400">• {selectedTool.sub}</span>
          </div>
          <span className="font-mono text-slate-400 truncate">
            {selectedTool.usedIn}
          </span>
        </div>
      </div>

      {/* Clean Capability Matrix */}
      <div className="scroll-reveal mb-8">
        <h3 className="text-2xl sm:text-3xl font-space font-bold text-slate-900 dark:text-white tracking-tight">
          {t.skills.title}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          {t.skills.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 scroll-reveal-stagger">
        {SKILL_ITEMS.map((group) => (
          <div
            key={group.groupKey}
            className="scroll-reveal bg-white dark:bg-[#11141B] rounded-2xl p-6 border border-slate-200/80 dark:border-[#1D2330] archive-shadow hover:archive-shadow-hover spring-transition-fast hover:-translate-y-0.5"
          >
            <h4 className="font-space font-bold text-base text-slate-900 dark:text-white mb-4 pb-2.5 border-b border-slate-100 dark:border-[#1D2330]">
              {t.skills[group.groupKey]}
            </h4>

            <div className="divide-y divide-slate-100 dark:divide-[#1D2330]">
              {group.skills.map((skill) => (
                <div key={skill.name} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-4">
                  <div>
                    <div className="font-space font-semibold text-sm text-slate-900 dark:text-white">
                      {skill.name}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {skill.context}
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-cobalt dark:text-sky-400 flex-shrink-0 pt-0.5">
                    {skill.badge}
                  </span>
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
