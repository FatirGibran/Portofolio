import React, { memo } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { SKILL_ITEMS } from '../data/skillsData';

function Keterampilan() {
  const { t } = usePortfolio();

  return (
    <section
      id="keterampilan"
      className="py-16 sm:py-24 px-4 sm:px-8 md:px-12 max-w-6xl mx-auto scroll-mt-16 border-t border-slate-200/70 dark:border-[#1D2330]"
    >
      <div className="mb-12">
        <span className="text-xs font-mono font-semibold uppercase tracking-widest text-cobalt dark:text-sky-400 block mb-1.5">
          Capability Matrix
        </span>
        <h2 className="text-3xl sm:text-4xl font-space font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t.skills.title}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">
          {t.skills.subtitle}
        </p>
      </div>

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
