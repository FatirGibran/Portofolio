import React, { useState, useMemo, useCallback, memo } from 'react';
import { ExternalLink, Search, Layers, Check, Maximize2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { ALL_PROJECTS } from '../data/projectsData';
import { getCategoryCounts } from '../data/categoryConstants';

const GithubIcon = memo((props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
));

const StatusBadge = memo(({ status }) => {
  if (!status) return null;
  const styles =
    status === 'Live'
      ? 'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500/30'
      : status === 'Local Build'
      ? 'text-blue-700 dark:text-sky-300 bg-blue-50 dark:bg-blue-950/50 border-blue-500/30'
      : 'text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-[#161D2E] border-slate-200 dark:border-[#1E293B]';

  return (
    <span className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold py-0.5 px-2 rounded-md border ${styles}`}>
      {status === 'Live' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
      {status}
    </span>
  );
});

const FeaturedProjectCard = memo(({ project, onOpenCaseStudy, btnTryDemo, btnVisit, lang }) => {
  const description = (lang === 'en' && project.descEn) ? project.descEn : project.desc;
  const highlights = (lang === 'en' && project.highlightsEn) ? project.highlightsEn : project.highlights;

  return (
    <article className="bg-white dark:bg-[#111624] border border-slate-200 dark:border-[#1E293B] hover:border-blue-500/60 dark:hover:border-blue-500/60 rounded-2xl overflow-hidden flex flex-col justify-between spring-transition-fast hover:-translate-y-1 active:scale-[0.99] shadow-sm hover:shadow-md group">
      <div>
        {/* Browser-Framed UI/UX Capture */}
        {project.image && (
          <div
            onClick={() => onOpenCaseStudy(project)}
            className="relative bg-slate-100 dark:bg-[#0B0F19] border-b border-slate-200 dark:border-[#1E293B] cursor-pointer overflow-hidden"
          >
            {/* Subtle Window Chrome */}
            <div className="flex items-center justify-between px-3.5 py-2 bg-slate-50 dark:bg-[#161D2E] border-b border-slate-200/80 dark:border-[#1E293B]">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600" />
                <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600" />
                <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600" />
              </div>
              <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 truncate max-w-[200px]">
                {project.liveLink ? project.liveLink.replace('https://', '') : `${project.id}.local`}
              </span>
              <Maximize2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors" />
            </div>

            <div className="aspect-[16/10] w-full overflow-hidden">
              <img
                src={project.image}
                alt={`${project.title} UI/UX`}
                decoding="async"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </div>
        )}

        <div className="p-6">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-sky-400">
              {project.role}
            </span>
            <StatusBadge status={project.status} />
          </div>

          <h3 className="text-xl sm:text-2xl font-space font-extrabold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
            {project.title}
          </h3>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            {description}
          </p>

          {/* Highlighted UI/UX & Core Features */}
          {highlights && highlights.length > 0 && (
            <ul className="space-y-1.5 mb-5 pt-3 border-t border-slate-100 dark:border-[#1E293B]">
              {highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                  <Check className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 5).map((tItem, tIdx) => (
              <span
                key={tIdx}
                className="text-xs font-mono text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-[#161D2E] border border-slate-200/80 dark:border-[#1E293B] py-0.5 px-2 rounded-md"
              >
                {tItem}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-6 py-4 bg-slate-50/70 dark:bg-[#0E131F] border-t border-slate-100 dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => onOpenCaseStudy(project)}
          className="inline-flex items-center gap-1.5 text-xs font-space font-bold text-white bg-blue-600 hover:bg-blue-700 dark:bg-cobalt dark:hover:bg-cobalt-hover py-2 px-4 rounded-xl shadow-sm transition-colors min-h-[38px]"
        >
          <Layers className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{btnTryDemo}</span>
        </button>

        <div className="flex items-center gap-2">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-500/30 py-2 px-3 rounded-xl transition-colors min-h-[38px]"
            >
              <span>{btnVisit}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
          {project.repoLink && (
            <a
              href={project.repoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white p-2 rounded-xl border border-slate-200 dark:border-[#1E293B] bg-white dark:bg-[#111624] transition-colors min-h-[38px] min-w-[38px]"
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

const ProjectCard = memo(({ project, onOpenCaseStudy, btnTryDemo, btnVisit, lang }) => {
  const description = (lang === 'en' && project.descEn) ? project.descEn : project.desc;

  return (
    <article className="bg-white dark:bg-[#111624] border border-slate-200/90 dark:border-[#1E293B] hover:border-blue-500/60 dark:hover:border-blue-500/60 rounded-2xl overflow-hidden flex flex-col justify-between h-full spring-transition-fast hover:-translate-y-1 active:scale-[0.99] shadow-sm hover:shadow-md group">
      <div>
        {project.image && (
          <div
            onClick={() => onOpenCaseStudy(project)}
            className="aspect-[16/10] w-full overflow-hidden border-b border-slate-200 dark:border-[#1E293B] bg-slate-100 dark:bg-[#0B0F19] cursor-pointer relative"
          >
            <img
              src={project.image}
              alt={`${project.title} preview`}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        )}

        <div className="p-5 sm:p-6">
          <div className="flex justify-between items-center gap-2 mb-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-sky-400">
              {project.role}
            </span>
            <StatusBadge status={project.status} />
          </div>

          <h3 className="text-lg font-space font-bold text-slate-900 dark:text-white mb-2 leading-snug group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
            {project.title}
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            {description}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 4).map((tItem, idx) => (
              <span
                key={idx}
                className="text-xs font-mono text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-[#161D2E] border border-slate-200/80 dark:border-[#1E293B] py-0.5 px-2 rounded-md"
              >
                {tItem}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-6 py-3.5 border-t border-slate-100 dark:border-[#1E293B] bg-slate-50/50 dark:bg-[#0E131F]/60 mt-auto">
        <button
          onClick={() => onOpenCaseStudy(project)}
          className="inline-flex items-center gap-1.5 text-xs font-bold font-space text-slate-700 dark:text-slate-200 bg-white dark:bg-[#161D2E] hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-[#1E293B] py-2 px-3 rounded-xl transition-colors min-h-[38px]"
        >
          <Layers className="w-3.5 h-3.5 flex-shrink-0 text-blue-600 dark:text-sky-400" />
          <span>{btnTryDemo}</span>
        </button>

        <div className="flex items-center gap-1.5">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-500/30 py-2 px-2.5 rounded-xl transition-colors min-h-[38px]"
            >
              <span>{btnVisit}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}

          {project.repoLink && (
            <a
              href={project.repoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white p-2 rounded-xl transition-colors min-h-[38px] min-w-[38px]"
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

  const handleOpenCaseStudy = useCallback((project) => {
    playSound('modal');
    setSelectedProjectForModal(project);
  }, [playSound, setSelectedProjectForModal]);

  const featuredProjects = useMemo(() => {
    return [
      ALL_PROJECTS.find(p => p.id === 'posturelens'),
      ALL_PROJECTS.find(p => p.id === 'vaultsentinel'),
      ALL_PROJECTS.find(p => p.id === 'vibedoc'),
      ALL_PROJECTS.find(p => p.id === 'salin-gaya-web'),
    ].filter(Boolean);
  }, []);

  return (
    <section id="proyek" className="py-20 sm:py-24 px-4 sm:px-8 md:px-12 max-w-6xl mx-auto scroll-mt-12">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-slate-200 dark:border-[#1E293B] pb-8">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400 block mb-1">
            {t.projects.badgeVerified}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-space font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.projects.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2 max-w-2xl leading-relaxed">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Search Input */}
        <div className="w-full md:w-80 relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.projects.searchPlaceholder}
            aria-label={t.projects.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#1E293B] focus:border-blue-600 dark:focus:border-sky-400 outline-none font-semibold text-xs md:text-sm text-slate-900 dark:text-white bg-white dark:bg-[#111624] shadow-sm transition-colors min-h-[44px]"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Featured UI/UX & Systems Showcase */}
      {!searchQuery && activeCategory === 'all' && (
        <div className="mb-16">
          <div className="flex items-center justify-between mb-5">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'Featured UI/UX & System Captures' : 'Sorotan UI/UX & Sistem Utama'}
            </span>
            <span className="text-xs font-mono text-blue-600 dark:text-sky-400 font-semibold">
              {lang === 'en' ? 'Click preview to inspect specs' : 'Klik pratinjau untuk detail'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {featuredProjects.map((project) => (
              <FeaturedProjectCard
                key={project.id}
                project={project}
                onOpenCaseStudy={handleOpenCaseStudy}
                btnTryDemo={t.projects.btnTryDemo}
                btnVisit={t.projects.btnVisit}
                lang={lang}
              />
            ))}
          </div>
        </div>
      )}

      {/* Directory Category Filter Pills (Horizontal Swipe on Mobile) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1 -mx-1 px-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                playSound('tab');
              }}
              className={`snap-start flex-shrink-0 flex items-center gap-2 py-2 px-3.5 sm:px-4 rounded-xl text-xs sm:text-sm font-space font-semibold spring-transition-fast active:scale-95 min-h-[40px] ${
                activeCategory === cat.id
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold shadow-sm'
                  : 'bg-white dark:bg-[#111624] border border-slate-200 dark:border-[#1E293B] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span>{cat.label}</span>
              <span className={`text-xs font-mono px-1.5 py-0.2 rounded-md ${
                activeCategory === cat.id ? 'bg-white/20 dark:bg-slate-900/20 text-white dark:text-slate-900' : 'bg-slate-100 dark:bg-[#161D2E] text-slate-500 dark:text-slate-400'
              }`}>
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
          {lang === 'en'
            ? `Showing ${filteredProjects.length} of ${ALL_PROJECTS.length} projects`
            : `Menampilkan ${filteredProjects.length} dari ${ALL_PROJECTS.length} proyek`}
        </span>
      </div>

      {/* Complete Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onOpenCaseStudy={handleOpenCaseStudy}
            btnTryDemo={t.projects.btnTryDemo}
            btnVisit={t.projects.btnVisit}
            lang={lang}
          />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="p-12 text-center bg-white dark:bg-[#111624] border border-dashed border-slate-300 dark:border-[#1E293B] rounded-2xl mt-6">
          <Search className="w-8 h-8 text-slate-400 mx-auto mb-2 opacity-50" />
          <h4 className="font-space font-bold text-slate-900 dark:text-white text-base mb-1">{t.projects.noMatchTitle}</h4>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">{t.projects.noMatchDesc}</p>
          <button
            onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
            className="mt-4 text-xs font-mono font-bold text-blue-600 dark:text-sky-400 hover:underline min-h-[44px] inline-flex items-center"
          >
            {t.projects.btnReset}
          </button>
        </div>
      )}
    </section>
  );
}

export default memo(Projects);
