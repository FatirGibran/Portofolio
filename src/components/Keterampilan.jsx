import React, { memo, useState } from 'react';
import { Code2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SKILL_ITEMS } from '../data/skillsData';

const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

const LEFT_TOOLS = [
  {
    name: 'Next.js',
    role: 'App Router & SSR',
    icon: `${DEVICON_BASE}/nextjs/nextjs-original.svg`,
    invertDark: true,
  },
  {
    name: 'React',
    role: 'UI Architecture',
    icon: `${DEVICON_BASE}/react/react-original.svg`,
  },
  {
    name: 'TypeScript',
    role: 'Type-Safe Systems',
    icon: `${DEVICON_BASE}/typescript/typescript-original.svg`,
  },
  {
    name: 'Tailwind CSS',
    role: 'Design Tokens',
    icon: `${DEVICON_BASE}/tailwindcss/tailwindcss-original.svg`,
  },
  {
    name: 'Python',
    role: 'AI & Automation',
    icon: `${DEVICON_BASE}/python/python-original.svg`,
  },
  {
    name: 'FastAPI',
    role: 'Async APIs',
    icon: `${DEVICON_BASE}/fastapi/fastapi-original.svg`,
  },
];

const RIGHT_TOOLS = [
  {
    name: 'Go',
    role: 'Backend Services',
    icon: `${DEVICON_BASE}/go/go-original.svg`,
  },
  {
    name: 'Docker',
    role: 'Containers',
    icon: `${DEVICON_BASE}/docker/docker-original.svg`,
  },
  {
    name: 'Supabase',
    role: 'Auth & Realtime',
    icon: `${DEVICON_BASE}/supabase/supabase-original.svg`,
  },
  {
    name: 'Firebase',
    role: 'Hosting & Edge',
    icon: `${DEVICON_BASE}/firebase/firebase-original.svg`,
  },
  {
    name: 'PostgreSQL',
    role: 'Relational Data',
    icon: `${DEVICON_BASE}/postgresql/postgresql-original.svg`,
  },
  {
    name: 'GitHub',
    role: 'CI/CD & Git',
    icon: `${DEVICON_BASE}/github/github-original.svg`,
    invertDark: true,
  },
];

function ToolLogo({ tool }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="w-7 h-7 rounded-md bg-teal-500/15 border border-teal-400/30 flex items-center justify-center text-[11px] font-mono font-bold text-teal-300">
        {tool.name.slice(0, 2).toUpperCase()}
      </span>
    );
  }

  return (
    <img
      src={tool.icon}
      alt={tool.name}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`w-7 h-7 object-contain flex-shrink-0 ${tool.invertDark ? 'dark:invert dark:brightness-200' : ''}`}
    />
  );
}

function ToolCard({ tool, align = 'left' }) {
  return (
    <div
      className={`scroll-reveal group flex items-center gap-3 px-4 py-3 rounded-xl bg-white/80 dark:bg-[#0B1714] border border-slate-200/80 dark:border-[#18332B] hover:border-teal-500/60 dark:hover:border-teal-400/60 transition-all duration-200 shadow-sm hover:shadow-[0_0_24px_rgba(20,184,166,0.14)] ${
        align === 'right' ? 'lg:flex-row-reverse lg:text-right' : ''
      }`}
    >
      <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-[#050C0A] border border-slate-200 dark:border-[#18332B] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
        <ToolLogo tool={tool} />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-space font-semibold text-slate-900 dark:text-white truncate">
          {tool.name}
        </p>
        <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
          {tool.role}
        </p>
      </div>
    </div>
  );
}

function Keterampilan() {
  const { t, lang } = usePortfolio();

  return (
    <section
      id="keterampilan"
      className="relative py-20 sm:py-28 px-4 sm:px-8 md:px-12 max-w-6xl mx-auto scroll-mt-16 border-t border-slate-200/70 dark:border-[#18332B]"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14 scroll-reveal">
        <div>
          <span className="inline-block text-xs font-mono font-semibold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400 mb-2">
            04 / {lang === 'en' ? 'CAPABILITIES' : 'KETERAMPILAN'}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-space font-extrabold text-slate-900 dark:text-white tracking-tight">
            Tools I <span className="text-teal-600 dark:text-teal-400">frequently use.</span>
          </h2>
        </div>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-md">
          {t.skills.subtitle}
        </p>
      </div>

      {/* Central Tech Stack PCB Circuit Hub */}
      <div className="relative mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center">
          {/* Left Branch Tool Cards */}
          <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-3 z-10 scroll-reveal-stagger">
            {LEFT_TOOLS.map((tool) => (
              <ToolCard key={tool.name} tool={tool} align="right" />
            ))}
          </div>

          {/* Center PCB Circuit + Chip Hub */}
          <div className="lg:col-span-4 relative flex items-center justify-center py-8 lg:py-0 min-h-[220px] lg:min-h-[380px]">
            {/* Desktop SVG PCB Circuit Traces */}
            <svg
              className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none text-teal-500/45 dark:text-teal-400/45"
              viewBox="0 0 360 380"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* Left 6 traces converging to center chip */}
              {[32, 95, 158, 222, 285, 348].map((y, i) => (
                <path
                  key={`l-${i}`}
                  d={`M 0 ${y} L 92 ${y} L 136 190 L 180 190`}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="animate-pcb-dash"
                />
              ))}
              {/* Right 6 traces diverging from center chip */}
              {[32, 95, 158, 222, 285, 348].map((y, i) => (
                <path
                  key={`r-${i}`}
                  d={`M 180 190 L 224 190 L 268 ${y} L 360 ${y}`}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="animate-pcb-dash"
                />
              ))}
            </svg>

            {/* Glowing Central Chip Node */}
            <div className="relative z-10 flex flex-col items-center justify-center">
              <div
                className="absolute -inset-6 rounded-3xl bg-teal-500/20 dark:bg-teal-400/15 blur-2xl pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative px-7 py-6 rounded-2xl bg-[#0B1714] border border-teal-400/50 shadow-[0_0_40px_rgba(20,184,166,0.28)] flex flex-col items-center gap-2.5 text-center">
                <div className="w-11 h-11 rounded-xl bg-teal-500/15 border border-teal-400/40 flex items-center justify-center text-teal-300">
                  <Code2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="text-xs font-mono font-bold tracking-[0.22em] text-teal-300 uppercase">
                  TECH STACK
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  Production &amp; Edge AI
                </span>
              </div>
            </div>
          </div>

          {/* Right Branch Tool Cards */}
          <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-3 z-10 scroll-reveal-stagger">
            {RIGHT_TOOLS.map((tool) => (
              <ToolCard key={tool.name} tool={tool} align="left" />
            ))}
          </div>
        </div>
      </div>

      {/* Structured Capability Matrix */}
      <div className="pt-12 border-t border-slate-200/70 dark:border-[#18332B]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 scroll-reveal-stagger">
          {SKILL_ITEMS.map((group) => (
            <div
              key={group.groupKey}
              className="scroll-reveal rounded-2xl p-6 bg-white/80 dark:bg-[#0B1714] border border-slate-200/80 dark:border-[#18332B]"
            >
              <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-teal-600 dark:text-teal-400 mb-4">
                {t.skills[group.groupKey] || group.groupKey}
              </h3>
              <ul className="divide-y divide-slate-200/70 dark:divide-[#18332B]">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                  >
                    <div>
                      <p className="text-sm font-space font-semibold text-slate-900 dark:text-white">
                        {skill.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {skill.context}
                      </p>
                    </div>
                    <span className="self-start sm:self-center text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20 flex-shrink-0">
                      {skill.badge}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(Keterampilan);
