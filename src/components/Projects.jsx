import React, { useState, useMemo, useCallback, memo } from 'react';
import { ExternalLink, Search, ArrowUpRight, Check, Layers } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { ALL_PROJECTS } from '../data/projectsData';
import { getCategoryCounts } from '../data/categoryConstants';

const GithubIcon = memo((props) => (
  <svg viewBox="0 0 24 24" width="15" height="15" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
));

const StatusPill = memo(({ status }) => {
  if (!status) return null;
  const isLive = status === 'Live';
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-medium py-0.5 px-2 rounded-full border ${
        isLive
          ? 'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500/30'
          : 'text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-[#0B1714] border-slate-200 dark:border-[#18332B]'
      }`}
    >
      {isLive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
      {status}
    </span>
  );
});

const VisualArchivePlate = memo(({ project, onOpenCaseStudy, btnInspect, btnVisit, lang, eager }) => {
  const description = (lang === 'en' && project.descEn) ? project.descEn : project.desc;
  const highlights = (lang === 'en' && project.highlightsEn) ? project.highlightsEn : project.highlights;

  return (
    <article className="scroll-reveal bg-white dark:bg-[#0B1714] border border-slate-200/80 dark:border-[#18332B] hover:border-teal-500/40 dark:hover:border-teal-400/40 rounded-2xl overflow-hidden flex flex-col justify-between archive-shadow hover:archive-shadow-hover spring-transition-fast hover:-translate-y-1 active:scale-[0.99] group">
      <div>
        {/* Crisp UI/UX Capture Plate */}
        <div
          onClick={() => onOpenCaseStudy(project)}
          className="relative bg-slate-100 dark:bg-[#050C0A] border-b border-slate-200/80 dark:border-[#18332B] cursor-pointer overflow-hidden"
        >
          <div className="aspect-[16/10] w-full overflow-hidden">
            <img
              src={project.image}
              alt={`${project.title} UI/UX`}
              loading={eager ? 'eager' : 'lazy'}
              decoding="async"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
          <div className="absolute top-3 right-3">
            <StatusPill status={project.status} />
          </div>
        </div>

        {/* Editorial Content */}
        <div className="p-6">
          <div className="flex items-baseline justify-between gap-3 mb-2">
            <h3
              onClick={() => onOpenCaseStudy(project)}
              className="text-xl font-space font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors cursor-pointer"
            >
              {project.title}
            </h3>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 flex-shrink-0">
              {project.role}
            </span>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            {description}
          </p>

          {highlights && highlights.length > 0 && (
            <ul className="space-y-1.5 mb-4 pt-3 border-t border-slate-100 dark:border-[#18332B]">
              {highlights.slice(0, 2).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Clean dot-separated tech line */}
          <div className="text-xs font-mono text-slate-500 dark:text-slate-400 pt-1">
            {project.tech.slice(0, 4).join('  •  ')}
          </div>
        </div>
      </div>

      {/* Minimal Action Bar */}
      <div className="px-6 py-3.5 border-t border-slate-100 dark:border-[#18332B] flex items-center justify-between gap-2">
        <button
          onClick={() => onOpenCaseStudy(project)}
          className="inline-flex items-center gap-1.5 text-xs font-space font-semibold text-slate-900 dark:text-white hover:text-teal-600 dark:hover:text-teal-400 transition-colors min-h-[36px]"
        >
          <Layers className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
          <span>{btnInspect}</span>
        </button>

        <div className="flex items-center gap-2">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-300 hover:underline py-1.5 px-2 min-h-[36px]"
            >
              <span>{btnVisit}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
          {project.repoLink && (
            <a
              href={project.repoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white p-1.5 rounded-lg transition-colors min-h-[36px] min-w-[36px]"
              title="GitHub Repository"
              aria-label="GitHub Repository"
            >
              <GithubIcon />
            </a>
          )}
        </div>
      </div>
    </article>
  );
});

const IndexRow = memo(({ project, indexNum, onOpenCaseStudy, lang }) => {
  const description = (lang === 'en' && project.descEn) ? project.descEn : project.desc;

  return (
    <div
      onClick={() => onOpenCaseStudy(project)}
      className="group py-5 px-3 sm:px-4 -mx-3 sm:-mx-4 rounded-xl hover:bg-white dark:hover:bg-[#0B1714] border border-transparent hover:border-slate-200/80 dark:hover:border-[#18332B] transition-all cursor-pointer grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center"
    >
      <div className="md:col-span-4 flex items-center gap-3.5">
        <span className="text-xs font-mono text-slate-400 dark:text-slate-500 w-6 flex-shrink-0">
          {String(indexNum).padStart(2, '0')}
        </span>
        <div>
          <h4 className="font-space font-bold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
            {project.title}
          </h4>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            {project.role}
          </span>
        </div>
      </div>

      <p className="md:col-span-5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
        {description}
      </p>

      <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3">
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate max-w-[160px]">
          {project.tech.slice(0, 2).join(' • ')}
        </span>

        {project.repoLink && (
          <a
            href={project.repoLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center justify-center p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
            aria-label="GitHub Repository"
          >
            <GithubIcon />
          </a>
        )}
        <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-cobalt dark:group-hover:text-sky-400 transition-colors flex-shrink-0" />
      </div>
    </div>
  );
});

function Projects() {
  const { t, setSelectedProjectForModal, playSound, lang } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => {
    const counts = getCategoryCounts(ALL_PROJECTS);
    return [
      { id: 'all', label: t.projects.categories.all, count: counts.all },
      { id: 'ai', label: t.projects.categories.ai, count: counts.ai },
      { id: 'fullstack', label: t.projects.categories.fullstack, count: counts.fullstack },
      { id: 'cybersec', label: t.projects.categories.cybersec, count: counts.cybersec },
      { id: 'org', label: t.projects.categories.org, count: counts.org },
    ];
  }, [t]);

  const filteredProjects = useMemo(() => {
    return ALL_PROJECTS.filter((project) => {
      const matchesCategory = activeCategory === 'all' || project.category === activeCategory;
      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      const titleMatch = project.title.toLowerCase().includes(q);
      const desc = (lang === 'en' && project.descEn) ? project.descEn : project.desc;
      const descMatch = desc.toLowerCase().includes(q);
      const roleMatch = project.role.toLowerCase().includes(q);
      const techMatch = project.tech.some(tItem => tItem.toLowerCase().includes(q));

      return titleMatch || descMatch || roleMatch || techMatch;
    });
  }, [activeCategory, searchQuery, lang]);

  const visualProjects = useMemo(
    () => filteredProjects.filter((p) => Boolean(p.image)),
    [filteredProjects]
  );

  const indexProjects = useMemo(
    () => filteredProjects.filter((p) => !p.image),
    [filteredProjects]
  );

  const spotlightProjects = useMemo(
    () =>
      ['posturelens', 'vaultsentinel', 'vibedoc', 'salin-gaya-web']
        .map((id) => ALL_PROJECTS.find((p) => p.id === id))
        .filter(Boolean),
    []
  );

  const handleOpenCaseStudy = useCallback((project) => {
    playSound('modal');
    setSelectedProjectForModal(project);
  }, [playSound, setSelectedProjectForModal]);

  return (
    <section id="proyek" className="py-20 sm:py-28 px-4 sm:px-8 md:px-12 max-w-6xl mx-auto scroll-mt-16 border-t border-slate-200/70 dark:border-[#18332B]">
      {/* Visual Archive Folder & Orbiting UI Captures */}
      {!searchQuery && activeCategory === 'all' && spotlightProjects.length >= 4 && (
        <div className="relative py-12 sm:py-16 mb-16 rounded-3xl bg-white dark:bg-[#0B1714] border border-slate-200/80 dark:border-[#18332B] overflow-hidden archive-shadow">
          {/* Oversized Visual Archive Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <span className="font-space font-extrabold tracking-tighter text-[12vw] sm:text-[96px] lg:text-[128px] leading-none text-slate-900/[0.04] dark:text-teal-400/[0.04] whitespace-nowrap">
              Visual Archive
            </span>
          </div>

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-8 grid grid-cols-2 md:grid-cols-5 gap-4 items-center">
            {/* Left Floating Captures */}
            <div className="col-span-2 md:col-span-2 grid grid-cols-2 gap-3 sm:gap-4">
              {spotlightProjects.slice(0, 2).map((proj, i) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => handleOpenCaseStudy(proj)}
                  className={`text-left bg-canvas-light dark:bg-[#050C0A] p-1.5 rounded-2xl border border-slate-200 dark:border-[#18332B] archive-shadow hover:archive-shadow-hover spring-transition-fast ${
                    i === 0 ? '-rotate-3' : 'rotate-3 mt-4'
                  } hover:rotate-0 hover:-translate-y-1.5 active:scale-95 group`}
                >
                  <div className="aspect-[16/10] rounded-xl overflow-hidden">
                    <img src={proj.image} alt={proj.title} decoding="async" className="w-full h-full object-cover object-top" />
                  </div>
                  <span className="block px-1.5 pt-1.5 pb-0.5 text-[11px] font-space font-bold text-slate-900 dark:text-white truncate group-hover:text-teal-600 dark:group-hover:text-teal-400">
                    {proj.title}
                  </span>
                </button>
              ))}
            </div>

            {/* Center Emerald-Teal Archive Folder */}
            <div className="col-span-2 md:col-span-1 flex flex-col items-center justify-center py-4">
              <div className="relative w-24 h-20 rounded-2xl bg-gradient-to-b from-teal-400 to-emerald-600 shadow-[0_12px_30px_rgba(20,184,166,0.28)] flex flex-col items-center justify-center text-[#050C0A] spring-transition-fast hover:scale-105">
                <div className="absolute -top-2 left-2.5 w-9 h-3 rounded-t-lg bg-teal-400" />
                <span className="font-space font-extrabold text-xl leading-none">{ALL_PROJECTS.length}</span>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#050C0A]/80 mt-0.5">Works</span>
              </div>
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-3 text-center">
                {lang === 'en' ? '12 UI/UX Captures' : '12 Tangkapan UI/UX'}
              </span>
            </div>

            {/* Right Floating Captures */}
            <div className="col-span-2 md:col-span-2 grid grid-cols-2 gap-3 sm:gap-4">
              {spotlightProjects.slice(2, 4).map((proj, i) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => handleOpenCaseStudy(proj)}
                  className={`text-left bg-canvas-light dark:bg-[#050C0A] p-1.5 rounded-2xl border border-slate-200 dark:border-[#18332B] archive-shadow hover:archive-shadow-hover spring-transition-fast ${
                    i === 0 ? 'rotate-2 -mt-2' : '-rotate-2 mt-3'
                  } hover:rotate-0 hover:-translate-y-1.5 active:scale-95 group`}
                >
                  <div className="aspect-[16/10] rounded-xl overflow-hidden">
                    <img src={proj.image} alt={proj.title} decoding="async" className="w-full h-full object-cover object-top" />
                  </div>
                  <span className="block px-1.5 pt-1.5 pb-0.5 text-[11px] font-space font-bold text-slate-900 dark:text-white truncate group-hover:text-teal-600 dark:group-hover:text-teal-400">
                    {proj.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Archive Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <span className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400 block mb-2">
            03 / WORK
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-space font-extrabold text-slate-900 dark:text-white tracking-tight">
            {lang === 'en' ? (
              <>
                Selected <span className="text-teal-600 dark:text-teal-400">Projects</span>
              </>
            ) : (
              <>
                Project Pilihan <span className="text-teal-600 dark:text-teal-400">Karya Saya</span>
              </>
            )}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2 max-w-2xl leading-relaxed">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Search */}
        <div className="w-full md:w-72 relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.projects.searchPlaceholder}
            aria-label={t.projects.searchPlaceholder}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#18332B] focus:border-teal-500 dark:focus:border-teal-400 outline-none font-medium text-xs sm:text-sm text-slate-900 dark:text-white bg-white dark:bg-[#0B1714] transition-colors min-h-[42px]"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Category Filter Strip (Horizontal Swipe on Mobile) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-10">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1 -mx-1 px-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                playSound('tab');
              }}
              className={`snap-start flex-shrink-0 flex items-center gap-2 py-1.5 px-3.5 rounded-lg text-xs sm:text-sm font-space font-medium spring-transition-fast active:scale-95 min-h-[38px] ${
                activeCategory === cat.id
                  ? 'bg-teal-600 dark:bg-teal-400 text-white dark:text-[#050C0A] font-semibold'
                  : 'bg-transparent border border-slate-200 dark:border-[#18332B] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span>{cat.label}</span>
              <span className="text-[11px] font-mono opacity-70">{cat.count}</span>
            </button>
          ))}
        </div>

        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
          {filteredProjects.length} / {ALL_PROJECTS.length}
        </span>
      </div>

      {/* Tier 1: Visual UI/UX Archive Plates */}
      {visualProjects.length > 0 && (
        <div
          key={`visual-${activeCategory}`}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 scroll-reveal-stagger animate-plate-enter"
        >
          {visualProjects.map((project, idx) => (
            <VisualArchivePlate
              key={project.id}
              project={project}
              onOpenCaseStudy={handleOpenCaseStudy}
              btnInspect={t.projects.btnTryDemo}
              btnVisit={t.projects.btnVisit}
              lang={lang}
              eager={idx < 4}
            />
          ))}
        </div>
      )}

      {/* Tier 2: Systems & CLI Archive Index (Honest rows for projects without web UI captures) */}
      {indexProjects.length > 0 && (
        <div
          key={`index-${activeCategory}`}
          className="pt-8 border-t border-slate-200/80 dark:border-[#18332B] animate-plate-enter"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'Systems, CLI & Academic Index' : 'Indeks Sistem, CLI & Akademik'}
            </h3>
            <span className="text-xs font-mono text-slate-400">
              {indexProjects.length} {lang === 'en' ? 'repositories' : 'repositori'}
            </span>
          </div>

          <div className="divide-y divide-slate-200/70 dark:divide-[#18332B]">
            {indexProjects.map((project, idx) => (
              <IndexRow
                key={project.id}
                project={project}
                indexNum={idx + 1}
                onOpenCaseStudy={handleOpenCaseStudy}
                lang={lang}
              />
            ))}
          </div>
        </div>
      )}

      {filteredProjects.length === 0 && (
        <div className="p-12 text-center bg-white dark:bg-[#0B1714] border border-dashed border-slate-300 dark:border-[#18332B] rounded-2xl mt-6">
          <Search className="w-8 h-8 text-slate-400 mx-auto mb-2 opacity-50" />
          <h4 className="font-space font-bold text-slate-900 dark:text-white text-base mb-1">{t.projects.noMatchTitle}</h4>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">{t.projects.noMatchDesc}</p>
          <button
            onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
            className="mt-4 text-xs font-mono font-bold text-teal-600 dark:text-teal-400 hover:underline min-h-[44px] inline-flex items-center"
          >
            {t.projects.btnReset}
          </button>
        </div>
      )}
    </section>
  );
}

export default memo(Projects);
