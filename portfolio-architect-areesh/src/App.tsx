import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import WorkSection from './components/WorkSection';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import AwardsSection from './components/AwardsSection';
import TestimonialsSection from './components/TestimonialsSection';
import JournalSection from './components/JournalSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export const App: React.FC = () => {
  const [scale, setScale] = useState<number>(1);

  useEffect(() => {
    const updateScale = () => {
      const w = window.innerWidth;
      // In Jiro, fixed-canvas designs are authored at 1600px width
      setScale(Math.max(0.2, w / 1600));
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return (
    <div className="min-h-screen bg-[#F6EEE3] text-[#1A1916] antialiased selection:bg-[#1A1916] selection:text-[#F6EEE3]">
      <Navbar scale={scale} />
      <main className="relative">
        <Hero />
        <AboutSection scale={scale} />
        <WorkSection scale={scale} />
        <ServicesSection scale={scale} />
        <ProcessSection />
        <AwardsSection scale={scale} />
        <TestimonialsSection scale={scale} />
        <JournalSection scale={scale} />
        <FAQSection />
        <ContactSection scale={scale} />
        <Footer scale={scale} />
      </main>
    </div>
  );
};

export default App;
