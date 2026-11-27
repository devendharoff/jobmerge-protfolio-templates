import React, { useState, useEffect, useRef } from 'react';

export const Hero: React.FC = () => {
  const [frame, setFrame] = useState(0);
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Preload blueprint image frames (00 to 12)
  useEffect(() => {
    for (let i = 0; i <= 12; i++) {
      const img = new Image();
      img.src = `/images/canvas_${String(i).padStart(2, '0')}.png`;
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalDistance = rect.height - window.innerHeight;
      if (totalDistance <= 0) return;
      
      const currentScroll = -rect.top;
      const p = Math.min(1, Math.max(0, currentScroll / totalDistance));
      setProgress(p);

      // Frame mapping 0 to 12
      const f = Math.min(12, Math.floor(p * 13));
      setFrame(f);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Card 1 (Sheet 00): starts visible, fades out around progress 0.25 - 0.45
  const card1Opacity = progress < 0.22 ? 1 : Math.max(0, 1 - (progress - 0.22) / 0.18);
  const card1TranslateY = progress < 0.22 ? 0 : -((progress - 0.22) / 0.18) * 40;
  const card1Pointer = progress < 0.38 ? 'auto' : 'none';

  // Card 2 (Studio detail): fades in around progress 0.40 - 0.65
  const card2Opacity = progress < 0.38 ? 0 : Math.min(1, (progress - 0.38) / 0.22);
  const card2TranslateY = progress < 0.38 ? 60 : Math.max(0, (1 - (progress - 0.38) / 0.22) * 60);
  const card2Pointer = progress >= 0.40 ? 'auto' : 'none';

  const scrollToStudio = () => {
    if (!containerRef.current) return;
    const top = containerRef.current.offsetTop;
    const totalDist = containerRef.current.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: top + totalDist * 0.55,
      behavior: 'smooth'
    });
  };

  return (
    <section className="font-['Geist',system-ui,sans-serif] text-[#1A1916] antialiased" id="top">
      <div ref={containerRef} className="relative h-[500vh] bg-[#F6EEE3]" style={{ height: "500svh" }}>
        <div className="sticky top-0 h-screen w-full overflow-hidden" style={{ height: "100svh" }}>
          {/* Blueprint Sequence Canvas */}
          <img
            alt={`Areesh Architectural Render ${frame + 1}`}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-150"
            src={`/images/canvas_${String(frame).padStart(2, '0')}.png`}
          />

          {/* Card 1: Initial Sheet 00 Spec Card */}
          <div
            className="absolute border border-[#1A1916] bg-[#F6EEE3]/90 backdrop-blur-md bottom-[3vw] left-[3vw] w-[min(46vw,720px)] p-[1.8vw] transition-all duration-300"
            style={{
              opacity: card1Opacity,
              transform: `translateY(${card1TranslateY}px)`,
              pointerEvents: card1Pointer as any
            }}
          >
            <div className="flex items-center justify-between border-b border-[#1A1916] pb-[10px] font-['Geist_Mono',ui-monospace,monospace] uppercase text-[10px] tracking-[0.14em] text-[#1A1916]/70 md:text-[max(10px,0.7vw)]">
              <span>Sheet 00 · Dubai · 1:5000</span>
              <span className="text-[#B5583B]">● Site</span>
            </div>
            <h1 className="mt-[14px] font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] font-extrabold tracking-[-0.035em] text-[#1A1916] text-[4.5vw] leading-[1]">
              Buildings that begin with a <span className="text-[#B5583B]">place.</span>
            </h1>
            <div className="mt-[16px] flex items-end justify-between gap-4 font-['Geist_Mono',ui-monospace,monospace] uppercase text-[10px] tracking-[0.12em] text-[#1A1916]/70 md:text-[max(10px,0.68vw)]">
              <span className="flex flex-col gap-[6px]">
                <svg aria-hidden="true" height="10" viewBox="0 0 120 10" width="120">
                  <rect fill="#1A1916" height="5" width="30" x="0.5" y="2.5"></rect>
                  <rect fill="none" height="5" stroke="#1A1916" width="30" x="30.5" y="2.5"></rect>
                  <rect fill="#1A1916" height="5" width="59" x="60.5" y="2.5"></rect>
                </svg>
                0 · 50 · 100 · 200 m
              </span>
              <button
                type="button"
                onClick={scrollToStudio}
                className="text-right cursor-pointer hover:text-[#B5583B] transition-colors"
              >
                Scroll to land on site ↓
              </button>
            </div>
          </div>

          {/* Card 2: Studio Overview & Action Card (revealed on scroll) */}
          <div
            className="absolute bg-[#F6EEE3]/90 backdrop-blur-md bottom-[3vw] left-[3vw] right-[calc(3vw+190px)] grid grid-cols-[1.15fr_1fr] items-end gap-[3vw] rounded-[10px] p-[2.2vw] transition-all duration-300"
            style={{
              opacity: card2Opacity,
              transform: `translateY(${card2TranslateY}px)`,
              pointerEvents: card2Pointer as any
            }}
          >
            <div>
              <p className="font-['Geist_Mono',ui-monospace,monospace] uppercase text-[11px] tracking-[0.14em] text-[#B5583B]">
                [ Areesh Studio · Dubai ]
              </p>
              <h2 className="mt-2 font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] font-extrabold tracking-[-0.035em] text-[#1A1916] text-[2.64vw] leading-[1]">
                We design buildings that belong to their street.
              </h2>
            </div>
            <div>
              <p className="text-[#1A1916]/75 text-[max(14px,1vw)] leading-[1.6]">
                An 18-person studio designing villas, schools and civic places across the UAE. 54 built projects since 2011.
              </p>
              <div className="flex flex-wrap items-center gap-5 mt-[1.4vw]">
                <a
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full font-medium h-[56px] px-7 text-[15px] transition-[transform,box-shadow,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:shadow-[0_16px_32px_-14px_rgba(26,25,22,0.55)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5583B] active:scale-[0.97] bg-[#B5583B] text-[#FBF3E8]"
                  href="#work"
                >
                  <span className="absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 bg-[#1B2140]"></span>
                  <span className="relative block h-[1.3em] overflow-hidden leading-[1.3em]">
                    <span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                      View selected work
                    </span>
                    <span className="absolute left-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                      View selected work
                    </span>
                  </span>
                  <svg aria-hidden="true" className="relative h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-rotate-45" fill="none" viewBox="0 0 16 16">
                    <path d="M2 8h11.5M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5"></path>
                  </svg>
                </a>
                <a className="group inline-flex items-center gap-2 text-[14px] font-medium" href="#contact">
                  <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-[3px] transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-[length:100%_1px]">
                    Start a project
                  </span>
                  <svg aria-hidden="true" className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-rotate-45" fill="none" viewBox="0 0 16 16">
                    <path d="M2 8h11.5M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
