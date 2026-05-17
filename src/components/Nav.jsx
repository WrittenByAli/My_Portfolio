import { useRef, useLayoutEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ISun, IMoon, IArrUR } from './Icons';

const PAGES = [
  { key: 'studio',    label: 'Studio',    sub: 'I'   },
  { key: 'selected',  label: 'Selected',  sub: 'II'  },
  { key: 'manifesto', label: 'Manifesto', sub: 'III' },
  { key: 'signal',    label: 'Signal',    sub: 'IV'  },
];

/* Hamburger icon */
function Hamburger({ open }) {
  return (
    <div className="w-5 h-4 flex flex-col justify-between">
      <motion.span className="block h-px bg-fg rounded-full origin-left"
        animate={{ rotate: open ? 45 : 0, y: open ? 0 : 0, width: open ? '100%' : '100%' }}
        transition={{ duration: 0.3 }} />
      <motion.span className="block h-px bg-fg rounded-full"
        animate={{ opacity: open ? 0 : 1, scaleX: open ? 0 : 1 }}
        transition={{ duration: 0.2 }} />
      <motion.span className="block h-px bg-fg rounded-full origin-left"
        animate={{ rotate: open ? -45 : 0 }}
        transition={{ duration: 0.3 }} />
    </div>
  );
}

