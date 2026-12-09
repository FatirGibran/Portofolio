import React, { Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import DirectPortfolio from './components/DirectPortfolio';
import IntroSplash from './components/IntroSplash';
import { PortfolioProvider } from './context/PortfolioContext';
import { useScrollReveal } from './hooks/useScrollReveal';

const CommandPalette = lazy(() => import('./components/CommandPalette'));
const ProjectModal = lazy(() => import('./components/ProjectModal'));
const BackToTop = lazy(() => import('./components/BackToTop'));

function PortfolioApp() {
  useScrollReveal('direct');

  const triggerGlobalEffect = (effect, addLog) => {
    if (addLog) {
      addLog(`Perintah [${effect}] dicatat.`, 'info');
    }
  };

  return (
    <div className="relative min-h-screen bg-canvas-light dark:bg-canvas-dark text-slate-900 dark:text-slate-100 selection:bg-blue-600 selection:text-white font-sans transition-colors duration-300 antialiased">
      {/* Accessibility: Skip to main content */}
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:font-space focus:font-bold focus:rounded-xl focus:shadow-lg focus:outline-none"
      >
        Lewati ke Konten Utama
      </a>

      <IntroSplash />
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
