import React, { useState, useEffect } from 'react';

export const Preloader: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsFinished(true), 300);
          return 100;
        }
        const diff = Math.floor(Math.random() * 15) + 8;
        return Math.min(100, prev + diff);
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  if (isFinished) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] overflow-hidden bg-[#0A0908] font-['Inter_Tight',sans-serif] text-[#F3EEE5] antialiased transition-opacity duration-700 ease-[cubic-bezier(0.45,0,0.55,1)] ${
        progress === 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="absolute left-5 top-5 flex gap-8 md:left-10 md:top-8 font-['JetBrains_Mono',monospace] text-[11px] min-[1200px]:text-[15px] uppercase leading-[1.7] tracking-[0.06em]">
        <div>
          <p className="text-[#E5383B]">Year:</p>
          <p className="opacity-0">.</p>
          <p className="text-[#E5383B]">Desk of</p>
        </div>
        <div>
          <p>2009 —</p>
          <p className="opacity-0">.</p>
          <p>Elias Ward</p>
        </div>
        <div className="hidden text-[#E5383B] sm:block">
          <p className="ml-3">Story</p>
          <p>Novelist</p>
          <p className="ml-9">From a blank page</p>
          <p className="ml-3">to twelve books.</p>
        </div>
      </div>

      <div className="absolute right-5 top-5 hidden text-right md:right-10 md:top-8 md:block font-['JetBrains_Mono',monospace] text-[11px] min-[1200px]:text-[15px] uppercase leading-[1.7] tracking-[0.06em]">
        <p>Expression</p>
        <p className="mr-9">Imagination</p>
      </div>

      {/* Central Masked Portrait */}
      <div className="absolute left-1/2 top-[54%] aspect-square w-[min(78vw,62vh)] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-0 isolate overflow-hidden rounded-full border border-[#F3EEE5]/10">
          <div
            className="absolute inset-0 grayscale contrast-[1.25] bg-no-repeat bg-cover bg-center"
            style={{
              backgroundImage: 'url("/images/elias_img_02.webp")',
            }}
          ></div>
          <div className="absolute inset-0 bg-[#E5383B] mix-blend-multiply opacity-70"></div>
        </div>
      </div>

      <div className="absolute bottom-6 left-5 md:bottom-8 md:left-10 font-['JetBrains_Mono',monospace] text-[11px] min-[1200px]:text-[15px] uppercase leading-[1.7] tracking-[0.06em]">
        <p>Writer</p>
        <p>Portfolio</p>
      </div>

      {/* Counter */}
      <div className="absolute bottom-4 right-5 flex items-end gap-2 font-['Anton',sans-serif] uppercase leading-none md:bottom-6 md:right-10">
        <span className="pb-2 text-[18px] md:text-[26px]">Loading</span>
        <span className="w-[1.9em] text-right text-[72px] tabular-nums text-[#E5383B] md:text-[128px]">
          {progress}
        </span>
        <span className="pb-2 text-[18px] md:text-[26px]">%</span>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-[34px] left-1/2 hidden h-px w-[22vw] -translate-x-1/2 bg-[#F3EEE5]/10 md:block">
        <div
          className="h-full bg-[#BFACA0] transition-all duration-150 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
};

export default Preloader;