export default function Nav({ active, setActive, theme, toggleTheme }) {
  const refs        = useRef({});
  const [bar, setBar]         = useState({ left: 0, width: 0 });
  const [hovered, setHovered] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useLayoutEffect(() => {
    const el = refs.current[active];
    if (!el) return;
    const r = el.getBoundingClientRect();
    const p = el.parentElement.getBoundingClientRect();
    setBar({ left: r.left - p.left, width: r.width });
  }, [active]);

  const navigate = (key) => { setActive(key); setMenuOpen(false); };

  return (
    <motion.header
      className="fixed top-0 inset-x-0 z-50"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="backdrop-blur-xl bg-bg/60 border-b border-line/60 shadow-lg shadow-black/5">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 h-[68px] flex items-center justify-between">

          {/* Logo */}
          <motion.a href="#" data-cursor="link"
            onClick={(e) => { e.preventDefault(); navigate('studio'); }}
            className="group flex items-center gap-3.5"
            whileHover={{ x: 2 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}>
            <div className="relative" style={{ width: 28, height: 28, perspective: 600 }}>
              <div className="spin-3d" style={{ width: 28, height: 28, position: 'relative', transformStyle: 'preserve-3d', animationDuration: '16s' }}>
                {['translateZ(14px)','rotateY(180deg) translateZ(14px)','rotateY(90deg) translateZ(14px)','rotateY(-90deg) translateZ(14px)','rotateX(90deg) translateZ(14px)','rotateX(-90deg) translateZ(14px)'].map((t, i) => (
                  <div key={i} style={{ position:'absolute', width:28, height:28, border:'1px solid rgb(var(--fg) / .55)', background:'rgb(var(--ink) / .5)', transform:t }}/>
                ))}
              </div>
            </div>
            <div className="leading-tight">
              <motion.div className="font-display italic text-[18px] text-fg tracking-tight"
                whileHover={{ color: 'rgb(var(--accent))' }} transition={{ duration: 0.2 }}>
                Muhammad Ali
              </motion.div>
              <div className="font-mono text-[9.5px] tracking-[0.3em] text-dust uppercase">Independent · Web</div>
            </div>
          </motion.a>

          {/* Desktop nav */}
          <nav className="relative hidden md:flex items-center gap-2" onMouseLeave={() => setHovered(null)}>
            <AnimatePresence>
              {hovered && refs.current[hovered] && (() => {
                const el = refs.current[hovered];
                const r  = el.getBoundingClientRect();
                const p  = el.parentElement.getBoundingClientRect();
                return (
                  <motion.div key="hover-pill"
                    className="absolute top-1/2 -translate-y-1/2 h-8 bg-line/40 rounded-lg pointer-events-none"
                    initial={false}
                    animate={{ left: r.left - p.left, width: r.width, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                  />
                );
              })()}
            </AnimatePresence>

            {PAGES.map((p, i) => (
              <motion.button key={p.key}
                ref={(el) => (refs.current[p.key] = el)}
                data-cursor="subtle"
                onClick={() => navigate(p.key)}
                onMouseEnter={() => setHovered(p.key)}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * i + 0.3, duration: 0.5 }}
                className={`relative z-10 px-4 py-1.5 rounded-lg font-sans text-[14px] transition-colors duration-200 ${
                  active === p.key ? 'text-fg' : 'text-dust hover:text-fg'
                }`}>
                <span className="font-mono text-[9px] tracking-[0.3em] text-edge mr-1.5">{p.sub}</span>
                <span className="font-display italic">{p.label}</span>
              </motion.button>
            ))}

            <motion.span className="absolute -bottom-px h-[1.5px] rounded-full"
              style={{ background: 'linear-gradient(90deg, transparent, rgb(var(--accent)), transparent)' }}
              animate={{ left: bar.left, width: bar.width }}
              transition={{ type: 'spring', stiffness: 380, damping: 36 }}
            />
          </nav>

          {/* Right cluster */}
          <motion.div className="flex items-center gap-2.5"
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}>

            {/* Fiverr badge — hidden on mobile */}
            <motion.a data-cursor="link" data-cursor-text="FIVERR"
              href="https://fiverr.com/users/ali_techwhiz" target="_blank" rel="noreferrer"
              className="hidden lg:flex items-center gap-2 border border-line/70 px-3 py-1.5 rounded-full text-[11px] font-mono tracking-[0.15em] group overflow-hidden relative"
              whileHover={{ borderColor: 'rgba(225,35,58,0.5)' }}>
              <motion.div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(225,35,58,0.06), transparent)' }}
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}/>
              <span className="relative inline-flex">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"/>
                <span className="absolute inset-0 w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping opacity-60"/>
              </span>
              <span className="text-dust group-hover:text-fg transition-colors duration-200 relative">Available on Fiverr</span>
              <IArrUR size={11} className="text-dust group-hover:text-accent transition-colors duration-200 relative"/>
            </motion.a>

            {/* Theme toggle */}
            <motion.button onClick={toggleTheme} data-cursor="link"
              data-cursor-text={theme === 'dark' ? 'DAY' : 'NIGHT'}
              className="w-9 h-9 grid place-items-center border border-line/70 rounded-full hover:border-accent/50 relative overflow-hidden"
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.92 }}>
              <AnimatePresence mode="wait">
                <motion.span key={theme}
                  initial={{ rotate: -90, opacity: 0, y: 8 }}
                  animate={{ rotate: 0, opacity: 1, y: 0 }}
                  exit={{ rotate: 90, opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}>
                  {theme === 'dark' ? <ISun size={14}/> : <IMoon size={14}/>}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            {/* Hamburger — mobile/tablet only */}
            <motion.button
              className="md:hidden w-9 h-9 grid place-items-center border border-line/70 rounded-full hover:border-accent/50"
              onClick={() => setMenuOpen(v => !v)}
              whileTap={{ scale: 0.92 }}
              aria-label="Toggle menu"
            >
              <Hamburger open={menuOpen}/>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* ── Mobile menu drawer ─────────────────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -12, scaleY: 0.95 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -12, scaleY: 0.95 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden origin-top"
            style={{ background: 'rgb(var(--bg) / .97)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgb(var(--line) / .6)' }}
          >
            <div className="max-w-[1320px] mx-auto px-6 py-4 flex flex-col gap-1">
              {PAGES.map((p, i) => (
                <motion.button
                  key={p.key}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                  onClick={() => navigate(p.key)}
                  className={`flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-colors duration-200 ${
                    active === p.key
                      ? 'bg-accent/10 text-fg'
                      : 'text-dust hover:bg-line/30 hover:text-fg'
                  }`}
                >
                  <span className="font-mono text-[10px] tracking-[0.3em] text-edge w-6">{p.sub}</span>
                  <span className="font-display italic text-[20px]">{p.label}</span>
                  {active === p.key && (
                    <motion.span className="ml-auto w-1.5 h-1.5 rounded-full bg-accent" layoutId="mobile-dot"/>
                  )}
                </motion.button>
              ))}

              {/* Fiverr link in mobile menu */}
              <a href="https://fiverr.com/users/ali_techwhiz" target="_blank" rel="noreferrer"
                className="flex items-center gap-3 px-3 py-3 rounded-xl text-dust hover:text-fg hover:bg-line/30 transition-colors duration-200 mt-1 border-t border-line/40 pt-4">
                <span className="relative inline-flex shrink-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"/>
                  <span className="absolute inset-0 w-2 h-2 rounded-full bg-emerald-500 animate-ping opacity-60"/>
                </span>
                <span className="font-mono text-[11px] tracking-[0.18em] uppercase">Available on Fiverr</span>
                <IArrUR size={12} className="ml-auto"/>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export { PAGES };
