import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/* ─────────────────────────────────────────────────────────────────────────────
 * BackgroundCanvas
 *
 * Effect #1 (always on): Drifting flow-field dust
 *   ~100 tiny particles following layered sin/cos vector fields at ~6-9% opacity.
 *   Reads like dust in a film-projector beam. Trails created by partial canvas clear.
 *
 * Effect #2 (toggle): Slow wireframe orbit
 *   Icosahedron (~detail-1) rotating very slowly at 5% opacity behind the hero.
 *   Uses THREE.js already in the bundle.
 *
 * Effect #3 (toggle): Cursor-followed radial mask on gridlines
 *   The existing gridlines pattern with its radial mask centre following the cursor
 *   with heavy lag (lerp 0.035). Costs nothing — no new geometry.
 * ───────────────────────────────────────────────────────────────────────────── */

/* Layered sin/cos field — smooth, no dependencies, looks like perlin flow */
function fieldAngle(x, y, t) {
  const k = 0.0048;
  return (
    Math.sin(x * k          + t * 0.21) * Math.PI * 1.1 +
    Math.cos(y * k * 0.88   + t * 0.15) * Math.PI * 0.75 +
    Math.sin((x + y) * k * 0.55 + t * 0.10) * Math.PI * 0.4
  );
}

export default function BackgroundCanvas({ theme = 'dark', showWireframe = false, showGridMask = false }) {
  const dustRef    = useRef(null);
  const gridRef    = useRef(null);
  const mouseRef   = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const maskPosRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  /* ── Effect #1: Flow-field dust ────────────────────────────────────────── */
  useEffect(() => {
    const canvas = dustRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    /* Velocity ref decays each frame — prevents stale direction lingering */
    const velRef = { vx: 0, vy: 0 };

    const updateMouse = (x, y) => {
      const prev = mouseRef.current;
      velRef.vx = x - prev.x;
      velRef.vy = y - prev.y;
      mouseRef.current = { x, y };
    };

    const onMouse = (e) => updateMouse(e.clientX, e.clientY);
    const onTouch = (e) => {
      const t = e.touches[0];
      if (t) updateMouse(t.clientX, t.clientY);
    };

    window.addEventListener('mousemove', onMouse, { passive: true });
    window.addEventListener('touchmove',  onTouch, { passive: true });

    /* Two layers: fine dust (fg-colored) + accent sparks (red) */
    const DUST_N   = 90;
    const SPARK_N  = 12;

    const mkDust  = () => ({
      x:       Math.random() * canvas.width,
      y:       Math.random() * canvas.height,
      life:    Math.random(),
      maxLife: 0.6  + Math.random() * 0.5,
      speed:   0.22 + Math.random() * 0.36,
      size:    0.6  + Math.random() * 1.1,
      isSpark: false,
    });
    const mkSpark = () => ({
      x:       Math.random() * canvas.width,
      y:       Math.random() * canvas.height,
      life:    Math.random(),
      maxLife: 0.4  + Math.random() * 0.4,
      speed:   0.18 + Math.random() * 0.28,
      size:    0.9  + Math.random() * 1.4,
      isSpark: true,
    });

    const particles = [
      ...Array.from({ length: DUST_N  }, mkDust),
      ...Array.from({ length: SPARK_N }, mkSpark),
    ];

    let t   = Math.random() * 100;
    let raf;

    const tick = () => {
      t += 0.003;
      const isDark  = document.documentElement.dataset.theme !== 'light';
      const bgCol   = isDark ? '8,8,9'       : '239,234,222';
      const dustCol = isDark ? '236,232,222' : '26,22,18';
      const accentCol = '225,35,58';

      /* Faster fade = shorter, subtler trails */
      ctx.fillStyle = `rgba(${bgCol},0.07)`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      /* Decay velocity so direction fades when pointer stops */
      velRef.vx *= 0.88;
      velRef.vy *= 0.88;

      const mouse    = mouseRef.current;
      const mouseSpd = Math.hypot(velRef.vx, velRef.vy);
      const MOUSE_R  = 200; // influence radius (px)

      for (const p of particles) {
        const angle = fieldAngle(p.x, p.y, t);
        let vx = Math.cos(angle) * p.speed;
        let vy = Math.sin(angle) * p.speed;

        /* Steer particles toward pointer direction within MOUSE_R */
        if (mouseSpd > 0.8) {
          const dx   = p.x - mouse.x;
          const dy   = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < MOUSE_R) {
            const influence = (1 - dist / MOUSE_R) * 0.22;
            const norm = mouseSpd;
            vx += (velRef.vx / norm) * p.speed * influence * 2.8;
            vy += (velRef.vy / norm) * p.speed * influence * 2.8;
          }
        }

        p.x    += vx;
        p.y    += vy;
        p.life += p.isSpark ? 0.003 : 0.0022;

        if (p.x < -2)                p.x = canvas.width  + 2;
        if (p.x > canvas.width  + 2) p.x = -2;
        if (p.y < -2)                p.y = canvas.height + 2;
        if (p.y > canvas.height + 2) p.y = -2;

        if (p.life > p.maxLife) {
          Object.assign(p, p.isSpark ? mkSpark() : mkDust(), { life: 0 });
        }

        const wave  = Math.sin((p.life / p.maxLife) * Math.PI);
        /* Dust: up to 6%. Sparks: up to 10% — present but not distracting */
        const alpha = wave * (p.isSpark ? 0.10 : 0.06);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.isSpark ? accentCol : dustCol},${alpha.toFixed(3)})`;
        ctx.fill();
      }

      /* ── Cursor lag for grid mask (computed here, inside shared RAF) ─── */
      if (showGridMask && gridRef.current) {
        const m   = maskPosRef.current;
        const tgt = mouseRef.current;
        m.x += (tgt.x - m.x) * 0.035;   // heavy lag — feels architectural
        m.y += (tgt.y - m.y) * 0.035;

        const mask = `radial-gradient(circle 380px at ${m.x.toFixed(1)}px ${m.y.toFixed(1)}px, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.1) 70%, transparent 100%)`;
        gridRef.current.style.maskImage       = mask;
        gridRef.current.style.WebkitMaskImage = mask;
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('touchmove', onTouch);
    };
  }, [theme, showGridMask]);

  /* ── Effect #2: Wireframe orbit ────────────────────────────────────────── */
  useEffect(() => {
    if (!showWireframe) return;

    const container = document.createElement('div');
    Object.assign(container.style, {
      position:       'fixed',
      inset:          '0',
      pointerEvents:  'none',
      zIndex:         '0',
      opacity:        '0.055',
      transition:     'opacity .6s ease',
    });
    document.body.appendChild(container);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 1, 3000);
    camera.position.z = 700;

    const isDark  = document.documentElement.dataset.theme !== 'light';
    const geo     = new THREE.IcosahedronGeometry(300, 1);
    const wire    = new THREE.WireframeGeometry(geo);
    const mat     = new THREE.LineBasicMaterial({ color: isDark ? 0xffffff : 0x000000 });
    const mesh    = new THREE.LineSegments(wire, mat);
    scene.add(mesh);

    let raf;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      mesh.rotation.x += 0.00018;
      mesh.rotation.y += 0.00028;
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(animate);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      geo.dispose();
      mat.dispose();
      container.remove();
    };
  }, [showWireframe, theme]);

  return (
    <>
      {/* Effect #1 — always on */}
      <canvas
        ref={dustRef}
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      />

      {/* Effect #3 — cursor-reactive gridlines */}
      {showGridMask && (
        <div
          ref={gridRef}
          className="fixed inset-0 pointer-events-none gridlines"
          style={{ zIndex: 0, opacity: 0.7 }}
          aria-hidden="true"
        />
      )}
    </>
  );
}
