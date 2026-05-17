import { useRef, useState, useEffect } from 'react';

/*
 * HeroPortrait
 *
 * Velocity-driven clip-path reveal + 3D tilt card.
 * Layer 1: /images/me.jpeg       (professional headshot — always visible)
 * Layer 2: /images/daredevil.png (revealed as a circle that follows the cursor)
 *
 * Both images share identical layout/crop rules so facial landmarks stay
 * geometrically locked regardless of source resolution:
 *   absolute inset-0 w-full h-full object-cover object-[center_5%]
 *
 * The clip-path circle expands with cursor velocity and contracts on leave.
 * All animation runs in a requestAnimationFrame loop — no React state is set
 * at 60fps; only the clip-path string and tilt transform are mutated directly.
 */
export default function HeroPortrait() {
  const containerRef = useRef(null); // tracks mouse events + clip-path target
  const surfaceRef   = useRef(null); // 3D tilt target

  const [pos,    setPos]    = useState({ x: 0.5, y: 0.5 });
  const [radius, setRadius] = useState(0);
  const [active, setActive] = useState(false);
  const [box,    setBox]    = useState({ w: 1, h: 1 });

  const s = useRef({
    targetX: 0.5, targetY: 0.5, x: 0.5, y: 0.5,
    vR: 0, curR: 0, tgtR: 0,
    lastT: 0, lastX: 0, lastY: 0, lastMoveT: 0,
    speed: 0, inside: false,
  });

  useEffect(() => {
    const el   = containerRef.current;
    const surf = surfaceRef.current;
    if (!el || !surf) return;

    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      setBox({ w: r.width, h: r.height });
    });
    ro.observe(el);

    const BASE = 78, MAX_SCALE = 3.0;
    let raf;

    const tick = (t) => {
      const st = s.current;
      const dt = Math.max(1, t - (st.lastT || t));
      st.lastT = t;

      st.x += (st.targetX - st.x) * 0.22;
      st.y += (st.targetY - st.y) * 0.22;

      st.speed *= Math.pow(0.86, dt / 16);
      const sp = Math.min(1, st.speed / 1.6);
      st.tgtR = st.inside ? BASE * (1 + (MAX_SCALE - 1) * sp) : 0;
      st.vR   = (st.vR + (st.tgtR - st.curR) * 0.18) * 0.72;
      st.curR += st.vR;

      setPos({ x: st.x, y: st.y });
      setRadius(st.curR);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onMove = (e) => {
      const r   = el.getBoundingClientRect();
      const st  = s.current;
      const px  = (e.clientX - r.left) / r.width;
      const py  = (e.clientY - r.top)  / r.height;
      const now = performance.now();

      if (st.lastMoveT) {
        const dist = Math.hypot((px - st.lastX) * r.width, (py - st.lastY) * r.height);
        const ddt  = Math.max(1, now - st.lastMoveT);
        st.speed   = Math.max(st.speed * 0.6 + (dist / ddt) * 0.9, dist / ddt);
      }
      st.lastX = px; st.lastY = py; st.lastMoveT = now;
      st.targetX = Math.max(0, Math.min(1, px));
      st.targetY = Math.max(0, Math.min(1, py));
      st.inside  = true;
      setActive(true);

      // 3D tilt on the surface wrapper
      const nx = px - 0.5, ny = py - 0.5;
      surf.style.transform = `perspective(1100px) rotateY(${nx * 9}deg) rotateX(${-ny * 9}deg) translateZ(0)`;
    };

    const onLeave = () => {
      s.current.inside = false;
      setActive(false);
      surf.style.transform = 'perspective(1100px) rotateY(0) rotateX(0)';
    };

    const onEnter = () => { s.current.inside = true; setActive(true); };

    el.addEventListener('pointermove',  onMove);
    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointerleave', onLeave);
    /* pointerdown ensures the reveal activates on the first tap/touch
       before any pointermove fires on mobile */
    el.addEventListener('pointerdown',  onEnter);
    el.addEventListener('pointerup',    onLeave);
    el.addEventListener('pointercancel', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener('pointermove',   onMove);
      el.removeEventListener('pointerenter',  onEnter);
      el.removeEventListener('pointerleave',  onLeave);
      el.removeEventListener('pointerdown',   onEnter);
      el.removeEventListener('pointerup',     onLeave);
      el.removeEventListener('pointercancel', onLeave);
    };
  }, []);

  const cx   = pos.x * box.w;
  const cy   = pos.y * box.h;
  const clip = `circle(${Math.max(0, radius)}px at ${cx}px ${cy}px)`;

  return (
    <div className="relative w-[18rem] sm:w-80 md:w-[26rem] aspect-[5/7] mx-auto md:mx-0 perspective">
      {/* Tilt wrapper */}
      <div
        ref={surfaceRef}
        className="relative w-full h-full tilt-3d"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Photo plate — elevated in Z for depth */}
        <div
          ref={containerRef}
          data-cursor="drag"
          data-cursor-text="MOVE TO REVEAL"
          className="relative w-full h-full rounded overflow-hidden bg-[#0a0908] photo-frame"
          style={{ transform: 'translateZ(40px)', touchAction: 'none' }}
        >
          {/* ── Layer 1 · Me (base, always visible on top) ───────────────── */}
          <img
            src="/images/me.png"
            alt="Muhammad Ali"
            className="absolute inset-0 w-full h-full object-cover object-[center_5%]"
            draggable={false}
          />

          {/* ── Layer 2 · Batman (revealed via clip-path circle) ─────────── */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ clipPath: clip, WebkitClipPath: clip, willChange: 'clip-path' }}
          >
            <img
              src="/images/batman.png"
              alt="Persona"
              className="absolute inset-0 w-full h-full object-cover object-[center_5%]"
              draggable={false}
            />
            {/* Ring glow at reveal boundary */}
            <div
              className="reveal-ring absolute pointer-events-none rounded-full"
              style={{
                left: cx - radius, top: cy - radius,
                width: radius * 2, height: radius * 2,
                boxShadow: '0 0 0 1px rgba(255,48,65,.5), 0 0 30px 6px rgba(255,48,65,.22)',
                opacity: active ? 1 : 0,
              }}
            />
          </div>

        </div>
      </div>
    </div>
  );
}
