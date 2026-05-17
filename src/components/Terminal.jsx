import { useState, useEffect, useMemo } from 'react';

const TT = (t, cls) => ({ t, cls });
const TOKENS = [
  TT('const ',  't-key'), TT('developer ', 't-base'), TT('= {', 't-base'), { nl: true },
  TT('  name: ', 't-base'), TT('"Muhammad Ali"', 't-str'), TT(',', 't-base'), { nl: true },
  TT('  role: ', 't-base'), TT('"Web Developer"', 't-str'), TT(',', 't-base'), { nl: true },
  TT('  passion: ', 't-base'), TT('"Clean Code"', 't-str'), TT(',', 't-base'), { nl: true },
  TT('  stack: [', 't-base'),
  TT('"React"', 't-str'),   TT(', ', 't-base'),
  TT('"Next.js"', 't-str'), TT(', ', 't-base'),
  TT('"Node"', 't-str'),    TT(', ', 't-base'),
  TT('"Tailwind"', 't-str'), TT('],', 't-base'), { nl: true },
  TT('  shipping: ', 't-base'), TT('true', 't-num'), TT(',', 't-base'), { nl: true },
  TT('};', 't-base'),
];

function flatten(toks) {
  const out = [];
  for (const t of toks) {
    if (t.nl) { out.push({ ch: '\n' }); continue; }
    for (const c of t.t) out.push({ ch: c, cls: t.cls });
  }
  return out;
}

export default function Terminal() {
  const chars = useMemo(() => flatten(TOKENS), []);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (n >= chars.length) {
      const r = setTimeout(() => setN(0), 4500);
      return () => clearTimeout(r);
    }
    const c = chars[n];
    const d = c.ch === '\n' ? 70 : c.ch === ' ' ? 14 : 20 + Math.random() * 36;
    const id = setTimeout(() => setN(n + 1), d);
    return () => clearTimeout(id);
  }, [n, chars]);

  const style = (k) => {
    if (k === 't-key') return { color: 'rgb(var(--accent))' };
    if (k === 't-str') return { color: 'rgb(var(--fg) / .85)', fontStyle: 'italic' };
    if (k === 't-num') return { color: 'rgb(var(--fg))' };
    return { color: 'rgb(var(--fg) / .7)' };
  };

  const rendered = [];
  let line = [];
  let li = 1;
  const flush = (key, withCaret = false) => {
    rendered.push(
      <div key={key} className="flex items-baseline gap-3">
        <span className="text-edge select-none w-5 text-right">{String(li).padStart(2, '0')}</span>
        <span className="whitespace-pre">
          {line}
          {withCaret && <span className="caret" style={{ color: 'rgb(var(--accent))' }}>▍</span>}
        </span>
      </div>
    );
    li++;
    line = [];
  };

  for (let i = 0; i < n; i++) {
    const c = chars[i];
    if (c.ch === '\n') { flush(`l${i}`); continue; }
    line.push(<span key={i} style={style(c.cls)}>{c.ch}</span>);
  }
  flush('l-end', n < chars.length);

  return (
    <div className="relative w-full font-mono text-[12.5px] leading-[1.85] bg-paper border border-line rounded overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-line bg-bg">
        <span className="text-[10px] tracking-[0.25em] text-dust uppercase">whoami.ts</span>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-line"/>
          <span className="w-2 h-2 rounded-full bg-line"/>
          <span className="w-2 h-2 rounded-full bg-accent/80"/>
        </div>
      </div>
      <div className="px-4 py-4 min-h-[225px] text-fg">
        {rendered}
      </div>
    </div>
  );
}
