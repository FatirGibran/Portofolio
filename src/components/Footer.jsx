import React, { memo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

function Footer() {
  const { t } = usePortfolio();

  const socialLinks = [
    { label: 'fatirgibrann@gmail.com', href: 'mailto:fatirgibrann@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/Fatirrr08' },
    { label: 'LinkedIn', href: 'http://www.linkedin.com/in/FatirGibran' },
    { label: 'Instagram', href: 'https://instagram.com/spicytir' },
  ];

  return (
    <footer
      id="kontak"
      className="border-t border-slate-200/80 dark:border-[#1D2330] py-16 sm:py-20 px-4 sm:px-8 md:px-12 max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-14">
        <div className="md:col-span-7">
          <span className="text-xs font-mono font-semibold uppercase tracking-widest text-cobalt dark:text-sky-400 block mb-2">
            Contact
          </span>
          <h2 className="text-3xl sm:text-4xl font-space font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            {t.footer.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
            {t.footer.pitch}
          </p>
        </div>

        <div className="md:col-span-5 flex flex-col divide-y divide-slate-200/80 dark:divide-[#1D2330] border-y border-slate-200/80 dark:border-[#1D2330]">
          {socialLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="py-3.5 flex items-center justify-between text-sm font-space font-semibold text-slate-800 dark:text-slate-200 hover:text-cobalt dark:hover:text-sky-400 transition-colors group min-h-[44px]"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cobalt dark:group-hover:text-sky-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          ))}
        </div>
      </div>

      <div className="pt-8 border-t border-slate-200/70 dark:border-[#1D2330] text-xs font-mono text-slate-500 dark:text-slate-400 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <span>&copy; {new Date().getFullYear()} Fatir Gibran</span>
        <span>Telkom University Purwokerto • Informatics Engineering</span>
      </div>
    </footer>
  );
}

export default memo(Footer);
