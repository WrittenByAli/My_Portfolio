import { useMemo, useRef } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import SplitHeadline    from '../components/SplitHeadline';
import { IArrUR }       from '../components/Icons';
import { useTilt }      from '../hooks/useTilt';
import { useIntersect } from '../hooks/useIntersect';

const PROJECTS = [
  { code: '01', name: 'Personal Portfolio',      client: 'Self',              year: '2025',
    blurb: 'Design-focused personal portfolio site featuring selected projects, a custom tech stack showcase, and interactive UI — built to make a lasting first impression.',
    tags: ['HTML','CSS','Design','UI'],            metric: 'Design-first',      pattern: 'grid',  accent: '#e1233a',
    url: 'https://github.com/WrittenByAli/Personal-Portfolio' },
  { code: '02', name: 'Mood Tracker',            client: 'Personal Project',  year: '2025',
    blurb: 'Mood tracking web app with animated UI, mood analytics over time, user authentication, and full profile management.',
    tags: ['CSS','Auth','Animation','Charts'],      metric: 'Animated UI',       pattern: 'rings', accent: '#b69ce4',
    url: 'https://github.com/WrittenByAli/Mood-Tracker' },
  { code: '03', name: 'Portfolio Generator',     client: 'Open Source',       year: '2024',
    blurb: 'Dynamic web app where users generate their own portfolio via a form — theme selection, image upload, server-rendered EJS templates.',
    tags: ['Node.js','Express','EJS','Multer'],     metric: 'Full-stack',        pattern: 'lines', accent: '#c08338',
    url: 'https://github.com/WrittenByAli/PortfolioGenerator' },
  { code: '04', name: 'Solar System',            client: 'Personal Project',  year: '2024',
    blurb: 'Interactive 3D solar system simulation in vanilla JavaScript — orbiting planets, accurate relative speeds, and a clean dark-space aesthetic.',
    tags: ['JavaScript','CSS','3D','Animation'],    metric: 'Vanilla JS',        pattern: 'dots',  accent: '#5f80e4',
    url: 'https://github.com/WrittenByAli/Solar-System' },
  { code: '05', name: 'UNO by Ali',              client: 'University Project', year: '2024',
    blurb: 'Console-based UNO card game in C++ with full game rules, multi-player support, special cards, and object-oriented design.',
    tags: ['C++','OOP','Game Logic','CLI'],         metric: 'Full ruleset',      pattern: 'grid',  accent: '#7fb088',
    url: 'https://github.com/WrittenByAli/UNO-by-Ali' },
  { code: '06', name: 'Simon Game',              client: 'Personal Project',  year: '2023',
    blurb: 'Classic memory sequence game. Tracks high scores, plays sound cues, and progressively increases difficulty each round.',
    tags: ['JavaScript','HTML','CSS','Game'],       metric: 'Zero dependencies', pattern: 'rings', accent: '#e1233a',
    url: 'https://github.com/WrittenByAli/Simon-Game' },
];

function PatternArt({ kind, accent }) {
  const id = useMemo(() => 'p' + Math.random().toString(36).slice(2, 8), []);
  if (kind === 'rings') return (
    <svg viewBox="0 0 200 140" className="absolute inset-0 w-full h-full">
      <defs><radialGradient id={'g'+id} cx="0.5" cy="0.55" r="0.7"><stop offset="0" stopColor={accent} stopOpacity="0.2"/><stop offset="1" stopColor={accent} stopOpacity="0"/></radialGradient></defs>
      <rect width="200" height="140" fill={`url(#g${id})`}/>
      {Array.from({length:10}).map((_,i)=>(<circle key={i} cx="100" cy="70" r={10+i*9} stroke={accent} strokeOpacity={0.22-i*0.018} fill="none"/>))}
    </svg>
  );
  if (kind === 'dots') {
    const dots=[];
    for(let y=0;y<14;y++) for(let x=0;x<20;x++){const dx=x*10+6-100,dy=y*10+6-70;const d=Math.hypot(dx,dy);const r=Math.max(0.5,2.5-d/40);dots.push(<circle key={`${x}-${y}`} cx={x*10+6} cy={y*10+6} r={r} fill={accent} opacity={Math.max(0.06,0.4-d/250)}/>);}
    return <svg viewBox="0 0 200 140" className="absolute inset-0 w-full h-full">{dots}</svg>;
  }
  if (kind === 'lines') return (
    <svg viewBox="0 0 200 140" className="absolute inset-0 w-full h-full">
      {Array.from({length:18}).map((_,i)=>(<line key={i} x1={-20+i*14} y1="0" x2={-20+i*14-60} y2="140" stroke={accent} strokeOpacity={0.12+(i%3)*0.05}/>))}
    </svg>
  );
  return (
    <svg viewBox="0 0 200 140" className="absolute inset-0 w-full h-full">
      <defs><pattern id={'gp'+id} width="14" height="14" patternUnits="userSpaceOnUse"><path d="M14 0H0v14" fill="none" stroke={accent} strokeOpacity="0.2"/></pattern></defs>
      <rect width="200" height="140" fill={`url(#gp${id})`}/>
      <rect x="34" y="30" width="78" height="60" fill={accent} fillOpacity="0.15" stroke={accent} strokeOpacity="0.4"/>
      <rect x="58" y="50" width="78" height="60" fill="none" stroke={accent} strokeOpacity="0.4"/>
    </svg>
  );
}

