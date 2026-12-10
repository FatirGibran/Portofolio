import React, { memo } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

function Footer() {
  const { t, lang } = usePortfolio();

  const socialLinks = [
    { label: 'fatirgibrann@gmail.com', href: 'mailto:fatirgibrann@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/FatirGibran' },
    { label: 'LinkedIn', href: 'http://www.linkedin.com/in/FatirGibran' },
    { label: 'Instagram', href: 'https://instagram.com/spicytir' },
  ];

  return (
    <footer
      id="kontak"
      className="pt-12 pb-10 px-4 sm:px-8 md:px-12 max-w-6xl mx-auto overflow-hidden"
    >
      {/* Full-Width Rounded CTA Banner (Inspired by Reel Sec 8) */}
      <div className="scroll-reveal relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0066FF] to-[#0044BB] text-white p-8 sm:p-12 md:p-14 mb-16 archive-shadow flex flex-col md:flex-row md:items-center justify-between gap-8 group/cta">
        <div
          aria-hidden="true"
          className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />
        <div className="relative z-10 max-w-xl">
          <span className="text-xs font-mono uppercase tracking-widest text-white/75 block mb-2">
            {lang === 'en' ? 'Open for Collaboration' : 'Terbuka untuk Kolaborasi'}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-space font-extrabold tracking-tight leading-tight mb-3">
            {lang === 'en' ? 'Great Systems Begin Together.' : 'Mari Bangun Sistem yang Bermanfaat.'}
          </h2>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed">
            {t.footer.pitch}
          </p>
        </div>

        <div className="relative z-10 flex-shrink-0">
          <a
            href="mailto:fatirgibrann@gmail.com"
            className="group/btn inline-flex items-center justify-center gap-2.5 bg-white text-slate-950 hover:bg-slate-100 font-space font-bold text-sm py-3.5 px-7 rounded-xl shadow-md spring-transition-fast hover:-translate-y-0.5 active:scale-95 min-h-[48px]"
          >
            <span>{t.footer.title}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
          </a>
        </div>
      </div>

      {/* Footer Navigation & Links */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-12 pt-4">
        <div className="md:col-span-6">
          <div className="font-space font-bold text-lg text-slate-900 dark:text-white mb-1">
            Fatir Gibran
          </div>
          <p className="text-xs sm:text-sm font-mono text-slate-500 dark:text-slate-400">
            Informatics Engineering • Telkom University Purwokerto
          </p>
        </div>

        <div className="md:col-span-6 grid grid-cols-2 gap-4">
          {socialLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="py-2.5 px-3 rounded-xl border border-slate-200/80 dark:border-[#1D2330] bg-white dark:bg-[#11141B] flex items-center justify-between text-xs sm:text-sm font-space font-semibold text-slate-800 dark:text-slate-200 hover:border-cobalt dark:hover:border-sky-400 hover:text-cobalt dark:hover:text-sky-400 transition-colors group min-h-[42px]"
            >
              <span className="truncate">{link.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-cobalt dark:group-hover:text-sky-400 flex-shrink-0" />
            </a>
          ))}
        </div>
      </div>

      {/* Oversized Bottom Watermark + Copyright */}
      <div className="scroll-reveal pt-8 border-t border-slate-200/70 dark:border-[#1D2330] flex flex-col items-center text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none font-space font-extrabold tracking-tighter text-[14vw] sm:text-[110px] lg:text-[148px] leading-none text-slate-900/[0.045] dark:text-white/[0.04] whitespace-nowrap my-2"
        >
          Fatir Gibran
        </div>
        <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-2">
          &copy; {new Date().getFullYear()} Fatir Gibran. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);
