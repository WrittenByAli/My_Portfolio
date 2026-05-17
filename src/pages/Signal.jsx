import Alitron from '../components/Alitron';
import SplitHeadline from '../components/SplitHeadline';
import { IGithub, ILinked, IFiverr, IMail, IArrUR, ICopy, ICheck } from '../components/Icons';
import { useState } from 'react';

const EMAIL = 'programmerbusiness2@gmail.com';

export default function Signal() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {}
  };

  return (
    <section className="relative pt-20 md:pt-28 pb-16 md:pb-24 paper-noise overflow-hidden">
      <div className="absolute inset-0 gridlines opacity-20 pointer-events-none"/>

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-12 gap-6 md:gap-10">

          {/* ── Left — contact info ───────────────────────────────────── */}
          <div className="col-span-12 md:col-span-5">
            <div className="flex items-center gap-3 mb-5 font-mono text-[10.5px] tracking-[0.3em] text-dust uppercase">
              <span className="w-10 h-px bg-edge"/><span>Chapter IV — Signal</span>
            </div>

            <h2 className="font-display ts-tighter text-fg"
              style={{ fontWeight: 400, fontSize: 'clamp(52px,6.5vw,100px)', lineHeight: 0.95 }}>
              <SplitHeadline text="Let's build"/><br/>
              <span className="italic" style={{ color: 'rgb(var(--accent))' }}>
                <SplitHeadline text="something" delayBase={0.32}/>
              </span>{' '}
              <SplitHeadline text="quiet." delayBase={0.5}/>
            </h2>

            <p className="mt-7 text-[15.5px] text-fg/85 leading-[1.7] max-w-md">
              Booking selected work for Q3 2026. Reply within 24h, usually less.
              Talk to <span className="italic font-display text-fg">Alitron</span> — my portfolio AI — to learn more about my work, or send a direct signal below.
            </p>

            {/* Primary email card */}
            <div className="mt-10 border border-line bg-paper/80 rounded-xl p-5 border-glow">
              <div className="font-mono text-[10px] tracking-[0.25em] text-dust uppercase mb-2">Primary line</div>
              <div className="flex items-center justify-between gap-3">
                <a data-cursor="link" data-cursor-text="GMAIL"
                  href={`https://mail.google.com/mail/?view=cm&to=${EMAIL}`}
                  target="_blank" rel="noreferrer"
                  className="font-display ts-tight text-fg link-line hover:text-accent transition-colors"
                  style={{ fontSize: 'clamp(13px,3.5vw,20px)', fontWeight: 400, wordBreak: 'break-all' }}>
                  {EMAIL}
                </a>
                <button data-cursor="link" onClick={copy}
                  className="shrink-0 inline-flex items-center gap-2 border border-line px-3 py-2 rounded-full text-[10px] font-mono tracking-[0.2em] text-fg hover:border-accent/60 transition-colors uppercase">
                  {copied ? <><ICheck size={11} style={{ color: 'rgb(var(--accent))' }}/> copied</> : <><ICopy size={11}/> copy</>}
                </button>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3 font-mono text-[10px] tracking-[0.2em] uppercase">
                <div><div className="text-edge">Zone</div><div className="text-fg">UTC+5</div></div>
                <div><div className="text-edge">Reply</div><div className="text-fg">≤ 24h</div></div>
                <div><div className="text-edge">Status</div><div className="text-emerald-500">Open</div></div>
              </div>
            </div>

            {/* Social links */}
            <div className="mt-6 space-y-2">
              {[
                { I: IFiverr, t: 'Fiverr — book a package',   h: 'fiverr.com/users/ali_techwhiz',         url: 'https://fiverr.com/users/ali_techwhiz' },
                { I: IGithub, t: 'GitHub — the matrix',       h: 'github.com/WrittenByAli',                url: 'https://github.com/WrittenByAli' },
                { I: ILinked, t: 'LinkedIn — the network',    h: 'linkedin.com/in/muhammad-ali-b9261b209', url: 'http://linkedin.com/in/muhammad-ali-b9261b209/' },
                { I: IMail,   t: 'Gmail — direct line',       h: EMAIL,                                    url: `https://mail.google.com/mail/?view=cm&to=${EMAIL}` },
              ].map(({ I, t, h, url }) => (
                <a key={t} data-cursor="link" href={url} target="_blank" rel="noreferrer"
                  className="group flex items-center justify-between border border-line hover:border-accent/40 bg-paper/60 rounded-lg px-4 py-3 transition-all hover:bg-paper">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 grid place-items-center border border-line rounded text-fg group-hover:text-accent group-hover:border-accent/40 transition-colors">
                      <I size={14}/>
                    </span>
                    <div>
                      <div className="font-display italic text-fg" style={{ fontSize: 15 }}>{t}</div>
                      <div className="font-mono text-[10px] tracking-[0.15em] text-dust truncate max-w-[200px]">{h}</div>
                    </div>
                  </div>
                  <IArrUR size={14} className="text-dust group-hover:text-fg transition-colors shrink-0"/>
                </a>
              ))}
            </div>
          </div>

          {/* ── Right — Alitron chatbot ───────────────────────────────── */}
          <div className="col-span-12 md:col-span-7 md:pl-8 lg:pl-10 md:border-l border-line">
            <div className="mb-4 flex items-baseline justify-between">
              <div className="font-mono text-[10px] tracking-[0.3em] text-dust uppercase">Chat with Alitron</div>
              <div className="font-mono text-[9px] tracking-[0.15em] text-edge uppercase">AI · Portfolio Intelligence</div>
            </div>
            <Alitron/>
            <div className="mt-4 font-mono text-[10px] tracking-[0.22em] text-dust uppercase leading-[1.7]">
              <span className="text-edge">Alitron / </span>
              Ask about my work, stack, availability, or anything else. Direct email above for real projects.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
