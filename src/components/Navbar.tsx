import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate?: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [time, setTime] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 backdrop-blur-xl bg-black/20 border-b border-white/10">
        <div className="flex items-center gap-3">
          <img
            src="/favicon.ico"
            alt="Logo"
            className="w-8 h-8 rounded-full object-cover"
          />
          <span className="text-[10px] md:text-xs tracking-[0.3em] text-white/70 uppercase font-medium">
            DEVENDER · FULL STACK & AI
          </span>
        </div>

        <ul className="hidden md:flex items-center gap-10 text-xs tracking-widest text-white/70 uppercase">
          <li
            onClick={() => scrollToSection("Home")}
            className="relative hover:text-white transition-colors cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
          >
            Home
          </li>
          <li
            onClick={() => scrollToSection("about")}
            className="relative hover:text-white transition-colors cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
          >
            About
          </li>
          <li
            onClick={() => scrollToSection("showcase")}
            className="relative hover:text-white transition-colors cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
          >
            Projects
          </li>
          <li
            onClick={() => scrollToSection("skills")}
            className="relative hover:text-white transition-colors cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
          >
            Skills
          </li>
          <li
            onClick={() => scrollToSection("contact")}
            className="relative hover:text-white transition-colors cursor-pointer after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
          >
            Contact
          </li>
        </ul>

        <div className="hidden md:block text-[10px] tracking-[0.3em] text-white/70 uppercase font-mono">
          {time}
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white z-50 p-2 focus:outline-none"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center gap-10 text-white uppercase tracking-[0.3em] text-sm md:hidden">
          <div className="absolute top-28 text-center">
            <p className="text-[10px] text-white/40 tracking-[0.3em] mb-2 font-mono">TIME</p>
            <h2 className="text-2xl tracking-widest font-semibold font-mono">{time}</h2>
          </div>
          <button
            onClick={() => scrollToSection("Home")}
            className="relative after:absolute after:left-0 after:-bottom-2 after:h-[1px] after:w-0 after:bg-white after:transition-all hover:after:w-full"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection("about")}
            className="relative after:absolute after:left-0 after:-bottom-2 after:h-[1px] after:w-0 after:bg-white after:transition-all hover:after:w-full"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection("showcase")}
            className="relative after:absolute after:left-0 after:-bottom-2 after:h-[1px] after:w-0 after:bg-white after:transition-all hover:after:w-full"
          >
            Projects
          </button>
          <button
            onClick={() => scrollToSection("skills")}
            className="relative after:absolute after:left-0 after:-bottom-2 after:h-[1px] after:w-0 after:bg-white after:transition-all hover:after:w-full"
          >
            Skills
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="relative after:absolute after:left-0 after:-bottom-2 after:h-[1px] after:w-0 after:bg-white after:transition-all hover:after:w-full"
          >
            Contact
          </button>
        </div>
      )}
    </>
  );
};
