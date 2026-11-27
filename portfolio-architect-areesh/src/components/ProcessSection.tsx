import React, { useState, useEffect, useRef } from 'react';

const steps = [
  {
    num: "01",
    title: "Site & listening",
    duration: "2 weeks",
    img: "/images/canvas_05.png",
    desc: "We walk the ground at sunrise and noon. We measure soil, sun path, prevailing wind and the street rhythm before placing a single wall."
  },
  {
    num: "02",
    title: "Sketch design",
    duration: "3–4 weeks",
    img: "/images/canvas_06.png",
    desc: "Tracing paper models and hand plans. We explore courtyards, thermal mass, and spatial flow until the arrangement feels natural and right."
  },
  {
    num: "03",
    title: "Design development",
    duration: "6 weeks",
    img: "/images/canvas_07.png",
    desc: "Translating hand sketches into detailed architectural drawings, BIM models, structural alignments and material selections."
  },
  {
    num: "04",
    title: "Approvals & documents",
    duration: "8–10 weeks",
    img: "/images/canvas_08.png",
    desc: "Dubai Municipality, Civil Defence, DEWA and master developer authority approvals managed entirely in-house."
  },
  {
    num: "05",
    title: "On site",
    duration: "Until handover",
    img: "/images/canvas_09.png",
    desc: "Weekly site inspections, contractor milestone verification, mock-up reviews and craft quality assurance until the key turns in the door."
  }
];

export const ProcessSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalDist = rect.height - window.innerHeight;
      if (totalDist <= 0) return;
      const scrollPos = -rect.top;
      const progress = Math.min(1, Math.max(0, scrollPos / totalDist));
      const stepIdx = Math.min(4, Math.floor(progress * 5));
      setActiveStep(stepIdx);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleStepClick = (index: number) => {
    setActiveStep(index);
    if (!containerRef.current) return;
    const top = containerRef.current.offsetTop;
    const totalDist = containerRef.current.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: top + totalDist * (index / 4.5),
      behavior: 'smooth'
    });
  };

  return (
    <section className="font-['Geist',system-ui,sans-serif] text-[#1A1916] antialiased" id="process">
      <div ref={containerRef} className="relative h-[500vh] bg-[#1B2140]" style={{ height: "500svh" }}>
        <div className="sticky top-0 h-screen w-full overflow-hidden" style={{ height: "100svh" }}>
          <div className="absolute inset-0">
            <img
              alt={`Areesh Process Stage ${steps[activeStep].num}`}
              className="absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out"
              src={steps[activeStep].img}
            />
          </div>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[30%] bg-[linear-gradient(to_bottom,rgba(27,33,64,0.4),transparent)]"></div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[40%] bg-[linear-gradient(to_top,rgba(27,33,64,0.7),transparent)]"></div>
          
          {/* Active Step Info Overlay Card */}
          <div className="absolute top-[8vw] left-[3vw] max-w-[500px] p-[2vw] rounded-[16px] bg-[#FBF6EE]/90 backdrop-blur-md shadow-xl border border-[#1A1916]/10">
            <span className="font-['Geist_Mono',ui-monospace,monospace] text-[12px] uppercase tracking-[0.14em] text-[#B5583B] font-semibold">
              Stage {steps[activeStep].num} of 05 · {steps[activeStep].duration}
            </span>
            <h3 className="mt-2 text-[32px] font-['Cabinet_Grotesk','Hanken_Grotesk',sans-serif] font-bold text-[#1A1916]">
              {steps[activeStep].title}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#1A1916]/80">
              {steps[activeStep].desc}
            </p>
          </div>

          <ol className="absolute grid grid-cols-5 overflow-hidden rounded-[14px] bg-[#FBF6EE]/90 backdrop-blur-md shadow-[0_20px_50px_-30px_rgba(27,33,64,0.6)] bottom-[2.2vw] left-[3vw] right-[3vw] border border-[#1A1916]/10">
            {steps.map((st, i) => {
              const isActive = activeStep === i;
              return (
                <li key={st.num} className={`relative ${i > 0 ? 'border-l border-[#1A1916]/10' : ''}`}>
                  <span className="absolute inset-x-0 top-0 h-[3px] bg-[#1A1916]/10"></span>
                  <span
                    className={`absolute inset-x-0 top-0 h-[3px] origin-left bg-[#B5583B] transition-transform duration-500 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  ></span>
                  <button
                    onClick={() => handleStepClick(i)}
                    className={`group flex w-full items-center gap-3 text-left transition-colors duration-500 h-[76px] px-[22px] cursor-pointer ${
                      isActive ? 'bg-[#B5583B]/10' : 'hover:bg-[#1A1916]/5'
                    }`}
                    type="button"
                  >
                    <span
                      className={`flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full border font-['Geist_Mono',ui-monospace,monospace] uppercase text-[11px] transition-colors duration-500 ${
                        isActive
                          ? 'border-[#B5583B] bg-[#B5583B] text-[#FBF3E8]'
                          : 'border-[#1A1916]/25 text-[#1A1916]/55 group-hover:border-[#1A1916]'
                      }`}
                    >
                      {st.num}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block truncate text-[15px] font-semibold transition-colors ${
                          isActive ? 'text-[#1A1916]' : 'text-[#1A1916]/70 group-hover:text-[#1A1916]'
                        }`}
                      >
                        {st.title}
                      </span>
                      <span className="block font-['Geist_Mono',ui-monospace,monospace] uppercase text-[10px] tracking-[0.12em] text-[#1A1916]/50">
                        {st.duration}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
