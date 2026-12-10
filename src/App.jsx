import React, { Suspense, lazy, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import DirectPortfolio from './components/DirectPortfolio';
import { PortfolioProvider } from './context/PortfolioContext';
import { useScrollReveal } from './hooks/useScrollReveal';

const CommandPalette = lazy(() => import('./components/CommandPalette'));
const ProjectModal = lazy(() => import('./components/ProjectModal'));
const BackToTop = lazy(() => import('./components/BackToTop'));

function PortfolioApp() {
  useScrollReveal('direct');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          const pct = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
          setScrollProgress(pct);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const triggerGlobalEffect = (effect, addLog) => {
    if (addLog) {
      addLog(`Perintah [${effect}] dicatat.`, 'info');
    }
  };

  return (
    <div className="relative min-h-screen bg-canvas-light dark:bg-canvas-dark text-slate-900 dark:text-slate-100 selection:bg-blue-600 selection:text-white font-sans transition-colors duration-300 antialiased">
      {/* Top Kinetic Scroll Progress Bar */}
      <div
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress})` }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-cobalt via-sky-400 to-emerald-400 origin-left z-[9998] pointer-events-none transition-transform duration-75 ease-out"
      />
      {/* Accessibility: Skip to main content */}
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:font-space focus:font-bold focus:rounded-xl focus:shadow-lg focus:outline-none"
      >
        Lewati ke Konten Utama
      </a>

      <Navbar />
      <DirectPortfolio />

      <Suspense fallback={null}>
        <CommandPalette triggerGlobalEffect={triggerGlobalEffect} />
        <ProjectModal />
        <BackToTop />
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <PortfolioApp />
    </PortfolioProvider>
  );
}
