import { useEffect, useRef, useState } from 'react';
import {
  ABOUT_HTML,
  MANIFESTO_HTML,
  SERVICES_HTML,
  SIGNATURE_HTML,
  WORK_HTML,
} from './data/dgSections';
import { CASES, type CaseStudy } from './data/dgData';

function SwapText({ text }: { text: string }) {
  return (
    <span data-swap="" data-swap-done="1">
      <span className="sr-only">{text}</span>
      <span className="swap" aria-hidden="true">
        {text.split('').map((ch, i) => (
          <span key={i} className="ls" style={{ ['--i' as string]: i }}>
            <span className="ls-f">{ch === ' ' ? '\u00A0' : ch}</span>
            <span className="ls-b">{ch === ' ' ? '\u00A0' : ch}</span>
          </span>
        ))}
      </span>
    </span>
  );
}

const FLOAT_CARDS = [
  { name: 'ChatGPT', num: '01', total: '01/11', left: '15.5vw', top: '26vh', rot: '-6deg' },
  { name: 'Claude', num: '02', total: '02/11', left: '21vw', top: '31vh', rot: '4deg' },
  { name: 'Figma', num: '03', total: '03/11', left: '29.5vw', top: '19vh', rot: '-4deg' },
  { name: 'Adobe', num: '07', total: '07/11', left: '39vw', top: '22vh', rot: '0deg' },
  { name: 'Meta', num: '08', total: '08/11', left: '62vw', top: '16vh', rot: '5deg' },
  { name: 'Webflow', num: '10', total: '10/11', left: '77vw', top: '11vh', rot: '8deg' },
];

