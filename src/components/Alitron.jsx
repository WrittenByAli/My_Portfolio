import { useState, useRef, useEffect, useCallback, Component } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ─── Error boundary — prevents one chat crash from blanking the whole page ── */
class ChatErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { crashed: false }; }
  static getDerivedStateFromError() { return { crashed: true }; }
  componentDidCatch(err) { console.error('[Alitron]', err); }
  render() {
    if (this.state.crashed) return (
      <div style={{ padding: '20px', fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: 'rgba(220,20,60,0.7)', textAlign: 'center' }}>
        System error — please refresh.<br/>
        <a href="mailto:programmerbusiness2@gmail.com" style={{ color: '#DC143C' }}>programmerbusiness2@gmail.com</a>
      </div>
    );
    return this.props.children;
  }
}

/* ─── Config ──────────────────────────────────────────────────────────────── */
const GROQ_URL   = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'llama-3.3-70b-versatile';
const API_KEY    = import.meta.env.VITE_GROQ_API_KEY || '';

const SYSTEM_PROMPT = `You are Alitron, the AI assistant embedded in Muhammad Ali's portfolio website.

About Muhammad Ali:
- Independent web developer, Islamabad, Pakistan · 5 years exp · 40+ projects · 80+ clients
- Self-taught; top-rated on Fiverr since 2023
- Specialises in cinematic, performant interfaces: fintech, dev-tooling, indie studios

Stack: React · Next.js · Astro · Node · Express · TypeScript · JavaScript · Python · SQL
       Tailwind · Framer Motion · GSAP · D3 · WebGL · Vite · Vercel · PostgreSQL · Prisma · tRPC

Projects (github.com/WrittenByAli):
• Personal Portfolio — design-focused, HTML/CSS/JS
• Mood Tracker — animated UI, auth, habit data
• Portfolio Generator — Node/Express/EJS/Multer
• Solar System — 3D orbital sim, vanilla JS
• UNO by Ali — C++ OOP console game
• Simon Game — HTML/CSS/JS, zero deps

Contact: programmerbusiness2@gmail.com · github.com/WrittenByAli · linkedin.com/in/muhammad-ali-b9261b209 · fiverr.com/users/ali_techwhiz
Reply time: <24h · Booking: Q3 2026

Rules: concise (<100 words unless needed) · bold **key terms** · no invented facts`;

/* ─── Fallback KB ─────────────────────────────────────────────────────────── */
const KB = {
  about:    ["Muhammad Ali is an independent web developer from **Islamabad** with 5 years of experience and 80+ clients. He builds cinematic, performant interfaces for fintech, tooling, and indie studios."],
  skills:   ["**Stack:** React · Next.js · Node · TypeScript · Tailwind · Framer Motion · GSAP · WebGL · Vite · Vercel · PostgreSQL. Designs in Figma, prototypes in browser."],
  projects: ["Six shipped projects on **github.com/WrittenByAli** — Personal Portfolio, Mood Tracker (animated UI/auth), Portfolio Generator (Node/Express), Solar System (3D vanilla JS), UNO by Ali (C++), Simon Game."],
  hire:     ["Muhammad is **booking for Q3 2026**. Email **programmerbusiness2@gmail.com** — reply in under 24h. Fiverr (*ali_techwhiz*) for packaged sprints."],
  contact:  ["**Email:** programmerbusiness2@gmail.com\n**GitHub:** WrittenByAli\n**LinkedIn:** muhammad-ali-b9261b209\n**Fiverr:** ali_techwhiz"],
  default:  ["I'm **Alitron** — Muhammad Ali's portfolio AI. Ask me about his work, stack, availability, or how to collaborate."],
};
const matchIntent = (s) => {
  s = s.toLowerCase();
  if (/\b(who|about|story|background|yourself)\b/.test(s)) return 'about';
  if (/\b(skill|tech|stack|framework|tool|language)\b/.test(s)) return 'skills';
  if (/\b(project|work|github|built|selected)\b/.test(s)) return 'projects';
  if (/\b(hire|book|freelanc|availab|cost|rate|fiverr)\b/.test(s)) return 'hire';
  if (/\b(contact|email|reach|message|connect|linkedin)\b/.test(s)) return 'contact';
  return 'default';
};

