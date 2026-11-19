import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BadgeCard } from './BadgeCard';

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.4 });
  const [showCard, setShowCard] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const navigate = useNavigate();

  const techBadges = [
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Supabase",
    "Tailwind CSS",
    "OpenAI AI Agents",
    "PostgreSQL"
  ];

  useEffect(() => {
    if (isNavigating) {
      const timer = setTimeout(() => {
        navigate("/about");
      }, 1800);
      return () => clearTimeout(timer);
    }
  }, [isNavigating, navigate]);

  return (
    <motion.section
      ref={sectionRef}
      id="frontend"
      initial={{ x: 0, scale: 1, opacity: 1, filter: "blur(0px)" }}
      animate={
        isNavigating
          ? { x: "-40vw", scale: 0.92, opacity: 0, filter: "blur(8px)" }
          : { x: 0, scale: 1, opacity: 1, filter: "blur(0px)" }
      }
      transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full min-h-screen bg-black text-white overflow-hidden flex items-start px-6 md:px-20 pt-16 md:pt-28 select-none"
    >
      <div className="relative z-10 max-w-2xl">
        {/* Availability Badge */}
        <div className="flex items-center mb-6">
          <motion.span
            animate={{ width: ["0ch", "32ch", "32ch", "0ch"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", times: [0, 0.3, 0.8, 1] }}
            className="inline-block overflow-hidden whitespace-nowrap text-[11px] tracking-[0.3em] uppercase text-white/60 font-mono"
          >
            ✦ Available for work
          </motion.span>
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="text-white/60 font-mono ml-[2px]"
          >
            |
          </motion.span>
        </div>

        {/* Headings */}
        <div>
          <motion.h1
            initial={{ opacity: 0, scale: 0.85, y: 50 }}
            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.85, y: 50 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-extrabold leading-[1.05] tracking-tight text-white text-[clamp(48px,8vw,100px)]"
          >
            Full-Stack
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, x: -80, rotate: -4 }}
            animate={isInView ? { opacity: 1, x: 0, rotate: 0 } : { opacity: 0, x: -80, rotate: -4 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-extrabold leading-[1.05] tracking-tight text-white/70 text-[clamp(48px,8vw,100px)] mb-6"
          >
            & UI/UX Builder
          </motion.h1>
        </div>

        {/* Bio */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="relative text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl font-medium tracking-wide text-transparent bg-clip-text bg-[length:200%_auto] bg-gradient-to-r from-white via-white/70 to-white animate-shine"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          Hi, I'm <strong className="text-white font-bold">Devender</strong>. I specialize in designing and developing premium websites, SaaS platforms, AI-powered applications, dashboards, and modern digital experiences that solve real business problems.
        </motion.p>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-6 flex flex-wrap gap-3 max-w-xl"
        >
          {techBadges.map((badge) => (
            <div
              key={badge}
              className="relative group px-4 py-2 rounded-2xl text-xs font-medium text-white/90 bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden transition-all duration-300"
            >
              <span className="absolute inset-0 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 bg-gradient-to-r from-white/20 via-white/10 to-transparent" />
              <span className="absolute inset-0 rounded-2xl border border-white/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative z-10">{badge}</span>
            </div>
          ))}
        </motion.div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col [@media(min-width:540px)]:flex-row items-start md:items-center gap-4">
          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.9 }}
            onClick={() => setShowCard((prev) => !prev)}
            className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3 text-xs tracking-[0.25em] uppercase font-semibold hover:bg-white hover:text-black transition-all duration-200 rounded-full relative z-20 cursor-pointer"
          >
            {showCard ? "Hide Card" : "Show Card"}
          </motion.button>

          <motion.button
            initial={{ opacity: 0, x: 80 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.1, delay: 1.4 }}
            onClick={() => setIsNavigating(true)}
            className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3 text-xs uppercase font-bold hover:bg-white hover:text-black rounded-full transition cursor-pointer"
          >
            About Me
          </motion.button>
        </div>
      </div>

      {/* Hanging Badge Card */}
      <AnimatePresence>
        {showCard && (
          <motion.div
            initial={{ y: "-100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 z-30 pointer-events-auto"
          >
            <BadgeCard />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};
