import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Moon, Plus, Sun, X } from 'lucide-react';

const MEDIA = {
  bgVideo: 'https://framerusercontent.com/assets/GUUOvL3dYy8fc7wqVinduFXYY.mp4',
  logo: 'https://framerusercontent.com/images/xMnEDgFA63JGHNImlFJKdPY2Uo.svg',
  portrait: 'https://framerusercontent.com/images/dNDMzpX30ivOv0M8UdlI7RfC0.png',
  journal: [
    'https://framerusercontent.com/images/7yaapI7A1xMd2fyknMzfVomFis.png',
    'https://framerusercontent.com/images/C28A47D3TMdq4FLywTeps8DGTpM.png',
    'https://framerusercontent.com/images/dFJFHt542RSLYLbhjmyY4WUY.png',
  ],
  stack: [
    { name: 'Framer', src: 'https://framerusercontent.com/images/wTPNJZHVOTzesc7nuszmS3MQp4.svg' },
    { name: 'Figma', src: 'https://framerusercontent.com/images/yKGMoEsjtWSQfob5q2fM8k6seY8.png' },
    { name: 'Photoshop', src: 'https://framerusercontent.com/images/OizrS9WMJN7LHizImF0lP7SY1s.png' },
    { name: 'Webflow', src: 'https://framerusercontent.com/images/HM8nY6xykitCQC75NSvqb1zfso.png' },
    { name: 'Slack', src: 'https://framerusercontent.com/images/2guWfERuc5FrG9s1xobtH7wO8U.png' },
    { name: 'Notion', src: 'https://framerusercontent.com/images/cQXypJHtlJ5R9vXTiouKbI5Ppok.png' },
    { name: 'Claude', src: 'https://framerusercontent.com/images/vAN9wGygJEme3Pn8tWsGUispxMg.png' },
  ],
};

type ModalKind = null | 'contact' | 'works' | 'about' | 'journal' | 'resources';

