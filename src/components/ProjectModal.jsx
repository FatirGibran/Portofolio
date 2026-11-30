import React, { useEffect, memo } from 'react';
import {
  X, ExternalLink, ShieldCheck, GitBranch,
  Layers, CheckCircle2, ArrowRight, Check
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { CASE_STUDIES } from '../data/projectCaseStudies';

function ProjectModal() {
  const {
    selectedProjectForModal,
    setSelectedProjectForModal,
    playSound,
    lang,
  } = usePortfolio();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && selectedProjectForModal) {
        setSelectedProjectForModal(null);
        playSound('click');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProjectForModal, setSelectedProjectForModal, playSound]);

  if (!selectedProjectForModal) return null;

  const project = selectedProjectForModal;
  const rawCaseStudy = CASE_STUDIES[project.id];

  const pipeline = (lang === 'en' && rawCaseStudy?.pipelineEn)
    ? rawCaseStudy.pipelineEn
    : (rawCaseStudy?.pipeline || [
      { step: 'Input Ingestion', desc: 'Input stream and parameter parsing' },
      { step: 'Core Processing', desc: 'Business logic execution' },
      { step: 'State & Storage', desc: 'Data persistence and state sync' },
      { step: 'Output Delivery', desc: 'Result presentation in UI' }
    ]);

  const challenges = (lang === 'en' && rawCaseStudy?.challengesEn)
    ? rawCaseStudy.challengesEn
    : (rawCaseStudy?.challenges || 'Optimasi performa dan integritas data pada pemrosesan sistem.');

  const solution = (lang === 'en' && rawCaseStudy?.solutionEn)
    ? rawCaseStudy.solutionEn
    : (rawCaseStudy?.solution || 'Penerapan arsitektur komputasi terstruktur dan isolasi modul.');

  const metrics = rawCaseStudy?.metrics || [
    { label: 'Quality', val: 'Verified' },
    { label: 'Latency', val: '<50ms' },
    { label: 'Reliability', val: '100%' },
  ];

  const highlights = (lang === 'en' && project.highlightsEn) ? project.highlightsEn : project.highlights;

  const labels = lang === 'en' ? {
    highlightsTitle: 'Highlighted UI/UX & Features',
    pipelineTitle: 'Architecture & Data Flow',
    step: 'STEP',
    challengesTitle: 'Engineering Challenge',
    solutionTitle: 'Solution & Outcome',
    techTitle: 'Technologies Used',
    viewGithub: 'View Code on GitHub',
    visitLive: 'Visit Live Site',
  } : {
    highlightsTitle: 'Sorotan Fitur & UI/UX',
    pipelineTitle: 'Arsitektur & Alur Data',
    step: 'TAHAP',
    challengesTitle: 'Tantangan Rekayasa',
    solutionTitle: 'Solusi & Hasil',
    techTitle: 'Teknologi yang Digunakan',
    viewGithub: 'Lihat Kode di GitHub',
    visitLive: 'Buka Situs Live',
  };

  const description = (lang === 'en' && project.descEn) ? project.descEn : project.desc;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div
        className="fixed inset-0"
        onClick={() => {
          setSelectedProjectForModal(null);
          playSound('click');
        }}
      />

      <div className="relative w-full max-w-3xl bg-white dark:bg-[#090D16] border border-slate-200 dark:border-[#1E293B] rounded-2xl shadow-2xl overflow-hidden flex flex-col my-auto z-10 max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-[#1E293B] bg-slate-50/70 dark:bg-[#111624]/60">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold font-mono uppercase tracking-wider text-blue-600 dark:text-sky-400 bg-blue-50 dark:bg-blue-950/60 py-1 px-3 rounded-lg border border-blue-200 dark:border-blue-800">
              {project.role}
            </span>
            {project.status && (
              <span className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-[#161D2E] py-1 px-2.5 rounded-lg border border-slate-200 dark:border-[#1E293B]">
                {project.status}
              </span>
            )}
          </div>

          <button
            onClick={() => {
              setSelectedProjectForModal(null);
              playSound('click');
            }}
            aria-label="Close modal"
            className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-[#161D2E] text-slate-500 dark:text-slate-400 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* UI/UX Capture Frame */}
          {project.image && (
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-[#1E293B] bg-slate-100 dark:bg-[#0B0F19]">
              <div className="flex items-center justify-between px-3.5 py-2 bg-slate-50 dark:bg-[#161D2E] border-b border-slate-200 dark:border-[#1E293B]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600" />
                  <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600" />
                  <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600" />
                </div>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  UI/UX Capture • {project.title}
                </span>
                <span className="w-8" />
              </div>
              <img
                src={project.image}
                alt={`${project.title} UI/UX`}
                className="w-full h-auto max-h-[340px] object-cover object-top"
              />
            </div>
          )}

          {/* Project Title & Overview */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-space font-extrabold text-slate-900 dark:text-white mb-2">
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {description}
            </p>
          </div>

          {/* Highlighted UI/UX & Features */}
          {highlights && highlights.length > 0 && (
            <div className="bg-blue-50/40 dark:bg-blue-950/20 p-4 sm:p-5 rounded-2xl border border-blue-200/70 dark:border-blue-900/40">
              <h4 className="text-xs font-bold font-space uppercase tracking-wider text-blue-700 dark:text-sky-400 mb-3">
                {labels.highlightsTitle}
              </h4>
              <ul className="space-y-2">
                {highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                    <Check className="w-4 h-4 text-blue-600 dark:text-sky-400 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Architecture Pipeline Flow */}
          <div className="bg-slate-50/70 dark:bg-[#111624] p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-[#1E293B]">
            <div className="flex items-center gap-2 mb-3">
              <Layers className="w-4 h-4 text-blue-600 dark:text-sky-400" />
              <h4 className="text-xs font-bold font-space uppercase tracking-wider text-slate-900 dark:text-slate-200">
                {labels.pipelineTitle}
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
              {pipeline.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-[#161D2E] p-3 rounded-xl border border-slate-200 dark:border-[#1E293B] relative flex flex-col justify-between"
                >
                  <div className="text-xs font-mono font-bold text-blue-600 dark:text-sky-400 mb-1">
                    0{idx + 1}. {labels.step}
                  </div>
                  <div className="text-xs font-bold font-space text-slate-900 dark:text-white leading-tight">
                    {item.step}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-normal">
                    {item.desc}
                  </div>
                  {idx < 3 && (
                    <ArrowRight className="hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 dark:text-slate-600 z-10 bg-white dark:bg-[#111624] rounded-full" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-3 gap-3">
            {metrics.map((m, idx) => (
              <div
                key={idx}
                className="bg-slate-50 dark:bg-[#111624] p-3.5 rounded-2xl border border-slate-200 dark:border-[#1E293B] text-center"
              >
                <div className="text-lg sm:text-xl font-space font-extrabold text-blue-600 dark:text-sky-400">
                  {m.val}
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Challenges & Solutions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="bg-rose-50/70 dark:bg-rose-950/20 p-4 rounded-2xl border border-rose-200 dark:border-rose-900/40">
              <div className="font-bold font-space text-rose-700 dark:text-rose-300 mb-1 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>{labels.challengesTitle}</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {challenges}
              </p>
            </div>

            <div className="bg-emerald-50/70 dark:bg-emerald-950/20 p-4 rounded-2xl border border-emerald-200 dark:border-emerald-900/40">
              <div className="font-bold font-space text-emerald-700 dark:text-emerald-300 mb-1 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>{labels.solutionTitle}</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {solution}
              </p>
            </div>
          </div>

          {/* Tech Stack List */}
          <div>
            <div className="text-xs font-bold font-space uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              {labels.techTitle}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((tItem, idx) => (
                <span
                  key={idx}
                  className="text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-[#161D2E] border border-slate-200 dark:border-[#1E293B] py-1 px-2.5 rounded-lg shadow-sm"
                >
                  {tItem}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 dark:border-[#1E293B] bg-slate-50/70 dark:bg-[#111624]/60">
          <div>
            {project.repoLink && (
              <a
                href={project.repoLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound('click')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
              >
                <GitBranch className="w-4 h-4" />
                <span>{labels.viewGithub}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound('click')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 dark:bg-cobalt dark:hover:bg-cobalt-hover py-2 px-4 rounded-xl shadow-sm transition-colors"
              >
                <span>{labels.visitLive}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(ProjectModal);
