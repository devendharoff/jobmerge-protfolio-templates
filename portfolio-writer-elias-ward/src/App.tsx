import React, { useState, useEffect } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import FeaturedSection from './components/FeaturedSection';
import PortfolioSection from './components/PortfolioSection';
import ServicesSection from './components/ServicesSection';
import AwardsSection from './components/AwardsSection';
import TestimonialsSection from './components/TestimonialsSection';
import BlogSection from './components/BlogSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export const App: React.FC = () => {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      const w = window.innerWidth;
      const s = w / 1600;
      setScale(s);
    };

    updateScale();
    window.addEventListener('resize', updateScale);

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a[href^="#"]');
      if (target) {
        const href = target.getAttribute('href');
        if (href && href.startsWith('#') && href.length > 1) {
          e.preventDefault();
          const targetElem = document.querySelector(href);
          if (targetElem) {
            targetElem.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    };
    document.addEventListener('click', handleAnchorClick);

    return () => {
      window.removeEventListener('resize', updateScale);
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0908] text-[#F3EEE5] selection:bg-[#E5383B] selection:text-white overflow-x-hidden">
      <Preloader />
      <Navbar scale={scale} />
      <main className="relative">
        <Hero scale={scale} />
        <AboutSection scale={scale} />
        <FeaturedSection scale={scale} />
        <PortfolioSection scale={scale} />
        <ServicesSection scale={scale} />
        <AwardsSection scale={scale} />
        <TestimonialsSection scale={scale} />
        <BlogSection scale={scale} />
        <FAQSection />
        <ContactSection scale={scale} />
        <Footer scale={scale} />
      </main>
    </div>
  );
};

export default App;
