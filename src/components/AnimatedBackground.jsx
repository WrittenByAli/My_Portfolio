import { useEffect, useRef } from 'react';

/* ─────────────────────────────────────────────────────────────────────────────
 * AnimatedBackground
 * variant: 'studio' | 'selected' | 'manifesto' | 'signal'
 *
 * Layers:
 *   1. Canvas — particle system with mouse repulsion + connection lines
 *   2. CSS    — large blurred gradient orbs drifting via keyframe animation
 *   3. CSS    — faint scan line (manifesto only)
 * ───────────────────────────────────────────────────────────────────────────── */

const CONFIGS = {
  studio: {
    count: 90, speed: 0.28, connectDist: 130, accentRatio: 0.35,
    orbs: [
      { x: 12, y: 25,  w: 600, h: 500, color: 'var(--accent)', op: 0.09, dur: 22 },
      { x: 78, y: 55,  w: 450, h: 450, color: '80 100 255',    op: 0.06, dur: 28 },
      { x: 50, y: 85,  w: 550, h: 400, color: 'var(--accent)', op: 0.05, dur: 34 },
    ],
  },
  selected: {
    count: 70, speed: 0.22, connectDist: 110, accentRatio: 0.25,
    orbs: [
      { x: 20, y: 15,  w: 500, h: 500, color: '80 60 200',     op: 0.07, dur: 30 },
      { x: 82, y: 70,  w: 400, h: 400, color: 'var(--accent)', op: 0.06, dur: 24 },
      { x: 45, y: 90,  w: 480, h: 360, color: '60 160 200',    op: 0.05, dur: 38 },
    ],
  },
  manifesto: {
    count: 140, speed: 0.42, connectDist: 160, accentRatio: 0.55,
    orbs: [
      { x: 5,  y: 10,  w: 700, h: 600, color: 'var(--accent)', op: 0.12, dur: 18 },
      { x: 75, y: 40,  w: 550, h: 550, color: 'var(--accent)', op: 0.08, dur: 22 },
      { x: 40, y: 75,  w: 600, h: 500, color: '200 60 80',     op: 0.07, dur: 28 },
      { x: 90, y: 85,  w: 400, h: 400, color: '255 80 40',     op: 0.05, dur: 32 },
    ],
  },
  signal: {
    count: 55, speed: 0.18, connectDist: 100, accentRatio: 0.2,
    orbs: [
      { x: 30, y: 20,  w: 420, h: 420, color: 'var(--accent)', op: 0.06, dur: 36 },
      { x: 75, y: 75,  w: 380, h: 380, color: '80 100 200',    op: 0.05, dur: 28 },
    ],
  },
};

function getAccent() {
  const style = getComputedStyle(document.documentElement);
  return style.getPropertyValue('--accent').trim() || '225 35 58';
}
function getFg() {
  const style = getComputedStyle(document.documentElement);
  return style.getPropertyValue('--fg').trim() || '236 232 222';
}

export default function AnimatedBackground({ variant = 'studio' }) {
  const canvasRef = useRef(null);
  const cfg = CONFIGS[variant] || CONFIGS.studio;

  /* ── Canvas particle system ─────────────────────────────────────────────── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMouse = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    window.addEventListener('mousemove', onMouse, { passive: true });

    // Build particles
    const particles = Array.from({ length: cfg.count }, () => ({
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * cfg.speed,
      vy: (Math.random() - 0.5) * cfg.speed,
      r:  Math.random() * 1.4 + 0.4,
      op: Math.random() * 0.45 + 0.08,
      isAccent: Math.random() < cfg.accentRatio,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const accent = getAccent();
      const fg     = getFg();

      for (const p of particles) {
        // Mouse repulsion
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const d  = Math.hypot(dx, dy);
        if (d < 90) {
          const f = (90 - d) / 90 * 0.025;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }

        // Speed cap
        const spd = Math.hypot(p.vx, p.vy);
        if (spd > cfg.speed * 2.2) { p.vx *= 0.92; p.vy *= 0.92; }

        // Move + wrap
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0)  p.x = canvas.width;
        if (p.x > canvas.width)  p.x = 0;
        if (p.y < 0)  p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Draw dot
        const col = p.isAccent ? `rgb(${accent})` : `rgb(${fg})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = col.replace('rgb', 'rgba').replace(')', `, ${p.op})`);
        ctx.fill();
      }

      // Connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < cfg.connectDist) {
            const op = (1 - dist / cfg.connectDist) * 0.12;
            const isA = particles[i].isAccent || particles[j].isAccent;
            const col = isA ? accent : fg;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(${col}, ${op})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouse);
    };
  }, [variant, cfg]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: variant === 'manifesto' ? 0.75 : 0.55 }}
      />

      {/* Floating gradient orbs */}
      {cfg.orbs.map((o, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            left:  `${o.x}%`,
            top:   `${o.y}%`,
            width:  o.w,
            height: o.h,
            transform: 'translate(-50%, -50%)',
            background: o.color.includes('var')
              ? `radial-gradient(circle, rgb(var(${o.color.slice(4, -1)}) / ${o.op}) 0%, transparent 70%)`
              : `radial-gradient(circle, rgba(${o.color}, ${o.op}) 0%, transparent 70%)`,
            filter: 'blur(40px)',
            animation: `orbDrift${(i % 3) + 1} ${o.dur}s ease-in-out infinite alternate`,
          }}
        />
      ))}

      {/* Manifesto-only: horizontal scan line */}
      {variant === 'manifesto' && (
        <div
          className="absolute inset-x-0 h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, rgb(var(--accent) / .35), transparent)',
            animation: 'scanLine 8s linear infinite',
          }}
        />
      )}
    </div>
  );
}
