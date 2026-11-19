# Devender | Cinematic Portfolio

Exact reverse-engineered reconstruction of Devender's cinematic portfolio website (`https://devendhar-portfolio-cinematic.vercel.app/`), recreated using **REA** (Reverse Engineer Anything) with React, TypeScript, Tailwind CSS, Framer Motion, and Lucide/FontAwesome icons.

## Features Reconstructed

1. **Cinematic Preloader**
   - 5-second animated entrance with staggered icon reveals, typing URL banner (`devendhargopagoni.netlify.app`), and progress bar.
2. **Interactive Navbar**
   - Glassmorphic top bar, real-time live clock, smooth scrolling links, and mobile menu modal.
3. **Hero Section**
   - Background eye graphics (`hero-eye.png`), typewriter title with interactive gradient styling toggle on click, shiny shimmers, and live portfolio action button.
4. **Marquee Ticker**
   - Infinite rolling ticker highlighting competencies and capabilities.
5. **Interactive About & 3D ID Badge**
   - "✦ Available for work" typewriter tag, core stack tags with hover glow, smooth route transition into `/about`.
   - 3D Interactive Hanging ID Badge with lanyard ribbon, metallic clip, mouse perspective tilt, cursor light reflection, front/back flip, and live status beacon.
6. **3D Projects Carousel**
   - Perspective 3D card tilt based on mouse coords, previous & next interactive cards, dynamic radial glow per project theme, live link buttons, progress indicators, arrow key navigation, and touch swipe gestures.
7. **3D Interactive Skills Wall**
   - Responsive perspective grid with neighbor-expansion hover physics (`scale(1.15)` on hover, `scale(1.05)` on adjacent neighbors), plus mobile fallback grid.
8. **Contact & Social Hub**
   - Glassmorphic direct WhatsApp messaging card with spinning conic glow border and mouse spotlight, direct email & WhatsApp triggers, social profile badges, and copyright.
9. **Dedicated `/about` Page**
   - Typewriter header, Core Expertise breakdown, What I Build tags, Why Clients Choose Me checklist, and interactive 3-second countdown "Download Resume" generator that exports an HTML resume file.

## Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```
