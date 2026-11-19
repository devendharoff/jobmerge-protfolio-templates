import React from 'react';

export const Marquee: React.FC = () => {
  const items = [
    "DEVENDER",
    "FULL-STACK",
    "UI/UX DESIGN",
    "AI & AUTOMATION",
    "SAAS PLATFORMS",
    "NEXT.JS"
  ];

  return (
    <div className="bg-black border-t border-white/10 py-5 overflow-hidden select-none">
      <div className="flex items-center gap-16 animate-marquee whitespace-nowrap">
        {[...items, ...items, ...items, ...items].map((item, idx) => (
          <span
            key={idx}
            className="text-white/40 text-xs tracking-[0.3em] uppercase font-medium flex items-center gap-16"
          >
            {item}
            <span className="w-1.5 h-1.5 rounded-full bg-white/20 inline-block" />
          </span>
        ))}
      </div>
    </div>
  );
};
