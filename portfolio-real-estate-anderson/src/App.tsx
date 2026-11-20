import React, { useEffect } from 'react';
import HeaderHero from './components/HeaderHero';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ListingsSection from './components/ListingsSection';
import ProcessSection from './components/ProcessSection';
import ExperienceSection from './components/ExperienceSection';
import GallerySection from './components/GallerySection';
import ReviewsSection from './components/ReviewsSection';
import PricingSection from './components/PricingSection';
import CTASection from './components/CTASection';
import FooterSection from './components/FooterSection';

export const App: React.FC = () => {
  useEffect(() => {
    // 1. Target all animated elements
    const selector = [
      '.hd3-hero', '.abt', '.abt-photos', '.abt-closing',
      '.svc', '.svc-head', '.svc-card',
      '.prj', '.prj-card',
      '.prc', '.prc-top', '.prc-mwrap',
      '.exp', '.exp-head', '.exp-row',
      '.gal', '.gal-awards',
      '.rev', '.rev-title-wrap', '.rev-intro', '.rev-main', '.rev-trust',
      '.prz', '.prz-top', '.prz-meta', '.prz-row', '.prz-mwrap',
      '.cta', '.cta-eyebrow', '.cta-photos',
      '.ftr', '.ftr-top', '.ftr-bottom', '.ftr-big'
    ].join(', ');

    const elements = document.querySelectorAll(selector);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
          }
        });
      },
      { threshold: 0.05, rootMargin: '100px 0px 100px 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    // Fallback: trigger is-in for elements already in or near view
    setTimeout(() => {
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.5) {
          el.classList.add('is-in');
        }
      });
    }, 200);

    // 2. Scroll listener to calculate dynamic CSS progress variables
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      // Hero parallax
      const hero = document.getElementById('top');
      if (hero) {
        const p = Math.min(1, Math.max(0, scrollY / vh));
        hero.style.setProperty('--p', p.toFixed(4));
      }

      // About text fill
      const about = document.getElementById('about');
      if (about) {
        const rect = about.getBoundingClientRect();
        const f = Math.min(1, Math.max(0, (vh - rect.top) / (rect.height + vh)));
        about.style.setProperty('--f', f.toFixed(4));
      }

      // Work / Listings sticky track
      const work = document.getElementById('work');
      if (work) {
        const rect = work.getBoundingClientRect();
        const totalDist = rect.height - vh;
        if (totalDist > 0) {
          const sp = Math.min(1, Math.max(0, -rect.top / totalDist));
          work.style.setProperty('--sp', sp.toFixed(4));
          work.style.setProperty('--p', sp.toFixed(4));
        }
      }

      // Gallery video & stats track
      const gallery = document.getElementById('gallery');
      if (gallery) {
        const rect = gallery.getBoundingClientRect();
        const totalDist = rect.height - vh;
        if (totalDist > 0) {
          const p = Math.min(1, Math.max(0, -rect.top / totalDist));
          gallery.style.setProperty('--p', p.toFixed(4));
        }
      }

      // CTA drum stage
      const cta = document.getElementById('cta');
      if (cta) {
        const rect = cta.getBoundingClientRect();
        const totalDist = rect.height - vh;
        if (totalDist > 0) {
          const p = Math.min(1, Math.max(0, -rect.top / totalDist));
          cta.style.setProperty('--p', p.toFixed(4));
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // 3. Smooth scroll navigation handler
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
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F7F6F3]">
      <main className="min-h-screen">
        <HeaderHero />
        <AboutSection />
        <ServicesSection />
        <ListingsSection />
        <ProcessSection />
        <ExperienceSection />
        <GallerySection />
        <ReviewsSection />
        <PricingSection />
        <CTASection />
        <FooterSection />
      </main>
    </div>
  );
};

export default App;
