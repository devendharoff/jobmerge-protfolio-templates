import React, { useState } from 'react';

export const BadgeCard: React.FC = () => {
  const [rot, setRot] = useState({ x: 0, y: 0, shineX: 50, shineY: 50 });
  const [flipped, setFlipped] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left - rect.width / 2;
    const py = e.clientY - rect.top - rect.height / 2;
    const sx = ((e.clientX - rect.left) / rect.width) * 100;
    const sy = ((e.clientY - rect.top) / rect.height) * 100;
    setRot({
      x: (py / (rect.height / 2)) * -14,
      y: (px / (rect.width / 2)) * 14,
      shineX: sx,
      shineY: sy
    });
  };

  const handleMouseLeave = () => {
    setRot({ x: 0, y: 0, shineX: 50, shineY: 50 });
  };

  return (
    <div
      className="absolute right-4 sm:right-16 lg:right-28 top-16 sm:top-20 z-30 flex flex-col items-center select-none cursor-pointer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => setFlipped((prev) => !prev)}
    >
      {/* Lanyard Strap */}
      <div className="w-2.5 h-28 sm:h-36 bg-gradient-to-b from-white/90 via-zinc-400 to-zinc-800 shadow-2xl rounded-full relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_50%,transparent_75%)] bg-[length:10px_10px]" />
      </div>

      {/* Metallic Clip */}
      <div className="w-7 h-9 rounded-t-xl bg-gradient-to-r from-zinc-300 via-zinc-100 to-zinc-500 border border-white/50 shadow-xl -mt-1 z-10 flex items-center justify-center">
        <div className="w-2.5 h-2.5 rounded-full bg-zinc-800 border border-zinc-500" />
      </div>

      {/* Ambient Glow */}
      <div className="absolute top-36 w-64 h-80 bg-white/10 blur-3xl rounded-full pointer-events-none" />

      {/* Badge Body with 3D Transform */}
      <div
        style={{
          transform: `perspective(1000px) rotateX(${rot.x}deg) rotateY(${rot.y + (flipped ? 180 : 0)}deg)`,
          transition: "transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
          transformStyle: "preserve-3d"
        }}
        className="relative w-72 sm:w-84 aspect-[1/1.4] rounded-3xl border border-white/20 bg-zinc-950/95 shadow-[0_30px_100px_rgba(0,0,0,0.95)] overflow-hidden backdrop-blur-2xl p-5 flex flex-col items-center justify-between -mt-2 group"
      >
        {/* Dynamic Cursor Light Shimmer */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-60 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle at ${rot.shineX}% ${rot.shineY}%, rgba(255,255,255,0.25) 0%, transparent 60%)`
          }}
        />

        {/* Card Slot */}
        <div className="w-12 h-2.5 rounded-full bg-zinc-900 border border-white/20 mb-3 shadow-inner z-10" />

        {/* Top Header */}
        <div className="w-full flex items-center justify-between text-[10px] font-mono tracking-widest text-white/60 uppercase mb-2 z-10">
          <span>DEVENDER · ID #001</span>
          <span className="flex items-center gap-1 text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            LIVE
          </span>
        </div>

        {/* Profile Picture */}
        <div className="relative w-full aspect-square overflow-hidden rounded-2xl border border-white/15 bg-zinc-900 shadow-2xl z-10">
          <img
            src="/assets/devender.jpg"
            alt="Devender"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
          />
        </div>

        {/* Bottom Details */}
        <div className="w-full text-center space-y-1 pt-3 z-10">
          <h3
            className="text-xl font-black tracking-wider text-white uppercase"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            DEVENDER
          </h3>
          <p className="text-[11px] font-mono tracking-widest text-white/50 uppercase">
            FULL-STACK & AI BUILDER
          </p>
        </div>
      </div>
    </div>
  );
};
