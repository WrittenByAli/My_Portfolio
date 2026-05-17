import { useRef } from 'react';
import { motion } from 'framer-motion';
import HeroPortrait    from '../components/HeroPortrait';
import Terminal        from '../components/Terminal';
import WireCube        from '../components/WireCube';
import SplitHeadline   from '../components/SplitHeadline';
import { IGithub, ILinked, IFiverr, IArrUR } from '../components/Icons';
import { useTilt }          from '../hooks/useTilt';
import { useMagnet }        from '../hooks/useMagnet';
import { useParallax }      from '../hooks/useParallax';
import { useScrollParallax } from '../hooks/useScrollParallax';

const fadeUp = {
  initial: { opacity: 0, y: 32, filter: 'blur(4px)' },
  animate: (d = 0) => ({ opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, delay: d, ease: [0.16, 1, 0.3, 1] } }),
};

export default function Studio({ setActive }) {
  const headRef  = useTilt({ max: 4 });
  const ctaRef   = useMagnet({ strength: 0.28, padding: 50 });
  const ctaRef2  = useMagnet({ strength: 0.2,  padding: 50 });
  const parRef   = useParallax(20);
  const spRef    = useScrollParallax(0.1);

  return (
    <section className="relative pt-20 md:pt-28 lg:pt-32 pb-12 md:pb-16 overflow-hidden paper-noise">
      <div className="absolute inset-0 gridlines opacity-30 pointer-events-none"/>

      {/* Giant parallax letter */}
      <div ref={parRef} aria-hidden="true"
        className="absolute -right-10 md:-right-24 top-0 font-display italic select-none pointer-events-none"
        style={{ fontSize: 'min(60vw,720px)', color: 'rgb(var(--accent) / .035)', lineHeight: 0.8, fontWeight: 300 }}>
        M
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-12 gap-8 md:gap-12 items-start">

          {/* ── Left ─────────────────────────────────────────────────── */}
          <div className="col-span-12 md:col-span-7 relative">
            <motion.div
              variants={fadeUp} initial="initial" animate="animate" custom={0}
              className="flex items-center gap-3 mb-8 font-mono text-[10.5px] tracking-[0.3em] text-dust uppercase">
              <span className="w-10 h-px bg-edge"/>
              <span>Chapter I — A Web Developer</span>
            </motion.div>

            <h1 ref={headRef} className="font-display ts-tighter text-fg"
              style={{ fontWeight: 400, fontSize: 'clamp(56px,9vw,136px)', lineHeight: 0.9 }}>
              <SplitHeadline text="Quiet code,"/>
              <br/>
              <span className="italic" style={{ color: 'rgb(var(--accent))' }}>
                <SplitHeadline text="loud" delayBase={0.35}/>
              </span>{' '}
              <SplitHeadline text="ideas." delayBase={0.52}/>
            </h1>

            <div ref={spRef}>
              <motion.p variants={fadeUp} initial="initial" animate="animate" custom={0.5}
                className="mt-10 max-w-xl text-[16px] md:text-[17px] leading-[1.65] text-fg/80">
                I'm <span className="italic font-display text-fg">Muhammad Ali</span> — an independent web developer
                building cinematic, performant interfaces for fintech, tooling and indie studios.
                Six years in. Eighty-plus clients, mostly through whisper-of-mouth.
              </motion.p>
            </div>

            {/* CTAs */}
            <motion.div variants={fadeUp} initial="initial" animate="animate" custom={0.65}
              className="mt-10 flex flex-wrap items-center gap-3">
              <div ref={ctaRef} className="magnet">
                <button data-cursor="link" data-cursor-text="OPEN"
                  onClick={() => setActive('selected')}
                  className="btn group inline-flex items-center gap-3 bg-fg text-bg pl-6 pr-3.5 py-3.5 rounded-full text-[12.5px] font-mono tracking-[0.18em] uppercase hover:bg-accent transition-all duration-300 shadow-lg hover:shadow-accent/20 hover:shadow-2xl">
                  See selected work
                  <span className="w-7 h-7 rounded-full bg-bg/15 grid place-items-center">
                    <IArrUR size={13} className="btn-arrow"/>
                  </span>
                </button>
              </div>
              <div ref={ctaRef2} className="magnet">
                <a data-cursor="link" data-cursor-text="FIVERR"
                  href="https://fiverr.com/users/ali_techwhiz" target="_blank" rel="noreferrer"
                  className="btn inline-flex items-center gap-2 border border-line px-5 py-3.5 rounded-full text-[12px] font-mono tracking-[0.18em] uppercase text-fg hover:border-accent/60 hover:text-accent transition-all duration-300">
                  Hire on Fiverr <IArrUR size={12} className="btn-arrow"/>
                </a>
              </div>
            </motion.div>

            {/* Terminal + cube */}
            <motion.div variants={fadeUp} initial="initial" animate="animate" custom={0.8}
              className="mt-14 grid grid-cols-12 gap-6 items-end">
              <div className="col-span-12 sm:col-span-8"><Terminal/></div>
              <div className="col-span-12 sm:col-span-4 hidden sm:flex flex-col items-start gap-3">
                <WireCube size={120}/>
                <div className="font-mono text-[10px] tracking-[0.28em] text-dust uppercase leading-relaxed max-w-[180px]">
                  / a small process,<br/>turning, turning,{' '}
                  <span className="italic font-display normal-case text-fg/80">in public.</span>
                </div>
              </div>
            </motion.div>

            {/* Social rail */}
            <motion.div variants={fadeUp} initial="initial" animate="animate" custom={0.95}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[11px] tracking-[0.22em] text-dust uppercase">
              {[
                { href: 'https://github.com/WrittenByAli',              icon: <IGithub size={13}/>, label: 'github · WrittenByAli' },
                { href: 'http://linkedin.com/in/muhammad-ali-b9261b209/', icon: <ILinked size={13}/>, label: 'linkedin · muhammad-ali' },
                { href: 'https://fiverr.com/users/ali_techwhiz',        icon: <IFiverr size={13}/>, label: 'fiverr · ali_techwhiz' },
              ].map(({ href, icon, label }) => (
                <a key={label} data-cursor="link" href={href} target="_blank" rel="noreferrer"
                  className="group inline-flex items-center gap-2 hover:text-fg transition-colors duration-300 link-line">
                  {icon} {label}
                </a>
              ))}
            </motion.div>
          </div>

          {/* ── Right — portrait ──────────────────────────────────────── */}
          <motion.div variants={fadeUp} initial="initial" animate="animate" custom={0.3}
            className="col-span-12 md:col-span-5 flex justify-center md:justify-end md:pt-6">
            <HeroPortrait/>
          </motion.div>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative z-10 mt-16 border-y border-line overflow-hidden">
        <div className="flex marquee whitespace-nowrap py-4 font-display italic text-fg/70"
          style={{ fontSize: 'clamp(28px,4.5vw,68px)', lineHeight: 1, fontWeight: 300 }}>
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex items-center shrink-0">
              {['Available for select work','Web · Product · Motion','Quiet code, loud ideas','Booking — Q3 2026'].map((s, i) => (
                <span key={i} className="inline-flex items-center gap-8 pr-8">
                  <span>{s}</span>
                  <span style={{ color: 'rgb(var(--accent))' }}>✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
