import { useState, useEffect, useRef } from 'react';
import SplitHeadline   from '../components/SplitHeadline';
import { useTilt }        from '../hooks/useTilt';
import { useIntersect }   from '../hooks/useIntersect';
import { useScrollParallax } from '../hooks/useScrollParallax';

/* ─── Data ────────────────────────────────────────────────────────────────── */
const STACK = [
  { group: 'Language',  items: ['TypeScript','JavaScript','Python','SQL'] },
  { group: 'Framework', items: ['React','Next.js','Astro','Node','Express'] },
  { group: 'Visual',    items: ['Tailwind','Framer Motion','GSAP','D3','WebGL'] },
  { group: 'Infra',     items: ['Vercel','Postgres','Prisma','tRPC','GH Actions'] },
];
const PRINCIPLES = [
  { n: 'i.',   t: 'Clarity over cleverness', b: 'Code is read a hundred times for every time it\'s written. Names earn their length.' },
  { n: 'ii.',  t: 'Motion as meaning',        b: 'If an animation doesn\'t carry information, it doesn\'t ship. Decoration is debt.' },
  { n: 'iii.', t: 'Performance is a feature', b: 'Every byte is a tax on a user\'s attention. I keep the budget tight, and I keep my receipts.' },
  { n: 'iv.',  t: 'Design in the medium',     b: 'I design in the browser. Static comps die on contact with real data — better to learn early.' },
];
const TIMELINE = [
  { y: '2026',      t: 'Online earning at full speed — now building toward launching my own agency.' },
  { y: '2024',      t: 'Joined Fiverr and other online platforms. Grew a client base from zero through consistency and craft.' },
  { y: '2023',      t: 'Delivered freelance projects for a job provider — first real-world client work and production deployments.' },
  { y: '2021–2023', t: 'Self-taught web developer. Absorbed HTML, CSS, JavaScript, React, and Node through building real projects every day.' },
];
const STATS = [{ k: 'Years', v: 5 }, { k: 'Projects', v: 40 }, { k: 'Clients', v: 80 }];

/* ─── Count-up stat ───────────────────────────────────────────────────────── */
function StatCounter({ target, suffix = '', label }) {
  const [ref, visible] = useIntersect({ threshold: 0.5 });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const step = () => {
      start += Math.ceil((target - start) / 6);
      setCount(start >= target ? target : start);
      if (start < target) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [visible, target]);

  return (
    <div ref={ref} className="border border-line bg-paper/80 p-4 rounded border-glow">
      <div className={`font-display ts-tight text-fg leading-none ${visible ? 'count-pop' : 'opacity-0'}`}
        style={{ fontSize: 36, fontWeight: 400 }}>
        {count}{suffix}
      </div>
      <div className="mt-2 font-mono text-[10px] tracking-[0.22em] text-dust uppercase">{label}</div>
    </div>
  );
}

/* ─── Principle card ──────────────────────────────────────────────────────── */
function PrincipleCard({ p, delay }) {
  const tiltRef = useTilt({ max: 6 });
  const [ref, visible] = useIntersect({ threshold: 0.2 });

  return (
    <div ref={ref} style={{ animationDelay: `${delay}ms` }}
      className={`${visible ? 'card-in' : 'opacity-0'}`}>
      <div ref={tiltRef}
        className="tilt-3d border border-line rounded p-5 bg-paper/90 h-full border-glow"
        style={{ transformStyle: 'preserve-3d' }}>
        <div className="flex items-baseline justify-between mb-3">
          <span className="font-display italic text-edge text-base">{p.n}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent/60"/>
        </div>
        <h4 className="font-display ts-tight text-fg mb-2" style={{ fontSize: 21, fontWeight: 400 }}>{p.t}</h4>
        <p className="text-[13.5px] text-fg/70 leading-[1.65]">{p.b}</p>
      </div>
    </div>
  );
}