export function App() {
  const [soundOn, setSoundOn] = useState(false);
  const [focusIdx, setFocusIdx] = useState(0);
  const [filmOpen, setFilmOpen] = useState(false);
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [scrollP, setScrollP] = useState(0);
  const [hp, setHp] = useState(0);
  const [dp, setDp] = useState(0);
  const [chapter, setChapter] = useState({ num: '02', name: 'IDENTITY', tc: '00:00:01:51' });
  const [cursor, setCursor] = useState({ x: 720, y: 450, visible: false });
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const tfRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [tfBox, setTfBox] = useState({ left: 0, width: 131, height: 17 });
  const stageRef = useRef<HTMLElement | null>(null);

  // Cycle TrueFocus bracket across Brand identity / Motion & film / AI content
  useEffect(() => {
    const id = setInterval(() => {
      setFocusIdx((i) => (i + 1) % 3);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const el = tfRefs.current[focusIdx];
    if (el) {
      setTfBox({
        left: el.offsetLeft,
        width: el.offsetWidth,
        height: el.offsetHeight,
      });
    }
  }, [focusIdx]);

  // Scroll-driven HUD + Stage progress (--hp, --dp)
  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollP(p);

      // Stage section progress
      const st = stageRef.current;
      if (st) {
        const rect = st.getBoundingClientRect();
        const total = Math.max(1, st.offsetHeight - window.innerHeight);
        const sp = Math.min(1, Math.max(0, -rect.top / total));
        setHp(sp);
        setDp(Math.min(1, Math.max(0, (sp - 0.12) / 0.65)));
      }

      const sec = p * 18.197;
      const ss = String(Math.floor(sec)).padStart(2, '0');
      const ff = String(Math.floor((sec % 1) * 60)).padStart(2, '0');
      const tc = `00:00:${ss}:${ff}`;

      if (p < 0.18) setChapter({ num: '02', name: 'IDENTITY', tc });
      else if (p < 0.55) setChapter({ num: '04', name: 'WORK', tc });
      else if (p < 0.7) setChapter({ num: '05', name: 'MANIFESTO', tc });
      else if (p < 0.84) setChapter({ num: '06', name: 'SERVICES', tc });
      else if (p < 0.93) setChapter({ num: '07', name: 'ABOUT', tc });
      else setChapter({ num: '08', name: 'CONTACT', tc });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mouse cursor & hero card parallax
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      setCursor({ x: Math.round(e.clientX), y: Math.round(e.clientY), visible: true });
      setParallax({
        x: (e.clientX / window.innerWidth - 0.5) * 24,
        y: (e.clientY / window.innerHeight - 0.5) * 16,
      });
    };
    const onLeave = () => setCursor((c) => ({ ...c, visible: false }));
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // Delegate clicks inside extracted sections (film, case study cards, email copy)
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('.js-film')) {
        e.preventDefault();
        setFilmOpen(true);
        return;
      }
      const card = target.closest('.wk-card, [data-case]');
      if (card) {
        const id = card.getAttribute('data-case') || card.id;
        const found = CASES.find((c) => c.id === id);
        if (found) {
          e.preventDefault();
          setSelectedCase(found);
          return;
        }
      }
      const copyBtn = target.closest('.sig-copy, [data-copy-email]');
      if (copyBtn) {
        navigator.clipboard?.writeText('info@diegogomes.nl');
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <>
      {/* HUD Frame & Rulers */}
      <div className="hud" aria-hidden="true">
        <div className="hud-frame" />
        <div className="hud-ruler hud-ruler--top" />
        <div className="hud-ruler hud-ruler--left" />
        <span className="hud-cross" style={{ ['--x' as string]: 0, ['--y' as string]: 0 }} />
        <span className="hud-cross" style={{ ['--x' as string]: 1, ['--y' as string]: 0 }} />
        <span className="hud-cross" style={{ ['--x' as string]: 0, ['--y' as string]: 1 }} />
        <span className="hud-cross" style={{ ['--x' as string]: 1, ['--y' as string]: 1 }} />
      </div>

      {/* Fixed Navigation */}
      <header className="nav" id="nav">
        <a className="nav-logo" href="#top" aria-label="Diego Gomes, back to the top">
          <span className="nav-mark" aria-hidden="true">
            DG<i className="sq" />
          </span>
        </a>
        <nav className="nav-links mono" aria-label="Main">
          <a href="#work" className="swap-host" aria-current={chapter.num === '04'}>
            <SwapText text="Work" />
          </a>
          <a href="#services" className="swap-host" aria-current={chapter.num === '06'}>
            <SwapText text="Services" />
          </a>
          <a href="#positioning" className="swap-host" aria-current={chapter.num === '07'}>
            <SwapText text="About" />
          </a>
          <a href="#signature" className="swap-host" aria-current={chapter.num === '08'}>
            <SwapText text="Contact" />
          </a>
        </nav>
        <div className="nav-tools">
          <button
            className="nav-film mono js-film swap-host"
            type="button"
            onClick={() => setFilmOpen(true)}
            aria-label="Watch the brand film"
          >
            <i className="play" aria-hidden="true" />
            <SwapText text="Film" />
          </button>
          <button
            className="hud-sound sound-toggle mono"
            type="button"
            aria-pressed={soundOn}
            onClick={() => setSoundOn((v) => !v)}
          >
            <span className="hs-bars" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="hs-label">{soundOn ? 'Sound on' : 'Sound off'}</span>
          </button>
        </div>
      </header>

      {/* Bottom HUD */}
      <div className="hud-bottom" aria-hidden="true">
        <span className="hud-tc">{chapter.tc}</span>
        <span className="hud-chapter">
          <span className="hud-chapter-num">{chapter.num}</span> / 08 —{' '}
          <span className="hud-chapter-name">{chapter.name}</span>
        </span>
        <span className="hud-geo">AMS 52.37N 4.89E</span>
        <span className="hud-bar">
          <i style={{ transform: `scaleX(${Math.max(0.08, scrollP).toFixed(4)})` }} />
        </span>
      </div>

      {/* Custom Architectural Cursor */}
      <div
        className="cursor"
        aria-hidden="true"
        style={{
          opacity: cursor.visible ? 1 : 0,
          transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)`,
        }}
      >
        <i className="cursor-x" />
        <span className="cursor-tag">
          X {String(cursor.x).padStart(4, '0')} Y {String(cursor.y).padStart(4, '0')}
        </span>
      </div>

      {/* Main Content */}
      <main id="top">
        {/* Hero & Discipline Stage */}
        <section
          ref={stageRef}
          className={`chapter chapter--stage ${hp > 0.16 ? 'is-past-hero' : ''}`}
          id="identity"
          data-ch="02"
          data-name="IDENTITY"
          aria-labelledby="h-identity"
        >
          <div className="pin">
            <h1 className="sr-only" id="h-identity">
              Diego Gomes, next gen creative and AI designer in Amsterdam
            </h1>

            {/* Exact Silhouette + Inverted Type */}
            <div className="stage-fallback" aria-hidden="true">
              <div className="fb-sil" />
              <div className="fb-type">
                <span className="fb-im">I’M</span>
                <span className="fb-name">DIEGO GOMES</span>
              </div>
              <div className="fb-type fb-type--ink">
                <span className="fb-im">I’M</span>
                <span className="fb-name">DIEGO GOMES</span>
              </div>
            </div>

            {/* Floating 3D Tool Cards */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                zIndex: 1,
                opacity: Math.max(0, 1 - hp * 5),
                transform: `translate3d(${-parallax.x * 0.5}px, ${-parallax.y * 0.5}px, 0)`,
                transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {FLOAT_CARDS.map((c) => (
                <div
                  key={c.name}
                  style={{
                    position: 'absolute',
                    left: c.left,
                    top: c.top,
                    width: 'clamp(74px, 6.2vw, 108px)',
                    padding: '10px 10px 8px',
                    background: 'rgba(14, 11, 24, 0.88)',
                    border: '1px solid rgba(237, 236, 241, 0.16)',
                    transform: `rotate(${c.rot})`,
                    backdropFilter: 'blur(8px)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.45)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '8px',
                      fontFamily: 'var(--f-mono)',
                      color: 'rgba(237,236,241,0.45)',
                      marginBottom: '12px',
                    }}
                  >
                    <span>FIG. {c.num}</span>
                    <span
                      style={{
                        width: '4px',
                        height: '4px',
                        background: 'var(--lavender)',
                        display: 'inline-block',
                      }}
                    />
                  </div>
                  <div
                    style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      textAlign: 'center',
                      color: '#EDECF1',
                      marginBottom: '10px',
                    }}
                  >
                    {c.name}
                  </div>
                  <div
                    style={{
                      fontSize: '8px',
                      fontFamily: 'var(--f-mono)',
                      textAlign: 'right',
                      color: 'rgba(237,236,241,0.4)',
                    }}
                  >
                    {c.total}
                  </div>
                </div>
              ))}
            </div>

            {/* Hero UI */}
            <div className="hero-ui" style={{ ['--hp' as string]: hp.toFixed(4) }}>
              <p className="hero-sub mono tf" data-truefocus="">
                {['Brand identity', 'Motion & film', 'AI content'].map((label, idx) => (
                  <span
                    key={label}
                    ref={(el) => {
                      tfRefs.current[idx] = el;
                    }}
                    className={focusIdx === idx ? 'is-focus' : ''}
                    onClick={() => setFocusIdx(idx)}
                    style={{ cursor: 'pointer', pointerEvents: 'auto' }}
                  >
                    {label}
                  </span>
                ))}
                <span
                  className="tf-frame"
                  aria-hidden="true"
                  style={{
                    height: `${tfBox.height}px`,
                    width: `${tfBox.width}px`,
                    transform: `translate(${tfBox.left}px, 0px)`,
                    transition: 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), width 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <i className="tf-c tf-tl" />
                  <i className="tf-c tf-tr" />
                  <i className="tf-c tf-bl" />
                  <i className="tf-c tf-br" />
                </span>
              </p>

              <div className="hero-foot">
                <p className="hero-intro">
                  I design brands, films and content
                  <br />
                  with human taste, at AI speed.
                </p>
                <div className="hero-ctas">
                  <a className="btn btn--solid swap-host" href="#work">
                    <span className="btn-t">
                      <SwapText text="See the work" />
                    </span>
                    <i className="btn-i" aria-hidden="true">
                      ↓
                    </i>
                  </a>
                  <button
                    className="btn btn--ghost js-film swap-host"
                    type="button"
                    onClick={() => setFilmOpen(true)}
                  >
                    <i className="play" aria-hidden="true" />
                    <span className="btn-t">
                      <SwapText text="Watch the film" />
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Light Inversion Discipline Section */}
            <div
              className={`discipline ${dp > 0.05 ? 'is-on' : ''}`}
              id="discipline"
              role="group"
              aria-labelledby="h-discipline"
              style={{ ['--dp' as string]: dp.toFixed(4) }}
            >
              <h2 className="sr-only" id="h-discipline">
                AI designer
              </h2>
              <p className="discipline-lede">
                Designed by eye.
                <br />
                Scaled with AI.
              </p>
              <ul className="discipline-tags mono">
                <li style={{ ['--i' as string]: 0 }}>
                  <i />
                  AI content
                </li>
                <li style={{ ['--i' as string]: 1 }}>
                  <i />
                  Motion design
                </li>
                <li style={{ ['--i' as string]: 2 }}>
                  <i />
                  Graphic design
                </li>
                <li style={{ ['--i' as string]: 3 }}>
                  <i />
                  AI video
                </li>
                <li style={{ ['--i' as string]: 4 }}>
                  <i />
                  Paid social creatives
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Exact Extracted Sections: Work, Manifesto, Services, About, Contact */}
        <div dangerouslySetInnerHTML={{ __html: WORK_HTML }} />
        <div dangerouslySetInnerHTML={{ __html: MANIFESTO_HTML }} />
        <div dangerouslySetInnerHTML={{ __html: SERVICES_HTML }} />
        <div dangerouslySetInnerHTML={{ __html: ABOUT_HTML }} />
        <div dangerouslySetInnerHTML={{ __html: SIGNATURE_HTML }} />
      </main>

      {/* Case Study Modal */}
      {selectedCase && (
        <div
          onClick={() => setSelectedCase(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 90,
            background: 'rgba(4, 3, 6, 0.86)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '780px',
              background: '#140C23',
              border: '1px solid rgba(237, 236, 241, 0.18)',
              padding: '28px',
              position: 'relative',
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedCase(null)}
              style={{
                position: 'absolute',
                right: '16px',
                top: '16px',
                background: 'none',
                border: 0,
                color: '#EDECF1',
                fontSize: '20px',
                cursor: 'pointer',
              }}
            >
              ×
            </button>
            {selectedCase.video ? (
              <video
                src={selectedCase.video}
                poster={selectedCase.image}
                autoPlay
                loop
                muted
                playsInline
                style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', marginBottom: '18px' }}
              />
            ) : (
              <img
                src={selectedCase.image}
                alt={selectedCase.title}
                style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', marginBottom: '18px' }}
              />
            )}
            <p className="mono" style={{ fontSize: '12px', color: 'var(--lavender)', marginBottom: '6px' }}>
              {selectedCase.num}
            </p>
            <h3 style={{ fontSize: '28px', fontWeight: 900, marginBottom: '10px' }}>
              {selectedCase.title}
            </h3>
            <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'rgba(237,236,241,0.78)' }}>
              {selectedCase.description}
            </p>
          </div>
        </div>
      )}

      {/* Brand Film Modal */}
      {filmOpen && (
        <div
          onClick={() => setFilmOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 90,
            background: 'rgba(4, 3, 6, 0.9)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '920px',
              background: '#0C0815',
              border: '1px solid rgba(237, 236, 241, 0.18)',
              padding: '16px',
              position: 'relative',
            }}
          >
            <button
              type="button"
              onClick={() => setFilmOpen(false)}
              style={{
                position: 'absolute',
                right: '14px',
                top: '10px',
                background: 'rgba(0,0,0,0.7)',
                border: 0,
                color: '#fff',
                fontSize: '20px',
                cursor: 'pointer',
                zIndex: 2,
                padding: '4px 10px',
              }}
            >
              ×
            </button>
            <video
              src="https://diegogomes.nl/media/hero/dg-hero-desktop-16x9-intro.mp4"
              poster="https://diegogomes.nl/media/film-16x9-poster.webp"
              controls
              autoPlay
              playsInline
              style={{ width: '100%', aspectRatio: '16/9', display: 'block' }}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default App;
