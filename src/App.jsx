import { useState, useEffect, useCallback } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import Nav              from './components/Nav';
import Footer           from './components/Footer';
import BackgroundCanvas from './components/BackgroundCanvas';
import Studio           from './pages/Studio';
import Selected         from './pages/Selected';
import Manifesto        from './pages/Manifesto';
import Signal           from './pages/Signal';
import { useTheme }     from './hooks/useTheme';

/* ─── Cursor engine ─────────────────────────────────────────────────────────── */
function useCursorEngine() {
  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches) return;
    const dot = document.getElementById('c-dot'), ring = document.getElementById('c-ring'), label = document.getElementById('c-label');
    if (!dot || !ring || !label) return;
    const s = { x: -50, y: -50, rx: -50, ry: -50 };
    const onMove = (e) => { s.x = e.clientX; s.y = e.clientY; };
    let raf;
    const tick = () => {
      s.rx += (s.x - s.rx) * 0.18; s.ry += (s.y - s.ry) * 0.18;
      dot.style.left = s.x + 'px'; dot.style.top = s.y + 'px';
      ring.style.left = s.rx + 'px'; ring.style.top = s.ry + 'px';
      label.style.left = s.x + 'px'; label.style.top = s.y + 'px';
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const onOver = (e) => {
      const t = e.target.closest('[data-cursor]');
      if (t) {
        const k = t.dataset.cursor, tx = t.dataset.cursorText || '';
        if (k === 'link')   { ring.style.width = '60px'; ring.style.height = '60px'; ring.style.borderColor = 'rgb(var(--accent) / .8)'; }
        else if (k === 'drag')   { ring.style.width = '80px'; ring.style.height = '80px'; ring.style.borderColor = 'rgb(var(--fg) / .8)'; }
        else if (k === 'subtle') { ring.style.width = '44px'; ring.style.height = '44px'; }
        if (tx) { label.textContent = tx; label.style.opacity = '1'; label.style.transform = 'translate(18px,18px) scale(1)'; }
        else    { label.style.opacity = '0'; label.style.transform = 'translate(18px,18px) scale(.85)'; }
      } else {
        ring.style.width = '34px'; ring.style.height = '34px'; ring.style.borderColor = 'rgb(var(--fg) / .6)';
        label.style.opacity = '0';
      }
    };
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    return () => { cancelAnimationFrame(raf); document.removeEventListener('mousemove', onMove); document.removeEventListener('mouseover', onOver); };
  }, []);
}

/* ─── Scroll progress bar ───────────────────────────────────────────────────── */
function ScrollProgress() {
  const raw    = useMotionValue(0);
  const smooth = useSpring(raw, { stiffness: 200, damping: 30 });

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      raw.set(total > 0 ? window.scrollY / total : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [raw]);

  return (
    <motion.div
      className="fixed top-0 left-0 h-[2px] z-[60] origin-left"
      style={{
        scaleX: smooth,
        background: 'linear-gradient(90deg, rgb(var(--accent)), rgb(var(--accent) / .6))',
        boxShadow: '0 0 8px rgb(var(--accent) / .5)',
      }}
    />
  );
}

/* ─── Page transition wrapper ───────────────────────────────────────────────── */
const pageVariants = {
  initial: { opacity: 0, y: 20, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, y: -14, filter: 'blur(4px)', transition: { duration: 0.3 } },
};

/* ─── App root ──────────────────────────────────────────────────────────────── */
export default function App() {
  const [theme, toggleTheme]  = useTheme();
  const [active,  setActive]  = useState('studio');
  const [pageKey, setPageKey] = useState(0);
  const [showWire, setShowWire] = useState(false);
  const [showGrid, setShowGrid] = useState(false);

  useCursorEngine();

  const go = useCallback((next) => {
    if (next === active) return;
    const curtain = document.getElementById('curtain');
    if (curtain) {
      curtain.style.animation = 'none'; void curtain.offsetWidth;
      curtain.style.animation = ''; curtain.classList.add('curtain');
    }
    setTimeout(() => { setActive(next); setPageKey(k => k + 1); window.scrollTo({ top: 0, behavior: 'instant' }); }, 500);
    setTimeout(() => { curtain && curtain.classList.remove('curtain'); }, 1200);
  }, [active]);

  useEffect(() => {
    const onKey = (e) => {
      const map = { '1': 'studio', '2': 'selected', '3': 'manifesto', '4': 'signal' };
      if (map[e.key]) go(map[e.key]);
      if (e.key.toLowerCase() === 't') toggleTheme();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, toggleTheme]);

  return (
    <div className="relative min-h-screen bg-bg text-fg">

      {/* Scroll progress */}
      <ScrollProgress/>

      {/* Background */}
      <BackgroundCanvas theme={theme} showWireframe={showWire} showGridMask={showGrid}/>

      {/* Side runners */}
      <div className="fixed left-3 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-center font-mono text-[9px] tracking-[0.4em] text-edge uppercase rotate-180" style={{ writingMode: 'vertical-rl' }}>
        <span>M · ALI / folio / mmxxvi</span>
      </div>
      <div className="fixed right-3 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-center font-mono text-[9px] tracking-[0.4em] text-edge uppercase" style={{ writingMode: 'vertical-rl' }}>
        <span>· {active}</span>
      </div>

      <Nav active={active} setActive={go} theme={theme} toggleTheme={toggleTheme}/>

      <main className="relative z-10">
        <motion.div
          key={pageKey}
          variants={pageVariants}
          initial="initial"
          animate="animate"
        >
          {active === 'studio'    && <Studio    setActive={go}/>}
          {active === 'selected'  && <Selected/>}
          {active === 'manifesto' && <Manifesto/>}
          {active === 'signal'    && <Signal/>}
        </motion.div>
      </main>

      <Footer setActive={go}/>

    </div>
  );
}
