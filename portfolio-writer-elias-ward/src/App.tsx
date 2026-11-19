import React from 'react';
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
  return (
    <div className="min-h-screen bg-[#0A0908] text-[#F3EEE5] selection:bg-[#E5383B] selection:text-white">
      <Preloader />
      <Navbar />
      <main className="relative">
        <Hero />
        <AboutSection />
        <FeaturedSection />
        <PortfolioSection />
        <ServicesSection />
        <AwardsSection />
        <TestimonialsSection />
        <BlogSection />
        <FAQSection />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
};

export default App;