/* ─── Animated timeline line ──────────────────────────────────────────────── */
function Timeline() {
  const lineRef = useRef(null);
  const [ref, visible] = useIntersect({ threshold: 0.1 });
  useEffect(() => {
    if (!visible || !lineRef.current) return;
    lineRef.current.style.transition = 'height 1.8s cubic-bezier(.2,.7,.2,1)';
    lineRef.current.style.height = '100%';
  }, [visible]);

  return (
    <div ref={ref}>
      <div className="font-mono text-[10px] tracking-[0.3em] text-dust uppercase mb-5">A short timeline</div>
      <div className="relative pl-6">
        {/* Animated draw-in line */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-line overflow-hidden">
          <div ref={lineRef} className="w-full bg-gradient-to-b from-accent via-accent/50 to-transparent"
            style={{ height: 0 }}/>
        </div>
        <div className="space-y-5">
          {TIMELINE.map((it, i) => (
            <TimelineItem key={it.y} it={it} delay={i * 100}/>
          ))}
        </div>
      </div>
    </div>
  );
}

function TimelineItem({ it, delay }) {
  const [ref, visible] = useIntersect({ threshold: 0.4 });
  return (
    <div ref={ref} className="relative"
      style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateX(-10px)', transition: `opacity .6s ease ${delay}ms, transform .6s ease ${delay}ms` }}>
      <span className="absolute -left-[1.7rem] top-2 w-2 h-2 rounded-full border-2 border-bg"
        style={{ background: visible ? 'rgb(var(--accent))' : 'rgb(var(--edge))', transition: `background .4s ease ${delay + 300}ms` }}/>
      <div className="font-display italic text-fg" style={{ fontSize: 18 }}>{it.y}</div>
      <div className="text-[14.5px] text-fg/80 leading-[1.6] mt-1">{it.t}</div>
    </div>
  );
}

/* ─── Page ────────────────────────────────────────────────────────────────── */
export default function Manifesto() {
  const headParRef = useScrollParallax(0.08);

  return (
    <section className="relative pt-20 md:pt-28 pb-16 md:pb-24 paper-noise overflow-hidden">
      <div className="absolute inset-0 gridlines opacity-20 pointer-events-none"/>

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-12 gap-6 md:gap-10">

          {/* ── Left ─────────────────────────────────────────────────── */}
          <div className="col-span-12 md:col-span-5">
            <div className="flex items-center gap-3 mb-5 font-mono text-[10.5px] tracking-[0.3em] text-dust uppercase">
              <span className="w-10 h-px bg-edge"/><span>Chapter III — Manifesto</span>
            </div>

            {/* Glitch headline */}
            <div ref={headParRef}>
              <h2 className="font-display ts-tighter text-fg"
                style={{ fontWeight: 400, fontSize: 'clamp(52px,6.5vw,100px)', lineHeight: 0.95 }}>
                <span className="glitch-wrap" data-text="Engineer.">
                  <SplitHeadline text="Engineer."/>
                </span>
                <br/>
                <span className="italic" style={{ color: 'rgb(var(--accent))' }}>
                  <SplitHeadline text="Stylist" delayBase={0.32}/>
                </span>{' '}
                <SplitHeadline text="of pixels." delayBase={0.45}/>
              </h2>
            </div>

            <p className="mt-8 text-[15.5px] text-fg/85 leading-[1.7] max-w-md">
              I treat a product like a small machine — every motion, every colour, every empty space
              is a decision that earns its way in. Five years building interfaces, tools, and digital
              experiences for clients across the globe.
            </p>
            <p className="mt-4 text-[14px] text-fg/65 leading-[1.7] max-w-md">
              I write code in TypeScript, sketch in Figma, prototype in the browser.
              The line between <span className="italic">designer</span> and <span className="italic">engineer</span> is,
              in my experience, a procedural fiction — and I work across it.
            </p>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-3 max-w-md">
              <StatCounter target={6}  suffix="+" label="Years"    />
              <StatCounter target={40} suffix="+" label="Projects"  />
              <StatCounter target={80} suffix="+" label="Clients"   />
            </div>
          </div>

          {/* ── Right ────────────────────────────────────────────────── */}
          <div className="col-span-12 md:col-span-7 md:pl-8 lg:pl-10 md:border-l border-line">

            {/* Principles */}
            <div className="mb-14">
              <div className="font-mono text-[10px] tracking-[0.3em] text-dust uppercase mb-5">Four principles</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {PRINCIPLES.map((p, i) => <PrincipleCard key={p.n} p={p} delay={i * 80}/>)}
              </div>
            </div>

            {/* Stack */}
            <div className="mb-14">
              <div className="font-mono text-[10px] tracking-[0.3em] text-dust uppercase mb-5">Technical stack</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 md:gap-x-10 gap-y-6">
                {STACK.map((s, si) => (
                  <StackGroup key={s.group} s={s} delay={si * 60}/>
                ))}
              </div>
            </div>

            <Timeline/>
          </div>
        </div>
      </div>
    </section>
  );
}

function StackGroup({ s, delay }) {
  const [ref, visible] = useIntersect({ threshold: 0.15 });
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(16px)', transition: `opacity .5s ease ${delay}ms, transform .5s ease ${delay}ms` }}>
      <div className="flex items-baseline justify-between border-b border-line pb-2 mb-3">
        <span className="font-display italic text-fg" style={{ fontSize: 18 }}>{s.group}</span>
        <span className="font-mono text-[10px] text-edge">/ {String(s.items.length).padStart(2,'0')}</span>
      </div>
      <ul className="space-y-1.5">
        {s.items.map((it, i) => (
          <li key={it} className="flex items-center justify-between font-mono text-[12.5px] text-fg/80"
            style={{ opacity: visible ? 1 : 0, transition: `opacity .4s ease ${delay + i * 50}ms` }}>
            <span className="flex items-center gap-2"><span className="text-edge">›</span>{it}</span>
            <span className="text-edge">●</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
