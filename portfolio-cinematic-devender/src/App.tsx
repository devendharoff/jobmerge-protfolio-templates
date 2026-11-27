import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { AboutSection } from './components/AboutSection';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { AboutPage } from './pages/AboutPage';

export const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="min-h-screen bg-black text-white overflow-x-hidden">
            {/* 5-second intro preloader */}
            <AnimatePresence>
              {loading && <Preloader />}
            </AnimatePresence>

            {/* Navigation */}
            <Navbar />

            {/* Main Sections */}
            <Hero />
            <Marquee />

            <section id="about">
              <AboutSection />
            </section>

            <section id="showcase">
              <ProjectsShowcase />
            </section>

            <section id="skills">
              <SkillsSection />
            </section>

            <section id="contact">
              <ContactSection />
            </section>
          </div>
        }
      />
      <Route path="/about" element={<AboutPage />} />
    </Routes>
  );
};

export default App;
