import React, { memo } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { CAREER_TIMELINE_DATA } from '../data/timelineData';

function About() {
  const { t, lang } = usePortfolio();

  const profileRows = [
    { label: t.about.statName, val: 'Fatir Gibran' },
    { label: t.about.statRole, val: 'Software & Edge AI Engineer' },
    { label: t.about.statEdu, val: 'S1 Teknik Informatika' },
    { label: t.about.statLoc, val: 'Telkom University Purwokerto' },
    { label: t.about.statMethod, val: 'Clean Arch & 95.8% Test Coverage' },
    { label: t.about.statStatus, val: t.about.badgeStatus },
  ];

  return (
    <section
      id="tentang"
      className="py-16 sm:py-24 px-4 sm:px-8 md:px-12 max-w-6xl mx-auto scroll-mt-16 border-t border-slate-200/70 dark:border-[#1D2330]"
    >
      <div className="mb-12">
        <span className="text-xs font-mono font-semibold uppercase tracking-widest text-cobalt dark:text-sky-400 block mb-1.5">
          {t.about.badgeIdentity}
        </span>
        <h2 className="text-3xl sm:text-4xl font-space font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t.about.title}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">
          {t.about.subtitle}
        </p>
      </div>

      {/* Editorial 2-Column Profile (Hairline List + Narrative) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CAREER_TIMELINE_DATA.map((item, idx) => (
            <div
              key={idx}
              className="pt-5 border-t-2 border-slate-200 dark:border-[#1D2330] hover:border-cobalt dark:hover:border-sky-400 transition-colors"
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