/* ─── Render **bold** and newlines ───────────────────────────────────────── */
function Rich({ text, strongColor = '#ffffff' }) {
  if (!text) return null;
  return (
    <>
      {String(text).split('\n').map((line, li) => (
        <span key={li} className={li > 0 ? 'block mt-1' : 'block'}>
          {line.split(/(\*\*[^*]+\*\*)/).map((chunk, ci) =>
            chunk.startsWith('**') && chunk.endsWith('**')
              ? <strong key={ci} style={{ color: strongColor, fontWeight: 700 }}>{chunk.slice(2, -2)}</strong>
              : chunk
          )}
        </span>
      ))}
    </>
  );
}

/* ─── Soundwave visualiser ────────────────────────────────────────────────── */
const BAR_HEIGHTS = [4, 7, 11, 16, 10, 20, 14, 8, 17, 12, 6, 14, 9, 5, 12, 18, 10, 7];
function Soundwave({ active }) {
  return (
    <div className="flex items-center gap-[2.5px]" style={{ height: 22 }}>
      {BAR_HEIGHTS.map((h, i) => (
        <motion.div
          key={i}
          className="rounded-full"
          style={{ width: 2, background: 'linear-gradient(to top, #8B0000, #DC143C)' }}
          animate={active
            ? { height: [h * 0.5, h * 2.2, h * 0.4, h * 1.7, h * 0.6],
                opacity: [0.7,    1,       0.5,     1,       0.7] }
            : { height: h * 0.25, opacity: 0.25 }
          }
          transition={{
            duration: 0.55 + (i % 4) * 0.12,
            repeat: Infinity,
            delay: i * 0.05,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

/* ─── Message bubbles ─────────────────────────────────────────────────────── */
function BotBubble({ text, isStream = false, C = {} }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16, y: 8 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
      className="flex gap-3 items-start"
    >
      <div className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center relative mt-0.5"
        style={{ background: 'rgba(139,0,0,0.3)', border: '1px solid rgba(220,20,60,0.5)' }}>
        <motion.div className="absolute inset-0 rounded-full"
          animate={{ boxShadow: ['0 0 0px rgba(220,20,60,0)', '0 0 8px rgba(220,20,60,0.4)', '0 0 0px rgba(220,20,60,0)'] }}
          transition={{ duration: 2.2, repeat: Infinity }} />
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: '#DC143C', fontWeight: 700 }}>A</span>
      </div>
      <div className="max-w-[82%] relative">
        <div className="absolute left-0 top-2 bottom-2 w-px rounded-full"
          style={{ background: 'linear-gradient(to bottom, transparent, rgba(220,20,60,0.6), transparent)' }} />
        <div className="pl-3 pr-4 py-3 rounded-r-xl rounded-bl-xl"
          style={{ background: C.botBg || 'rgba(15,3,3,0.85)', border: C.botBorder || '1px solid rgba(120,0,0,0.35)', backdropFilter: 'blur(12px)' }}>
          <div style={{ fontFamily: "'Fraunces', serif", fontSize: 14, lineHeight: 1.7, color: C.botText || 'rgba(236,232,222,0.9)' }}>
            <Rich text={text} strongColor={C.strongText || '#ffffff'}/>
            {isStream && (
              <span className="caret inline-block w-0.5 h-3.5 ml-0.5 align-middle rounded-sm" style={{ background: '#DC143C' }}/>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function UserBubble({ text, C = {} }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 16, y: 8 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
      className="flex justify-end"
    >
      <div className="max-w-[78%] px-4 py-2.5 rounded-l-xl rounded-br-xl"
        style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5, lineHeight: 1.65,
          color: C.userText || 'rgba(255,255,255,0.85)',
          background: C.userBg || 'rgba(139,0,0,0.18)',
          border: C.userBorder || '1px solid rgba(220,20,60,0.3)',
        }}>
        {text}
      </div>
    </motion.div>
  );
}

/* ─── Typing dots ─────────────────────────────────────────────────────────── */
function TypingDots() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      className="flex gap-3 items-start"
    >
      <div className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center"
        style={{ background: 'rgba(139,0,0,0.3)', border: '1px solid rgba(220,20,60,0.5)' }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: '#DC143C', fontWeight: 700 }}>A</span>
      </div>
      <div className="px-4 py-3 rounded-r-xl rounded-bl-xl flex items-center gap-1.5"
        style={{ background: 'rgba(15,3,3,0.85)', border: '1px solid rgba(120,0,0,0.35)' }}>
        {[0, 1, 2].map(i => (
          <motion.span key={i}
            className="block rounded-full"
            style={{ width: 5, height: 5, background: '#8B0000' }}
            animate={{ y: ['0%', '-60%', '0%'], background: ['#8B0000', '#DC143C', '#8B0000'] }}
            transition={{ duration: 0.55, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}
          />
        ))}
      </div>
    </motion.div>
  );
}

/* ─── Mic button ──────────────────────────────────────────────────────────── */
function MicButton({ active, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.88 }}
      title={active ? 'Stop voice input' : 'Voice input'}
      className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center relative"
      style={{
        background: active ? 'rgba(139,0,0,0.4)' : 'rgba(30,5,5,0.6)',
        border: `1px solid ${active ? 'rgba(220,20,60,0.7)' : 'rgba(120,0,0,0.4)'}`,
        transition: 'all 0.25s ease',
      }}
    >
      {active && (
        <motion.div className="absolute inset-0 rounded-full"
          animate={{ boxShadow: ['0 0 0 0px rgba(220,20,60,0.3)', '0 0 0 6px rgba(220,20,60,0)', '0 0 0 0px rgba(220,20,60,0)'] }}
          transition={{ duration: 1.2, repeat: Infinity }} />
      )}
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
        stroke={active ? '#DC143C' : 'rgba(220,20,60,0.55)'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
        <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
        <line x1="12" y1="19" x2="12" y2="23"/>
        <line x1="8"  y1="23" x2="16" y2="23"/>
      </svg>
    </motion.button>
  );
}

/* ─── Theme-aware color tokens ────────────────────────────────────────────── */
function useAlitronTheme() {
  const [isDark, setIsDark] = useState(
    () => document.documentElement.dataset.theme !== 'light'
  );
  useEffect(() => {
    const obs = new MutationObserver(() =>
      setIsDark(document.documentElement.dataset.theme !== 'light')
    );
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => obs.disconnect();
  }, []);
  return isDark;
}

/* ─── Main component ──────────────────────────────────────────────────────── */
export default function Alitron() {
  const isDark  = useAlitronTheme();
  const C = isDark ? {
    strongText:    '#ffffff',
    containerBg:  'linear-gradient(145deg,rgba(8,2,2,.97) 0%,rgba(12,3,3,.99) 60%,rgba(6,1,1,1) 100%)',
    containerBorder: '1px solid rgba(139,0,0,.45)',
    glow:          'radial-gradient(ellipse 80% 40% at 50% 0%,rgba(139,0,0,.12) 0%,transparent 70%)',
    boxShadow:    '0 0 0 1px rgba(220,20,60,.08),0 0 40px rgba(139,0,0,.18),0 0 80px rgba(100,0,0,.1),inset 0 1px 0 rgba(255,255,255,.04),inset 0 0 60px rgba(139,0,0,.04)',
    headerBorder: '1px solid rgba(139,0,0,.25)',
    headerBg:     'rgba(6,1,1,.6)',
    botBg:        'rgba(15,3,3,.85)',
    botBorder:    '1px solid rgba(120,0,0,.35)',
    botText:      'rgba(236,232,222,.9)',
    userBg:       'rgba(139,0,0,.18)',
    userBorder:   '1px solid rgba(220,20,60,.3)',
    userText:     'rgba(255,255,255,.85)',
    chipBg:       'rgba(139,0,0,.1)',
    chipBorder:   '1px solid rgba(139,0,0,.35)',
    chipText:     'rgba(220,20,60,.75)',
    promptBg:     'rgba(6,1,1,.6)',
    promptBorder: '1px solid rgba(139,0,0,.25)',
    promptColor:  '#DC143C',
    inputColor:   'rgba(255,255,255,.88)',
    subText:      'rgba(139,0,0,.7)',
    scanLine:     'linear-gradient(90deg,transparent,rgba(220,20,60,.6),transparent)',
    ambientGlow:  'rgba(139,0,0,.12)',
  } : {
    strongText:    '#0f0d0a',
    containerBg:  'linear-gradient(145deg,rgba(248,244,232,.97) 0%,rgba(239,234,222,.99) 60%,rgba(227,220,204,1) 100%)',
    containerBorder: '1px solid rgba(139,0,0,.3)',
    glow:          'radial-gradient(ellipse 80% 40% at 50% 0%,rgba(174,30,46,.07) 0%,transparent 70%)',
    boxShadow:    '0 0 0 1px rgba(174,30,46,.06),0 0 40px rgba(139,0,0,.1),inset 0 1px 0 rgba(255,255,255,.6)',
    headerBorder: '1px solid rgba(139,0,0,.15)',
    headerBg:     'rgba(239,234,222,.8)',
    botBg:        'rgba(210,200,178,.55)',
    botBorder:    '1px solid rgba(139,0,0,.18)',
    botText:      'rgba(26,22,18,.9)',
    userBg:       'rgba(174,30,46,.1)',
    userBorder:   '1px solid rgba(174,30,46,.25)',
    userText:     'rgba(26,22,18,.9)',
    chipBg:       'rgba(174,30,46,.08)',
    chipBorder:   '1px solid rgba(139,0,0,.25)',
    chipText:     'rgba(139,0,0,.8)',
    promptBg:     'rgba(227,220,204,.7)',
    promptBorder: '1px solid rgba(139,0,0,.15)',
    promptColor:  '#ae1e2e',
    inputColor:   'rgba(26,22,18,.88)',
    subText:      'rgba(139,0,0,.6)',
    scanLine:     'linear-gradient(90deg,transparent,rgba(174,30,46,.5),transparent)',
    ambientGlow:  'rgba(174,30,46,.07)',
  };

  const WELCOME = "ALITRON ONLINE. I'm Muhammad Ali's portfolio intelligence. Query my systems — projects, stack, availability, or anything else.";

  const [messages,   setMessages]   = useState([{ role: 'alitron', text: WELCOME, id: 0 }]);
  const [history,    setHistory]    = useState([]);
  const [input,      setInput]      = useState('');
  const [streaming,  setStreaming]  = useState(false);
  const [showTyping, setShowTyping] = useState(false);
  const [streamText, setStreamText] = useState('');
  const [micActive,  setMicActive]  = useState(false);
  const [focused,    setFocused]    = useState(false);

  const msgsRef    = useRef(null);
  const inputRef   = useRef(null);
  const abortRef   = useRef(null);
  const recogRef   = useRef(null);
  const idRef      = useRef(1);
  const mountedRef = useRef(true);  // prevents state updates after unmount

  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  /* Safe state setters — no-op if unmounted */
  const safeSet = useCallback((setter) => (...args) => {
    if (mountedRef.current) setter(...args);
  }, []);

  /* Auto-scroll messages container only */
  useEffect(() => {
    const el = msgsRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, streamText, showTyping]);

  /* ── Web Speech API ─────────────────────────────────────────────────────── */
  const toggleMic = useCallback(() => {
    if (micActive) {
      recogRef.current?.stop();
      setMicActive(false);
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert('Voice input not supported in this browser.'); return; }
    const r = new SR();
    r.continuous = false;
    r.interimResults = true;
    r.lang = 'en-US';
    r.onresult = (e) => {
      const t = Array.from(e.results).map(x => x[0].transcript).join('');
      setInput(t);
    };
    r.onend = () => setMicActive(false);
    r.onerror = () => setMicActive(false);
    recogRef.current = r;
    r.start();
    setMicActive(true);
  }, [micActive]);

  /* ── Groq streaming ─────────────────────────────────────────────────────── */
  const callGroq = useCallback(async (userText, hist) => {
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    const res = await fetch(GROQ_URL, {
      method: 'POST', signal: ctrl.signal,
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${API_KEY}` },
      body: JSON.stringify({
        model: GROQ_MODEL, stream: true, max_tokens: 280,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...hist,
          { role: 'user', content: userText },
        ],
      }),
    });
    if (!res.ok) throw new Error(`Groq ${res.status}`);
    const reader = res.body.getReader();
    const dec    = new TextDecoder();
    let full = '';
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      for (const line of dec.decode(value).split('\n').filter(l => l.startsWith('data: '))) {
        const d = line.slice(6).trim();
        if (d === '[DONE]') break;
        try { const delta = JSON.parse(d).choices?.[0]?.delta?.content; if (delta) { full += delta; setStreamText(full); } } catch {}
      }
    }
    return full;
  }, []);

  /* ── Fallback ───────────────────────────────────────────────────────────── */
  const callFallback = useCallback((userText) => new Promise((resolve, reject) => {
    const response = KB[matchIntent(userText)][0] || '';
    let i = 0;
    const id = setInterval(() => {
      if (!mountedRef.current) { clearInterval(id); reject(new Error('unmounted')); return; }
      i++;
      setStreamText(response.slice(0, i));
      if (i >= response.length) { clearInterval(id); resolve(response); }
    }, 10);
  }), []);

  /* ── Send ───────────────────────────────────────────────────────────────── */
  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || streaming) return;

    if (mountedRef.current) {
      setMessages(prev => [...prev, { role: 'user', text, id: idRef.current++ }]);
      setInput('');
      setStreaming(true);
      setShowTyping(true);
      setStreamText('');
    }

    const newHist = [...history, { role: 'user', content: text }];
    await new Promise(r => setTimeout(r, 480 + Math.random() * 380));
    if (mountedRef.current) setShowTyping(false);

    try {
      const raw   = API_KEY ? await callGroq(text, history) : await callFallback(text);
      /* Always ensure reply is a non-null string before storing */
      const reply = typeof raw === 'string' ? raw : String(raw ?? 'No response.');
      if (mountedRef.current) {
        setMessages(prev => [...prev, { role: 'alitron', text: reply, id: idRef.current++ }]);
        setHistory([...newHist, { role: 'assistant', content: reply }]);
      }
    } catch (err) {
      const isAbort = err.name === 'AbortError' || err.message === 'unmounted';
      if (!isAbort && mountedRef.current) {
        setMessages(prev => [...prev, {
          role: 'alitron',
          text: 'Connection issue. Email **programmerbusiness2@gmail.com** directly.',
          id: idRef.current++,
        }]);
      }
    } finally {
      if (mountedRef.current) {
        setStreamText('');
        setStreaming(false);
        setShowTyping(false);
      }
      abortRef.current = null;
    }
  }, [input, streaming, history, callGroq, callFallback]);

  const onKey = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } };

  const CHIPS = [
    '[ projects ]', '[ tech stack ]', '[ hire me ]', '[ contact ]', '[ about ]'
  ];

  return (
    <ChatErrorBoundary>
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col overflow-hidden h-[460px] sm:h-[520px] md:h-[580px] relative"
      style={{
        background: C.containerBg,
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderRadius: 16,
        border: C.containerBorder,
        boxShadow: C.boxShadow,
      }}
    >
      {/* Ambient inner glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none rounded-2xl"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ background: `radial-gradient(ellipse 80% 40% at 50% 0%, ${C.ambientGlow} 0%, transparent 70%)` }}
      />

      {/* ── Header ──────────────────────────────────────────────────────────── */}
      <div className="shrink-0 relative px-5 py-4 flex items-center justify-between"
        style={{ borderBottom: C.headerBorder, background: 'transparent' }}>

        {/* Scanning line at header bottom */}
        <motion.div
          className="absolute bottom-0 left-0 h-px w-full origin-left"
          style={{ background: C.scanLine }}
          animate={{ scaleX: [0, 1, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            {/* Red dot */}
            <motion.div className="w-2 h-2 rounded-full"
              style={{ background: '#DC143C', boxShadow: '0 0 6px #DC143C' }}
              animate={{ opacity: [1, 0.3, 1], scale: [1, 0.8, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }} />
            {/* Name */}
            <span style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 18,
              fontWeight: 500,
              fontStyle: 'italic',
              letterSpacing: '-0.02em',
              color: isDark ? '#F5F5F5' : '#1a1612',
              textShadow: '0 0 20px rgba(220,20,60,0.3)',
            }}>
              Alitron
            </span>
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 9,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: C.chipText,
              marginTop: 2,
            }}>
              {API_KEY ? '/ groq · llama-3.3' : '/ intelligence'}
            </span>
          </div>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 9,
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: C.subText,
          }}>
            PORTFOLIO AI · v1.0
          </span>
        </div>

        {/* Soundwave + status */}
        <div className="flex items-center gap-3">
          <Soundwave active={micActive || streaming} />
          <motion.div
            className="flex items-center gap-1.5"
            style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase' }}
          >
            <motion.span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: '#22c55e' }}
              animate={{ opacity: [1, 0.2, 1], boxShadow: ['0 0 4px #22c55e', '0 0 0px #22c55e', '0 0 4px #22c55e'] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span style={{ color: '#22c55e' }}>ONLINE</span>
          </motion.div>
        </div>
      </div>

      {/* ── Messages ────────────────────────────────────────────────────────── */}
      <div
        ref={msgsRef}
        className="flex-1 overflow-y-auto px-5 py-4 space-y-4"
        style={{ scrollbarWidth: 'thin', scrollbarColor: `${C.subText} transparent` }}
      >
        <AnimatePresence initial={false}>
          {messages.map(msg =>
            msg.role === 'alitron'
              ? <BotBubble key={msg.id} text={msg.text} C={C}/>
              : <UserBubble key={msg.id} text={msg.text} C={C}/>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showTyping && <TypingDots key="typing"/>}
        </AnimatePresence>

        <AnimatePresence>
          {streaming && !showTyping && streamText && (
            <BotBubble key="stream" text={streamText} isStream C={C}/>
          )}
        </AnimatePresence>
      </div>

      {/* ── Suggestion chips ────────────────────────────────────────────────── */}
      <div className="shrink-0 px-5 py-2.5 flex gap-2 overflow-x-auto"
        style={{ borderTop: C.headerBorder, scrollbarWidth: 'none' }}>
        {CHIPS.map((chip, i) => (
          <motion.button
            key={chip}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + i * 0.07 }}
            whileHover={{ y: -2, boxShadow: '0 0 12px rgba(139,0,0,0.4)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => { setInput(chip.replace(/\[|\]/g, '').trim()); setTimeout(() => inputRef.current?.focus(), 0); }}
            className="shrink-0 px-3 py-1.5 rounded"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: C.chipText,
              background: C.chipBg,
              border: C.chipBorder,
              whiteSpace: 'nowrap',
              transition: 'all 0.2s ease',
            }}
          >
            {chip}
          </motion.button>
        ))}
      </div>

      {/* ── Command prompt input ─────────────────────────────────────────────── */}
      <div className="shrink-0 px-5 py-3.5 flex items-center gap-3"
        style={{ borderTop: C.promptBorder, background: C.promptBg }}>

        {/* >>> prompt */}
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 13,
          fontWeight: 700,
          color: C.promptColor,
          textShadow: '0 0 8px rgba(220,20,60,0.6)',
          letterSpacing: '0.05em',
          userSelect: 'none',
          flexShrink: 0,
        }}>
          &gt;&gt;&gt;
        </span>

        {/* Input */}
        <div className="flex-1 relative">
          <input
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={onKey}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="enter command…"
            disabled={streaming}
            style={{
              width: '100%',
              background: 'transparent',
              border: 'none',
              outline: 'none',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13,
              color: C.inputColor,
              caretColor: C.promptColor,
              letterSpacing: '0.04em',
            }}
            className="placeholder:text-[rgba(139,0,0,0.4)] disabled:opacity-40"
          />
          {/* Focus glow line */}
          <motion.div
            className="absolute bottom-0 left-0 h-px rounded-full"
            style={{ background: 'linear-gradient(90deg, #8B0000, #DC143C)' }}
            animate={{ width: focused ? '100%' : '0%', opacity: focused ? 1 : 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        {/* Mic */}
        <MicButton active={micActive} onClick={toggleMic}/>

        {/* Send */}
        <motion.button
          onClick={send}
          disabled={!input.trim() || streaming}
          whileHover={{ scale: 1.08, boxShadow: '0 0 16px rgba(220,20,60,0.5)' }}
          whileTap={{ scale: 0.88 }}
          className="shrink-0 w-8 h-8 rounded flex items-center justify-center disabled:opacity-20"
          style={{
            background: 'rgba(139,0,0,0.4)',
            border: '1px solid rgba(220,20,60,0.5)',
            transition: 'all 0.2s ease',
          }}
        >
          <motion.svg
            width="12" height="12" viewBox="0 0 24 24" fill="none"
            stroke="#DC143C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            animate={streaming ? { rotate: 360 } : { rotate: 0 }}
            transition={streaming ? { duration: 1, repeat: Infinity, ease: 'linear' } : {}}
          >
            {streaming
              ? <circle cx="12" cy="12" r="9" strokeDasharray="4 2"/>
              : <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>
            }
          </motion.svg>
        </motion.button>
      </div>
    </motion.div>
    </ChatErrorBoundary>
  );
}
