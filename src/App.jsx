import React, { Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { useScrollReveal } from './hooks/useScrollReveal';

const SpatialStage3D = lazy(() => import('./components/SpatialStage3D'));
const CommandPalette = lazy(() => import('./components/CommandPalette'));
const ProjectModal = lazy(() => import('./components/ProjectModal'));
const BackToTop = lazy(() => import('./components/BackToTop'));

const TheBuildersOdyssey = lazy(() => import('./components/TheBuildersOdyssey'));
const DirectPortfolio = lazy(() => import('./components/DirectPortfolio'));

function PortfolioApp() {
  const { experienceMode } = usePortfolio();
  useScrollReveal(experienceMode);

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

      {/* 3D WebGL Spatial Background */}
      {experienceMode === 'direct' && (
        <Suspense fallback={null}>
          <SpatialStage3D />
        </Suspense>
      )}

      <div className="relative z-10">
        <Navbar />

        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center bg-canvas-light dark:bg-canvas-dark text-slate-500 dark:text-slate-400 font-mono text-xs">
              Memuat portofolio...
            </div>
          }
        >
          {experienceMode === 'odyssey' ? (
            <TheBuildersOdyssey triggerGlobalEffect={triggerGlobalEffect} />
          ) : (
            <DirectPortfolio />
          )}
        </Suspense>
      </div>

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
