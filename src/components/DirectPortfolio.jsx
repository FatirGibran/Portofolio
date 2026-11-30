import React, { memo } from 'react';
import Hero from './Hero';
import StoryTicker from './StoryTicker';
import About from './About';
import Projects from './Projects';
import Keterampilan from './Keterampilan';
import Footer from './Footer';

function DirectPortfolio() {
  return (
    <main>
      <Hero />
      <StoryTicker />
      <About />
      <Projects />
      <Keterampilan />
      <Footer />
    </main>
  );
}

export default memo(DirectPortfolio);