function CircleArrow({ light }: { light: boolean }) {
  return (
    <span
      className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 group-hover:scale-110 group-hover:rotate-45 ${
        light
          ? 'border-black/15 bg-black/5 text-black group-hover:bg-black group-hover:text-white'
          : 'border-white/15 bg-white/10 text-white group-hover:bg-white group-hover:text-black'
      }`}
    >
      <ArrowUpRight className="h-4 w-4" />
    </span>
  );
}

const cardMotion = (delay: number) => ({
  initial: { opacity: 0, y: 16, scale: 0.985 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function App() {
  const [light, setLight] = useState(false);
  const [modal, setModal] = useState<ModalKind>(null);
  const [now, setNow] = useState(() => new Date());
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const dayStr = now.toLocaleDateString('en-US', { weekday: 'long' });
  const timeStr = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  const cardBase = light
    ? 'bg-[#f3f3f3]/75 border-black/12 text-black'
    : 'bg-black/45 border-white/14 text-white';

  const mutedText = light ? 'text-black/60' : 'text-white/60';

  return (
    <div
      className={`relative min-h-screen lg:h-screen w-full overflow-x-hidden lg:overflow-hidden transition-colors duration-500 ${
        light ? 'bg-[#f3f3f3] text-black' : 'bg-black text-white'
      }`}
    >
      {/* Background 3D Shader Video */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <video
          src={MEDIA.bgVideo}
          autoPlay
          loop
          muted
          playsInline
          className={`h-full w-full object-cover transition-all duration-700 ${
            light ? 'opacity-25 invert' : 'opacity-85'
          }`}
        />
        <div
          className={`absolute inset-0 transition-colors duration-500 ${
            light ? 'bg-[#f3f3f3]/45' : 'bg-black/25'
          }`}
        />
      </div>

      {/* Main Bento Grid */}
      <main className="relative z-10 mx-auto h-full max-w-[1480px] p-3 md:p-4 grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)_minmax(0,0.42fr)] gap-2.5">
        {/* TOP ROW: Left Hero Card (6 cols) */}
        <motion.section
          {...cardMotion(0.05)}
          className={`lg:col-span-6 rounded-2xl border backdrop-blur-2xl p-6 md:p-7 flex flex-col justify-between min-h-[380px] lg:min-h-0 ${cardBase}`}
        >
          {/* Header inside Hero Card */}
          <div className="flex items-start justify-between">
            <a href="#top" className="block w-9 h-9">
              <img
                src={MEDIA.logo}
                alt="Porteix Logo"
                className={`h-full w-full object-contain transition-all ${
                  light ? '' : 'invert'
                }`}
              />
            </a>
            <div className="text-right leading-tight">
              <div className={`text-xs ${mutedText}`}>{dayStr}</div>
              <div className="text-xl md:text-2xl font-medium tracking-tight">{timeStr}</div>
            </div>
          </div>

          {/* Center Headline */}
          <div className="my-8 lg:my-0 space-y-1.5">
            <h1 className="text-xl sm:text-2xl md:text-[1.65rem] font-normal tracking-tight leading-snug">
              HELLO: I&apos;M HENRY <span className="animate-wave">👋</span>
            </h1>
            <h1 className="text-xl sm:text-2xl md:text-[1.65rem] font-normal tracking-tight leading-snug">
              PRODUCT + FRAMER DESIGNER
            </h1>
            <h1 className="text-xl sm:text-2xl md:text-[1.65rem] font-normal tracking-tight leading-snug">
              &amp; DEVELOPER ✨ PROBABLY.
            </h1>
          </div>

          {/* Bottom Social Links */}
          <div className="grid grid-cols-2 max-w-xs gap-y-2 text-xs">
            <a
              href="https://www.behance.net/"
              target="_blank"
              rel="noreferrer"
              className="hover:underline underline-offset-4"
            >
              BEHANCE
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:underline underline-offset-4"
            >
              LinkedIn
            </a>
            <a
              href="https://dribbble.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:underline underline-offset-4"
            >
              DRIBBBLE
            </a>
            <a
              href="https://x.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:underline underline-offset-4"
            >
              X (Twitter)
            </a>
            <a
              href="mailto:hello.kitifystudio@gmail.com"
              className="hover:underline underline-offset-4"
            >
              Email
            </a>
          </div>
        </motion.section>

        {/* TOP ROW: Middle Column (4 cols) -> Portrait + Say Hello */}
        <div className="lg:col-span-4 grid grid-rows-[1.35fr_0.85fr] gap-2.5 min-h-[420px] lg:min-h-0">
          <motion.div
            {...cardMotion(0.12)}
            className={`relative overflow-hidden rounded-2xl border backdrop-blur-2xl ${cardBase}`}
          >
            <img
              src={MEDIA.portrait}
              alt="Henry Portrait"
              className="h-full w-full object-cover object-top"
            />
          </motion.div>

          <motion.button
            {...cardMotion(0.18)}
            type="button"
            onClick={() => setModal('contact')}
            className={`group relative rounded-2xl border backdrop-blur-2xl p-6 text-left flex flex-col justify-between transition-colors ${cardBase}`}
          >
            <div className={`text-xs ${mutedText}`}>Say Hello 👋</div>
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-lg md:text-xl font-normal tracking-tight">
                LET&apos;S WORK TOGETHER
              </h2>
              <CircleArrow light={light} />
            </div>
          </motion.button>
        </div>

        {/* TOP ROW: Right Column (2 cols) -> Status, Theme Toggle, Works, About */}
        <div className="lg:col-span-2 grid grid-cols-2 lg:grid-cols-1 lg:grid-rows-[0.7fr_1fr_0.9fr_0.9fr] gap-2.5">
          {/* Status */}
          <motion.div
            {...cardMotion(0.22)}
            onClick={() => setModal('contact')}
            className={`cursor-pointer rounded-2xl border backdrop-blur-2xl p-4 flex flex-col justify-between ${cardBase}`}
          >
            <div className="flex items-center justify-between">
              <span className={`text-xs ${mutedText}`}>Status</span>
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full border ${
                  light ? 'border-black/15 bg-black/5' : 'border-white/15 bg-white/10'
                }`}
              >
                <Plus className="h-3.5 w-3.5" />
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="h-2 w-2 rounded-full bg-[#90eb74] animate-pulse" />
              <span>Available</span>
            </div>
          </motion.div>

          {/* Theme Switcher */}
          <motion.div
            {...cardMotion(0.26)}
            onClick={() => setLight((v) => !v)}
            className={`cursor-pointer rounded-2xl border backdrop-blur-2xl p-4 flex flex-col justify-between ${cardBase}`}
          >
            <div
              className={`relative inline-flex h-8 w-14 items-center rounded-full p-1 transition-colors ${
                light ? 'bg-black/15' : 'bg-white'
              }`}
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full transition-transform duration-300 ${
                  light ? 'translate-x-6 bg-white text-black' : 'translate-x-0 bg-black text-white'
                }`}
              >
                {light ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              </span>
            </div>
            <p className="text-[11px] uppercase tracking-wide leading-snug">
              {light ? 'SWITCH TO DARK MODE.' : 'SWITCH TO LIGHT MODE.'}
            </p>
          </motion.div>

          {/* Works */}
          <motion.button
            {...cardMotion(0.3)}
            type="button"
            onClick={() => setModal('works')}
            className={`group rounded-2xl border backdrop-blur-2xl p-4 text-left flex flex-col justify-between ${cardBase}`}
          >
            <span className={`text-xs ${mutedText}`}>Works</span>
            <div className="flex items-end justify-between gap-2">
              <h2 className="text-base font-normal leading-tight">VIEW MY WORK</h2>
              <CircleArrow light={light} />
            </div>
          </motion.button>

          {/* About */}
          <motion.button
            {...cardMotion(0.34)}
            type="button"
            onClick={() => setModal('about')}
            className={`group rounded-2xl border backdrop-blur-2xl p-4 text-left flex flex-col justify-between ${cardBase}`}
          >
            <span className={`text-xs ${mutedText}`}>About</span>
            <div className="flex justify-end">
              <CircleArrow light={light} />
            </div>
          </motion.button>
        </div>

        {/* BOTTOM ROW: Journal (4 cols) */}
        <motion.button
          {...cardMotion(0.38)}
          type="button"
          onClick={() => setModal('journal')}
          className={`group lg:col-span-4 rounded-2xl border backdrop-blur-2xl p-5 text-left flex flex-col justify-between gap-3 ${cardBase}`}
        >
          <div className="flex items-start justify-between w-full">
            <div>
              <p className={`text-xs mb-1 ${mutedText}`}>Journal</p>
              <h2 className="text-base md:text-lg font-normal leading-snug">
                THOUGHTS,
                <br />
                TUTORIALS &amp; PROCESS.
              </h2>
            </div>
            <CircleArrow light={light} />
          </div>

          <div className="grid grid-cols-3 gap-2 w-full">
            {MEDIA.journal.map((src, i) => (
              <div key={i} className="overflow-hidden rounded-lg aspect-[5/3.6] bg-white/5">
                <img
                  src={src}
                  alt={`Journal ${i + 1}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </motion.button>

        {/* BOTTOM ROW: Resources (4 cols) */}
        <motion.button
          {...cardMotion(0.42)}
          type="button"
          onClick={() => setModal('resources')}
          className={`group lg:col-span-4 rounded-2xl border backdrop-blur-2xl p-5 text-left flex flex-col justify-between min-h-[150px] lg:min-h-0 ${cardBase}`}
        >
          <div>
            <p className={`text-xs mb-1 ${mutedText}`}>Resources</p>
            <h2 className="text-base md:text-lg font-normal">FREE UI RESOURCES</h2>
          </div>
          <div className="flex justify-end w-full">
            <CircleArrow light={light} />
          </div>
        </motion.button>

        {/* BOTTOM ROW: Tools I Use / Infinite Marquee (4 cols) */}
        <motion.section
          {...cardMotion(0.46)}
          className={`lg:col-span-4 rounded-2xl border backdrop-blur-2xl p-5 flex flex-col justify-between overflow-hidden min-h-[160px] lg:min-h-0 ${cardBase}`}
        >
          <div>
            <p className={`text-xs mb-1 ${mutedText}`}>Tools I Use</p>
            <h2 className="text-base md:text-lg font-normal">MY DAILY STACK</h2>
          </div>

          <div className="relative w-full overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div className="animate-marquee gap-2.5">
              {[...MEDIA.stack, ...MEDIA.stack].map((tool, idx) => (
                <div
                  key={`${tool.name}-${idx}`}
                  className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border p-3 ${
                    light ? 'border-black/10 bg-black/5' : 'border-white/10 bg-[#141414]/90'
                  }`}
                >
                  <img
                    src={tool.src}
                    alt={tool.name}
                    className="h-full w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      </main>

      {/* Interactive Modal Drawer */}
      <AnimatePresence>
        {modal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-lg rounded-2xl border p-6 md:p-8 ${
                light
                  ? 'bg-[#f3f3f3] border-black/15 text-black'
                  : 'bg-[#0e0e0e] border-white/15 text-white'
              }`}
            >
              <button
                type="button"
                onClick={() => setModal(null)}
                className="absolute right-4 top-4 rounded-full p-2 opacity-70 hover:opacity-100"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>

              {modal === 'contact' && (
                <div className="space-y-4">
                  <p className={`text-xs ${mutedText}`}>Say Hello 👋</p>
                  <h3 className="text-xl font-medium">LET&apos;S WORK TOGETHER</h3>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSent(true);
                      setTimeout(() => {
                        setSent(false);
                        setModal(null);
                      }, 1500);
                    }}
                    className="space-y-3"
                  >
                    <input
                      type="text"
                      required
                      placeholder="YOUR NAME"
                      className={`w-full rounded-xl border px-4 py-3 text-xs focus:outline-none ${
                        light
                          ? 'border-black/15 bg-white text-black'
                          : 'border-white/15 bg-white/5 text-white'
                      }`}
                    />
                    <input
                      type="email"
                      required
                      placeholder="EMAIL ADDRESS"
                      className={`w-full rounded-xl border px-4 py-3 text-xs focus:outline-none ${
                        light
                          ? 'border-black/15 bg-white text-black'
                          : 'border-white/15 bg-white/5 text-white'
                      }`}
                    />
                    <textarea
                      rows={3}
                      required
                      placeholder="PROJECT BRIEF..."
                      className={`w-full rounded-xl border px-4 py-3 text-xs focus:outline-none resize-none ${
                        light
                          ? 'border-black/15 bg-white text-black'
                          : 'border-white/15 bg-white/5 text-white'
                      }`}
                    />
                    <button
                      type="submit"
                      className={`w-full rounded-xl py-3 text-xs font-medium uppercase transition-colors ${
                        light
                          ? 'bg-black text-white hover:bg-black/85'
                          : 'bg-white text-black hover:bg-white/90'
                      }`}
                    >
                      {sent ? 'MESSAGE SENT ✓' : 'SEND MESSAGE ↗'}
                    </button>
                  </form>
                </div>
              )}

              {modal === 'works' && (
                <div className="space-y-4">
                  <p className={`text-xs ${mutedText}`}>Works</p>
                  <h3 className="text-xl font-medium">SELECTED PROJECTS</h3>
                  <div className="space-y-2.5 text-xs">
                    {[
                      { title: 'KINETIC OS — Spatial UI System', year: '2025' },
                      { title: 'AURA — AI Audio Workstation', year: '2025' },
                      { title: 'VERGE — WebGL Design System', year: '2024' },
                    ].map((w) => (
                      <div
                        key={w.title}
                        className={`flex items-center justify-between rounded-xl border p-4 ${
                          light ? 'border-black/10 bg-black/5' : 'border-white/10 bg-white/5'
                        }`}
                      >
                        <span>{w.title}</span>
                        <span className={mutedText}>{w.year}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {modal === 'about' && (
                <div className="space-y-3">
                  <p className={`text-xs ${mutedText}`}>About</p>
                  <h3 className="text-xl font-medium">HENRY — PRODUCT &amp; FRAMER DESIGNER</h3>
                  <p className={`text-xs leading-relaxed ${mutedText}`}>
                    Crafting expressive digital products, interactive Framer templates, and design
                    systems with a focus on tactile motion and clarity.
                  </p>
                </div>
              )}

              {modal === 'journal' && (
                <div className="space-y-4">
                  <p className={`text-xs ${mutedText}`}>Journal</p>
                  <h3 className="text-xl font-medium">THOUGHTS, TUTORIALS &amp; PROCESS.</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {MEDIA.journal.map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt={`Article ${i + 1}`}
                        className="rounded-xl aspect-[5/4] object-cover"
                      />
                    ))}
                  </div>
                </div>
              )}

              {modal === 'resources' && (
                <div className="space-y-3">
                  <p className={`text-xs ${mutedText}`}>Resources</p>
                  <h3 className="text-xl font-medium">FREE UI RESOURCES</h3>
                  <p className={`text-xs leading-relaxed ${mutedText}`}>
                    Curated Framer components, bento grid kits, and motion presets ready to remix.
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
