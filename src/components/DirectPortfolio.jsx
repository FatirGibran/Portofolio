import React, { memo } from 'react';
import Hero from './Hero';
import Projects from './Projects';
import About from './About';
import Keterampilan from './Keterampilan';
import Footer from './Footer';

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
