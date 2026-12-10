import React, { memo } from 'react';
import { Cpu, Shield, Terminal, Layers } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { CAREER_TIMELINE_DATA } from '../data/timelineData';

function About() {
  const { t, lang } = usePortfolio();

  const focusCards = [
    {
      title: t.about.pillarAI,
      desc: lang === 'en' ? 'MediaPipe WASM, pgvector & UI extraction' : 'MediaPipe WASM, pgvector & ekstraksi UI',
      icon: <Cpu className="w-6 h-6 text-slate-950" />,
      orbClass: 'from-sky-400 to-blue-600',
      tilt: '-rotate-3',
    },
    {
      title: t.about.pillarFull,
      desc: lang === 'en' ? 'Next.js 15, React 19, TypeScript & Firebase' : 'Next.js 15, React 19, TypeScript & Firebase',
      icon: <Terminal className="w-6 h-6 text-slate-950" />,
      orbClass: 'from-emerald-300 to-teal-500',
      tilt: 'rotate-2',
    },
    {
      title: t.about.pillarSec,
      desc: lang === 'en' ? 'Threat Modeling, AES-128 Fernet & JWT' : 'Threat Modeling, AES-128 Fernet & JWT',
      icon: <Shield className="w-6 h-6 text-slate-950" />,
      orbClass: 'from-violet-400 to-indigo-600',
      tilt: '-rotate-2',
    },
    {
      title: t.about.pillarSys,
      desc: lang === 'en' ? 'FastAPI, aiogram Bots, Go & Docker' : 'FastAPI, Bot Telegram, Go & Docker',
      icon: <Layers className="w-6 h-6 text-slate-950" />,
      orbClass: 'from-amber-300 to-orange-500',
      tilt: 'rotate-3',
    },
  ];

  const profileRows = [
    { label: t.about.statName, val: 'Fatir Gibran' },
    { label: lang === 'en' ? 'Current Role' : 'Peran Utama', val: 'Founder & PO at Visco' },
    { label: t.about.statRole, val: 'Software & Edge AI Engineer' },
    { label: t.about.statEdu, val: 'S1 Teknik Informatika' },
    { label: t.about.statLoc, val: 'Telkom University Purwokerto' },
    { label: t.about.statMethod, val: 'Clean Arch & 95.8% Test Coverage' },
    { label: t.about.statStatus, val: t.about.badgeStatus },
  ];

  const experiences = [
    {
      org: 'Visco',
      role: 'Founder & Product Owner (PO)',
      period: lang === 'en' ? 'Active' : 'Aktif',
      desc:
        lang === 'en'
          ? 'Leading product vision, system architecture decisions, backlog prioritization, and end-to-end engineering delivery from concept to launch.'
          : 'Memimpin visi produk, perancangan arsitektur sistem, prioritisasi backlog/roadmap, serta eksekusi pengembangan produk dari konsep hingga rilis.',
      highlight: true,
    },
    {
      org: 'HMIF Telkom University Purwokerto',
      role: lang === 'en' ? 'Chairman (Ketua Himpunan)' : 'Ketua Himpunan (Chairman)',
      period: '2025 – 2026',
      desc:
        lang === 'en'
          ? 'Led the Informatics Engineering student association and drove internal digitization through evaluation portals, document automation, and Generatics 2026.'
          : 'Memimpin organisasi mahasiswa Teknik Informatika dan mendorong digitalisasi internal melalui portal evaluasi, otomasi surat, serta platform Generatics 2026.',
    },
    {
      org: 'Prodi S1 Teknik Informatika (TUP)',
      role: lang === 'en' ? 'Lab Assistant & Automation Dev' : 'Asisten Praktikum & Tim Otomasi Prodi',
      period: '2024 – ' + (lang === 'en' ? 'Present' : 'Sekarang'),
      desc:
        lang === 'en'
          ? 'Mentored programming lab sessions and built editorial/research automation tools (Automation Tele Prodi, Scopus Publication Analyzer).'
          : 'Membimbing praktikum pemrograman serta membangun sistem otomasi editorial mingguan dan audit rekapitulasi publikasi Scopus program studi.',
    },
    {
      org: 'Independent & Competition Systems',
      role: 'Full-Stack, Edge AI & Security Engineer',
      period: '2023 – ' + (lang === 'en' ? 'Present' : 'Sekarang'),
      desc:
        lang === 'en'
          ? 'Engineered local-first computer vision tools (PostureLens, el_gestur_v2), encrypted backup systems (VaultSentinel), and threat modeling audits.'
          : 'Merancang sistem Computer Vision lokal (PostureLens, el_gestur_v2), sistem backup terenkripsi (VaultSentinel), serta audit keamanan siber dan threat modeling.',
    },
  ];

  return (
    <section
      id="tentang"
      className="py-16 sm:py-24 px-4 sm:px-8 md:px-12 max-w-6xl mx-auto scroll-mt-16 border-t border-slate-200/70 dark:border-[#1D2330]"
    >
      {/* Editorial Statement + 4 Staggered Focus Cards (Inspired by Reel Sec 3 & 4) */}
      <div className="scroll-reveal text-center max-w-3xl mx-auto mb-14">
        <span className="text-xs font-mono font-semibold uppercase tracking-widest text-cobalt dark:text-sky-400 block mb-2">
          {t.about.badgeIdentity}
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-space font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
          {lang === 'en' ? 'What I Build & Focus On' : 'Fokus Rekayasa & Solusi'}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          {t.about.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-20 scroll-reveal-stagger">
        {focusCards.map((card, idx) => (
          <div
            key={idx}
            className={`scroll-reveal bg-[#11141B] text-white rounded-3xl p-5 sm:p-6 border border-slate-800 archive-shadow hover:archive-shadow-hover spring-transition-fast ${card.tilt} hover:rotate-0 hover:-translate-y-2 flex flex-col justify-between min-h-[210px] sm:min-h-[240px] group`}
          >
            <div className="flex justify-center pt-3 pb-4">
              <div
                style={{ animationDelay: `${idx * 0.45}s` }}
                className={`animate-orb-pulse w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br ${card.orbClass} flex items-center justify-center shadow-lg group-hover:scale-110 spring-transition-fast`}
              >
                {card.icon}
              </div>
            </div>
            <div>
              <h3 className="font-space font-bold text-sm sm:text-base text-white mb-1">
                {card.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Editorial 2-Column Profile (Hairline List + Narrative) */}
      <div className="scroll-reveal grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start pt-10 border-t border-slate-200/70 dark:border-[#1D2330]">
        <div className="md:col-span-5">
          <dl className="divide-y divide-slate-200/80 dark:divide-[#1D2330] border-y border-slate-200/80 dark:border-[#1D2330]">
            {profileRows.map((row, idx) => (
              <div key={idx} className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 flex-shrink-0">
                  {row.label}
                </dt>
                <dd className="text-sm font-medium text-slate-900 dark:text-slate-100 text-right">
                  {row.val}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="md:col-span-7 space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
          <p dangerouslySetInnerHTML={{ __html: t.about.p1 }} />
          <p dangerouslySetInnerHTML={{ __html: t.about.p2 }} />
          <p dangerouslySetInnerHTML={{ __html: t.about.p3 }} />
        </div>
      </div>

      {/* Experience & Leadership Roles */}
      <div className="mt-16 pt-12 border-t border-slate-200/70 dark:border-[#1D2330]">
        <div className="mb-8 flex items-baseline justify-between flex-wrap gap-2 scroll-reveal">
          <h3 className="text-xl sm:text-2xl font-space font-bold text-slate-900 dark:text-white">
            {lang === 'en' ? 'Founder, Product & Engineering Experience' : 'Pengalaman Founder, Produk & Rekayasa'}
          </h3>
          <span className="text-xs font-mono text-cobalt dark:text-sky-400">
            {lang === 'en' ? 'Roles & Leadership' : 'Peran & Kepemimpinan'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 scroll-reveal-stagger">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className={`scroll-reveal rounded-2xl p-6 border transition-all spring-transition-fast hover:-translate-y-1 shadow-sm ${
                exp.highlight
                  ? 'bg-gradient-to-br from-blue-50/90 to-white dark:from-blue-950/30 dark:to-[#11141B] border-blue-300/80 dark:border-blue-500/40 hover:border-cobalt'
                  : 'bg-white dark:bg-[#11141B] border-slate-200/80 dark:border-[#1D2330] hover:border-cobalt/50'
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <span className="text-xs font-mono font-semibold text-cobalt dark:text-sky-400 block">
                    {exp.org}
                  </span>
                  <h4 className="font-space font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                    {exp.role}
                  </h4>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-[#161B26] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#1D2330] flex-shrink-0">
                  {exp.period}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-2">
                {exp.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Clean Typographic Timeline */}
      <div className="mt-16 pt-12 border-t border-slate-200/70 dark:border-[#1D2330]">
        <div className="mb-8 flex items-baseline justify-between flex-wrap gap-2">
          <h3 className="text-xl sm:text-2xl font-space font-bold text-slate-900 dark:text-white">
            {lang === 'en' ? 'Engineering Timeline (2023 – 2026)' : 'Linimasa Rekayasa (2023 – 2026)'}
          </h3>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            {lang === 'en' ? 'Academic & Independent Milestones' : 'Tonggak Akademik & Riset'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 scroll-reveal-stagger">
          {CAREER_TIMELINE_DATA.map((item, idx) => (
            <div
              key={idx}
              className="scroll-reveal pt-5 border-t-2 border-slate-200 dark:border-[#1D2330] hover:border-cobalt dark:hover:border-sky-400 spring-transition-fast hover:-translate-y-1"
            >
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-mono font-bold text-cobalt dark:text-sky-400">
                  {item.year}
                </span>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {item.phase}
                </span>
              </div>
              <h4 className="font-space font-bold text-base text-slate-900 dark:text-white mb-2">
                {item.title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3">
                {item.desc}
              </p>
              <div className="text-xs font-mono text-slate-500 dark:text-slate-500">
                {item.tags.slice(0, 4).join('  •  ')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(About);
