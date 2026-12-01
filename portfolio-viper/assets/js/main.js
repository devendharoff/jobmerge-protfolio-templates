// VIPER Template — Interactions & Framer-Parity Animations
document.addEventListener('DOMContentLoaded', () => {
  // 1. Orange-Red Preloader Curtain Reveal
  const preloader = document.getElementById('preloader');
  const counterEl = document.getElementById('preloader-counter');

  if (preloader && counterEl) {
    let pct = 0;
    const stepInterval = setInterval(() => {
      pct += Math.floor(Math.random() * 18) + 12;
      if (pct >= 100) {
        pct = 100;
        counterEl.textContent = '100';
        clearInterval(stepInterval);
        setTimeout(() => {
          preloader.classList.add('is-done');
          document.body.classList.add('loaded');
        }, 180);
      } else {
        counterEl.textContent = String(pct).padStart(2, '0');
      }
    }, 45);
  } else {
    document.body.classList.add('loaded');
  }

  // 2. Sticky Header Scroll State
  const header = document.querySelector('.site-header');
  const heroParallax = document.getElementById('hero-parallax-img');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('scrolled', y > 40);
    }
    if (heroParallax && y < window.innerHeight * 1.2) {
      heroParallax.style.transform = `translate3d(0, ${y * 0.16}px, 0) scale(1.04)`;
    }
  }, { passive: true });

  // 3. Scroll Reveal Observer
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length > 0) {
    const revealObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -50px 0px', threshold: 0.08 });
    reveals.forEach(el => revealObs.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  // 4. Process Step & Progress Bar Interaction
  const processSteps = document.querySelectorAll('.process-step');
  const progTabs = document.querySelectorAll('.prog-tab');
  const progFill = document.getElementById('process-progress-fill');

  const setProcessProgress = (val) => {
    if (progFill) progFill.style.width = `${val}%`;
    progTabs.forEach(t => t.classList.toggle('active', t.dataset.val === val));
    processSteps.forEach(s => s.classList.toggle('active', s.dataset.progress === val));
  };

  processSteps.forEach(step => {
    step.addEventListener('click', () => setProcessProgress(step.dataset.progress));
  });
  progTabs.forEach(tab => {
    tab.addEventListener('click', () => setProcessProgress(tab.dataset.val));
  });

  // 5. Animated Stats Counters
  const statNums = document.querySelectorAll('.stat-num');
  const statsGrid = document.querySelector('.stats-grid');
  let statsAnimated = false;

  if (statsGrid && 'IntersectionObserver' in window) {
    const statsObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
          statsAnimated = true;
          statNums.forEach(el => {
            const target = parseInt(el.dataset.target || '0', 10);
            let current = 0;
            const step = Math.max(1, Math.ceil(target / 35));
            const timer = setInterval(() => {
              current += step;
              if (current >= target) {
                el.textContent = String(target);
                clearInterval(timer);
              } else {
                el.textContent = String(current);
              }
            }, 28);
          });
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });
    statsObs.observe(statsGrid);
  }

  // 6. Monthly / Annual Pricing Toggle
  const billingSwitch = document.getElementById('billing-switch');
  const labelMonthly = document.getElementById('label-monthly');
  const labelAnnual = document.getElementById('label-annual');
  const priceVals = document.querySelectorAll('.price-val');
  const pricePeriods = document.querySelectorAll('.price-period');

  if (billingSwitch) {
    billingSwitch.addEventListener('click', () => {
      const isAnnual = billingSwitch.classList.toggle('active');
      billingSwitch.setAttribute('aria-pressed', String(isAnnual));
      if (labelAnnual) labelAnnual.classList.toggle('active', isAnnual);
      if (labelMonthly) labelMonthly.classList.toggle('active', !isAnnual);

      priceVals.forEach(el => {
        el.textContent = isAnnual ? el.dataset.annual : el.dataset.monthly;
      });
      pricePeriods.forEach(el => {
        el.textContent = isAnnual ? el.dataset.annual : el.dataset.monthly;
      });
    });
  }

  // 7. FAQ Smooth Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-q');
    if (btn) {
      btn.addEventListener('click', () => {
        const wasActive = item.classList.contains('active');
        faqItems.forEach(other => other.classList.remove('active'));
        if (!wasActive) item.classList.add('active');
      });
    }
  });

  // 8. Contact Form Feedback
  const form = document.getElementById('viper-contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('.form-submit .cta-text');
      if (!btn) return;
      const orig = btn.textContent;
      btn.textContent = 'Sending...';
      setTimeout(() => {
        btn.textContent = 'Message Sent ✓';
        form.reset();
        setTimeout(() => { btn.textContent = orig; }, 3000);
      }, 650);
    });
  }
});
