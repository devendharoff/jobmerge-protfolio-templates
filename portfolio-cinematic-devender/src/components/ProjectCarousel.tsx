import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { projects } from '../data/projects';

export const ProjectCarousel: React.FC = () => {
  const [curr, setCurr] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<number | null>(null);

  const activeProject = projects[curr];
  const prevIdx = (curr - 1 + projects.length) % projects.length;
  const nextIdx = (curr + 1) % projects.length;

  const nextProject = useCallback(() => {
    setCurr((prev) => (prev + 1) % projects.length);
  }, []);

  const prevProject = useCallback(() => {
    setCurr((prev) => (prev - 1 + projects.length) % projects.length);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left - rect.width / 2;
    const py = e.clientY - rect.top - rect.height / 2;
    setTilt({
      x: (py / (rect.height / 2)) * -4,
      y: (px / (rect.width / 2)) * 4
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextProject();
      if (e.key === "ArrowLeft") prevProject();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextProject, prevProject]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartRef.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartRef.current;
    if (delta < -40) nextProject();
    if (delta > 40) prevProject();
    touchStartRef.current = null;
  };

  const progressPercent = ((curr + 1) / projects.length) * 100;

  return (
    <div className="relative w-full max-w-7xl mx-auto flex flex-col items-center space-y-12">
      {/* Background Radial Glow */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-1000 blur-3xl opacity-25"
        style={{
          background: `radial-gradient(circle at 50% 40%, ${activeProject.glowColor}, transparent 70%)`
        }}
      />

      <div
        className="relative w-full flex items-center justify-center min-h-[500px] sm:min-h-[560px] overflow-hidden select-none"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* Previous Card Preview (Desktop) */}
        <div
          onClick={prevProject}
          className="hidden md:flex absolute left-[-12%] lg:left-[-5%] z-10 w-[300px] lg:w-[380px] aspect-[16/10] rounded-2xl border border-white/10 bg-zinc-950/80 opacity-40 hover:opacity-75 scale-90 transition-all duration-700 ease-out cursor-pointer overflow-hidden backdrop-blur-md items-center justify-center group"
        >
          <img
            src={projects[prevIdx].image}
            alt="Previous"
            className="w-full h-full object-cover object-top opacity-50 group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
          <div className="absolute left-6 flex items-center gap-3 text-white/80 group-hover:text-white">
            <div className="w-10 h-10 rounded-full border border-white/20 bg-black/60 flex items-center justify-center backdrop-blur-md">
              <ChevronLeft size={20} />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 block">
                Previous
              </span>
              <span className="text-xs font-extrabold uppercase tracking-wider">
                {projects[prevIdx].shortName}
              </span>
            </div>
          </div>
        </div>

        {/* Center Main Card */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1)`,
            transition: "transform 0.15s ease-out, border-color 0.5s"
          }}
          className="relative z-20 w-full max-w-3xl rounded-3xl border border-white/20 bg-zinc-950/90 backdrop-blur-3xl overflow-hidden shadow-[0_25px_80px_rgba(0,0,0,0.8)] group"
        >
          {/* Subtle Dynamic Accent Tint */}
          <div className={`absolute inset-0 bg-gradient-to-br ${activeProject.accentBg} opacity-40 pointer-events-none`} />

          <div className="relative z-20 px-6 sm:px-10 pt-8 pb-8 space-y-6">
            {/* Project Image Frame with Float Animation */}
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl animate-float">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

              {/* View Live Project Button Overlay */}
              <div className="absolute bottom-4 right-4 z-10">
                <a
                  href={activeProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-zinc-200 transition-all duration-300 shadow-xl hover:scale-105"
                >
                  <span>View Live</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* Project Metadata */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-white/50 px-2.5 py-1 rounded-md bg-white/5 border border-white/10">
                    {activeProject.num}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-white/60">
                    {activeProject.category}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={prevProject}
                    className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer"
                    aria-label="Previous Project"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={nextProject}
                    className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer"
                    aria-label="Next Project"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                {activeProject.title}
              </h2>

              <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-2xl font-light">
                {activeProject.description}
              </p>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2 pt-2">
                {activeProject.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-mono px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Next Card Preview (Desktop) */}
        <div
          onClick={nextProject}
          className="hidden md:flex absolute right-[-12%] lg:right-[-5%] z-10 w-[300px] lg:w-[380px] aspect-[16/10] rounded-2xl border border-white/10 bg-zinc-950/80 opacity-40 hover:opacity-75 scale-90 transition-all duration-700 ease-out cursor-pointer overflow-hidden backdrop-blur-md items-center justify-center group"
        >
          <img
            src={projects[nextIdx].image}
            alt="Next"
            className="w-full h-full object-cover object-top opacity-50 group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/40 to-transparent" />
          <div className="absolute right-6 flex items-center gap-3 text-white/80 group-hover:text-white">
            <div className="text-right">
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 block">
                Next
              </span>
              <span className="text-xs font-extrabold uppercase tracking-wider">
                {projects[nextIdx].shortName}
              </span>
            </div>
            <div className="w-10 h-10 rounded-full border border-white/20 bg-black/60 flex items-center justify-center backdrop-blur-md">
              <ChevronRight size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar & Indicators */}
      <div className="w-full max-w-md flex flex-col items-center gap-3">
        <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
          <div
            className="bg-white h-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="flex items-center gap-2">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurr(i)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                curr === i ? "w-6 bg-white" : "w-1.5 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
