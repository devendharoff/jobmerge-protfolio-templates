import React, { useState, useEffect } from 'react';
import { skills } from '../data/skills';
import { InteractiveSkillGrid } from './InteractiveSkillGrid';

export const SkillsSection: React.FC = () => {
  const [cols, setCols] = useState(6);
  const [rows, setRows] = useState(3);
  const [gap, setGap] = useState(14);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 480) {
        setCols(3);
        setRows(6);
        setGap(8);
      } else if (width < 768) {
        setCols(4);
        setRows(5);
        setGap(10);
      } else {
        setCols(6);
        setRows(3);
        setGap(14);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const imageList = skills.map((s) => ({ src: s.icon }));

  return (
    <section id="skills" className="relative w-full min-h-[70vh] bg-black text-white px-4 sm:px-8 md:px-16 lg:px-24 py-16 overflow-hidden select-none border-t border-white/10">
      <div className="relative z-10 flex flex-col items-center max-w-7xl mx-auto space-y-10">
        {/* Badge */}
        <div className="relative flex items-center justify-center gap-4 mb-2">
          <div className="w-10 h-px bg-white/20" />
          <span className="text-[10px] uppercase tracking-[0.45em] text-white/40 font-mono font-medium">
            ✦ Core Competencies
          </span>
          <div className="w-10 h-px bg-white/20" />
        </div>

        {/* Headings */}
        <div className="text-center space-y-3">
          <h2
            className="font-black tracking-tight leading-none text-white drop-shadow-[0_0_35px_rgba(255,255,255,0.1)]"
            style={{ fontSize: "clamp(32px, 5vw, 68px)" }}
          >
            <span className="bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
              Skills & Tech Stack
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-white/60 font-mono uppercase tracking-widest max-w-md mx-auto">
            {skills.length} Technologies · Modern Tech Ecosystem
          </p>
        </div>

        {/* 3D Interactive Grid */}
        <div className="w-full max-w-4xl mx-auto min-h-[280px] sm:min-h-[380px] md:min-h-[420px]">
          <InteractiveSkillGrid
            images={imageList}
            columns={cols}
            rows={rows}
            gap={gap}
            rounded={16}
            cardFill="rgba(15, 15, 20, 0.85)"
            cardBorder="rgba(255, 255, 255, 0.2)"
            shadow={false}
            glow={false}
            logoScale={4}
          />
        </div>

        {/* Mobile List View fallback */}
        <div className="w-full max-w-4xl mx-auto grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 pt-4 sm:hidden">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-zinc-900/80 border border-white/10 backdrop-blur-md hover:border-white/30 transition-all duration-300"
            >
              <img
                src={skill.icon}
                alt={skill.name}
                className="w-5 h-5 object-contain"
                loading="lazy"
              />
              <span className="text-xs font-mono font-medium text-white/80 truncate">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
