import React from 'react';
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
  return (
    <div className="min-h-screen bg-[#F6EEE3] text-[#1A1916] antialiased selection:bg-[#1A1916] selection:text-[#F6EEE3]">
      <Navbar />
      <main className="relative">
        <Hero />
        <AboutSection />
        <WorkSection />
        <ServicesSection />
        <ProcessSection />
        <AwardsSection />
        <TestimonialsSection />
        <JournalSection />
        <FAQSection />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
};

export default App;
