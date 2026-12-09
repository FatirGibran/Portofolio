import React, { memo } from 'react';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Keterampilan from './components/Keterampilan';
import Footer from './components/Footer';

function DirectPortfolio() {
  return (
    <main>
      <Hero />
      <Projects />
      <About />
      <Keterampilan />
      <Footer />
    </main>
  );
}

export default memo(DirectPortfolio);
