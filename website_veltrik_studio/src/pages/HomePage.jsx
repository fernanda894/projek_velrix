import React, { useEffect } from 'react';
import Hero from '../sections/Hero';
import Marquee from '../components/ui/Marquee';
import About from '../sections/About';
import Team from '../sections/Team';
import SelectedWork from '../sections/SelectedWork';
import MarketShowcase from '../sections/MarketShowcase';
import Services from '../sections/Services';
import TechStack from '../sections/TechStack';
import Contact from '../sections/Contact';

export default function HomePage() {
  useEffect(() => {
    document.title = 'VELTRIX STUDIO — Independent Digital Creative Studio';
  }, []);

  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Team />
      <SelectedWork />
      <MarketShowcase />
      <Services />
      <TechStack />
      <Contact />
    </>
  );
}
