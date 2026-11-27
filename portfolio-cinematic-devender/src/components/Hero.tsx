import React, { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';

export const Hero: React.FC = () => {
  const targetName = "DEVENDER";
  const [typedName, setTypedName] = useState("");
  const [gradientIdx, setGradientIdx] = useState(0);

  const gradientStyles = [
    "bg-gradient-to-b from-white via-gray-200 via-gray-500 to-black text-transparent bg-clip-text",
    "text-white",
    "bg-gradient-to-b from-black via-gray-500 via-gray-200 to-white text-transparent bg-clip-text"
  ];

  useEffect(() => {
    setTypedName("");
    let charIdx = 0;
    function typeChar() {
      setTypedName(targetName.slice(0, charIdx + 1));
      charIdx++;
      if (charIdx < targetName.length) {
        setTimeout(typeChar, 200);
      }
    }
    typeChar();
  }, []);

  return (
    <section id="Home" className="relative w-full h-screen min-h-[640px] overflow-hidden bg-black select-none">
      {/* Background Hero Eye */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img
          src="/assets/hero-eye-DHo_gvel.png"
          alt="Hero"
          className="h-[90%] w-[90%] object-contain object-center opacity-70"
        />
      </div>

      <div className="relative z-10 w-full h-full flex flex-col justify-between px-6 md:px-12 pt-24 pb-10">
        {/* Main Name */}
        <h1
          onClick={() => setGradientIdx((prev) => (prev + 1) % gradientStyles.length)}
          className={`font-display uppercase leading-[0.85] tracking-[-0.03em] text-[20vw] md:text-[13vw] lg:text-[11rem] cursor-pointer transition-all duration-300 ${gradientStyles[gradientIdx]}`}
        >
          {typedName || "\u00A0"}
        </h1>

        {/* Top-Right Tagline with Shimmer */}
        <p
          className="md:absolute md:top-28 md:right-12 mt-4 md:mt-0 text-right text-3xl md:text-4xl lg:text-5xl leading-[1.05] max-w-md font-bold tracking-wide text-transparent bg-clip-text bg-[length:200%_auto] bg-gradient-to-r from-white via-white/60 to-white animate-shine"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          Building
          <br />
          Products That
          <br />
          Solve Business
          <br />
          Problems.
        </p>

        {/* Bottom Details & Live Button */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mt-auto">
          <p
            className="relative text-sm sm:text-base lg:text-xl leading-relaxed max-w-md font-medium tracking-wide text-transparent bg-clip-text bg-[length:200%_auto] bg-gradient-to-r from-white via-white/60 to-white animate-shine"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Full-Stack Developer & UI/UX Product Builder {" "}
            <br />
            <em className="not-italic text-white">
              Transforming ideas into production-ready web & AI apps.
            </em>
          </p>

          <a
            href="https://devendhargopagoni.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="inline-flex items-center gap-3 border border-white/20 text-white px-6 py-3 text-xs tracking-[0.25em] uppercase font-semibold hover:bg-white hover:text-black transition-all duration-300 rounded-full cursor-pointer shadow-lg hover:scale-105">
              <span>LIVE PORTFOLIO</span>
              <ArrowUpRight size={16} />
            </button>
          </a>
        </div>
      </div>
    </section>
  );
};
