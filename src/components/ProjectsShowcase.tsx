import React from 'react';
import { ProjectCarousel } from './ProjectCarousel';

export const ProjectsShowcase: React.FC = () => {
  return (
    <section id="showcase" className="relative w-full min-h-screen bg-black text-white px-4 sm:px-8 md:px-16 lg:px-24 py-16 overflow-hidden select-none">
      <div className="relative z-10 flex flex-col items-center max-w-7xl mx-auto space-y-8">
        {/* Badge */}
        <div className="relative flex items-center justify-center gap-4 mb-2">
          <div className="w-10 h-px bg-white/20" />
          <span className="text-[10px] uppercase tracking-[0.45em] text-white/40 font-mono font-medium">
            ✦ Selected Work
          </span>
          <div className="w-10 h-px bg-white/20" />
        </div>

        {/* Section Heading */}
        <div className="relative overflow-hidden mb-4 text-center">
          <h1
            className="font-black tracking-tight leading-none text-white drop-shadow-[0_0_35px_rgba(255,255,255,0.1)]"
            style={{ fontSize: "clamp(36px, 6vw, 84px)" }}
          >
            <span className="bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
              Work that makes an impact.
            </span>
          </h1>
        </div>

        {/* Carousel */}
        <ProjectCarousel />
      </div>
    </section>
  );
};