function WorkCard({ p, delay }) {
  const tiltRef = useTilt({ max: 5 });
  const [cardRef, visible] = useIntersect({ threshold: 0.08 });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glowBg = useTransform([mouseX, mouseY], ([x, y]) =>
    `radial-gradient(280px at ${x}px ${y}px, ${p.accent}28, transparent 70%)`
  );

  const onMouseMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - r.left);
    mouseY.set(e.clientY - r.top);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 36, scale: 0.97 }}
      animate={visible ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.7, delay: delay * 0.001, ease: [0.16, 1, 0.3, 1] }}
    >
      <a data-cursor="link" data-cursor-text="OPEN"
        href={p.url} target="_blank" rel="noreferrer"
        className="group relative border border-line bg-paper/90 rounded-xl overflow-hidden lift block"
        onMouseMove={onMouseMove}>

        {/* Cursor-following radial glow */}
        <motion.div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" style={{ background: glowBg }}/>

        <div ref={tiltRef} className="tilt-3d" style={{ transformStyle: 'preserve-3d' }}>
          {/* Pattern header */}
          <div className="relative aspect-[16/10] overflow-hidden bg-ink" style={{ transform: 'translateZ(0)' }}>
            <PatternArt kind={p.pattern} accent={p.accent}/>
            <motion.div className="absolute inset-0 transition-transform duration-700 ease-out"
              style={{ backgroundImage: `radial-gradient(ellipse at 75% 25%, ${p.accent}28, transparent 60%)` }}/>
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-white/50 uppercase">
              <span>Case · {p.code}</span>
              <span className="text-white/30">{p.year}</span>
            </div>
            {/* Hover reveal: open arrow */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-10 h-10 rounded-full border border-white/30 bg-black/40 backdrop-blur-sm flex items-center justify-center">
                <IArrUR size={16} className="text-white"/>
              </div>
            </div>
          </div>

          <div className="p-6" style={{ transform: 'translateZ(20px)' }}>
            <div className="flex items-baseline justify-between gap-3 mb-3">
              <h3 className="font-display ts-tight text-fg leading-tight group-hover:text-accent transition-colors duration-300"
                style={{ fontSize: 'clamp(20px,2vw,28px)', fontWeight: 400 }}>{p.name}</h3>
              <span className="font-mono text-[10px] tracking-[0.22em] text-dust shrink-0 uppercase">{p.client}</span>
            </div>
            <p className="text-[14px] text-fg/70 leading-[1.65] max-w-[44ch]">{p.blurb}</p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {p.tags.map(t=><span key={t} className="tag">{t}</span>)}
              <span className="ml-auto font-mono text-[10px] tracking-[0.22em] text-dust uppercase">{p.metric}</span>
            </div>
          </div>
        </div>

        {/* Bottom accent line that grows on hover */}
        <div className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-500 ease-out"
          style={{ background: p.accent }}/>
      </a>
    </motion.div>
  );
}

export default function Selected() {
  return (
    <section className="relative pt-20 md:pt-28 pb-16 md:pb-24 paper-noise overflow-hidden">
      <div className="absolute inset-0 gridlines opacity-20 pointer-events-none"/>

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-12 gap-4 md:gap-6 items-end mb-10 md:mb-16">
          <div className="col-span-12 md:col-span-8">
            <div className="flex items-center gap-3 mb-5 font-mono text-[10.5px] tracking-[0.3em] text-dust uppercase">
              <span className="w-10 h-px bg-edge"/><span>Chapter II — Selected</span>
            </div>
            <h2 className="font-display ts-tighter text-fg" style={{ fontWeight: 400, fontSize: 'clamp(52px,7vw,108px)', lineHeight: 0.95 }}>
              <SplitHeadline text="Built, not just"/><br/>
              <span className="italic" style={{ color: 'rgb(var(--accent))' }}>
                <SplitHeadline text="designed." delayBase={0.3}/>
              </span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-4 md:pl-8 md:border-l border-line">
            <p className="text-[14.5px] text-fg/70 leading-[1.7] max-w-sm">
              Six projects from the last two years — picked because each shipped to real users,
              not because screenshots look pretty.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PROJECTS.map((p, i) => <WorkCard key={p.code} p={p} delay={i * 80}/>)}
        </div>

        <div className="mt-14 flex items-center justify-between font-mono text-[11px] tracking-[0.25em] text-dust uppercase">
          <span>006 of 015 · more on GitHub</span>
          <a data-cursor="link" href="https://github.com/WrittenByAli" target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 hover:text-fg transition-colors link-line">
            View all on GitHub <IArrUR size={12}/>
          </a>
        </div>
      </div>
    </section>
  );
}
