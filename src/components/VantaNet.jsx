import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const DARK_CONFIG  = { color: 0xe1233a, backgroundColor: 0x080809 };
const LIGHT_CONFIG = { color: 0xae1e2e, backgroundColor: 0xefeade };

export default function VantaNet({ theme = 'dark' }) {
  const containerRef = useRef(null);
  const effectRef    = useRef(null);
  const cleanupRef   = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    window.THREE = THREE;
    let cancelled = false;

    import('vanta/dist/vanta.dots.min').then((mod) => {
      if (cancelled || !containerRef.current) return;
      const VANTA = mod.default ?? mod;
      const cfg   = theme === 'dark' ? DARK_CONFIG : LIGHT_CONFIG;

      effectRef.current = VANTA({
        el:              containerRef.current,
        THREE,
        mouseControls:   false,   // we handle mouse ourselves
        touchControls:   false,
        gyroControls:    false,
        minHeight:       200,
        minWidth:        200,
        scale:           1.0,
        scaleMobile:     1.0,
        color:           cfg.color,
        color2:          cfg.color,
        backgroundColor: cfg.backgroundColor,
        size:            3.5,
        spacing:         35,
        showLines:       false,
      });

      /* ── Custom camera animation ──────────────────────────────────────
       * Goal: near-static when mouse is idle, reacts smoothly to movement.
       *
       * Strategy:
       *   - Track mouse position and velocity
       *   - Override vanta's onUpdate to drive the camera ourselves
       *   - Idle: extremely slow sine-wave drift (barely perceptible)
       *   - Mouse active: camera lerps toward mouse-mapped position
       * ────────────────────────────────────────────────────────────────── */
      const effect = effectRef.current;
      if (!effect) return;

      let mouseTargetX = 0, mouseTargetY = 0;
      let camSmoothX   = 0, camSmoothY   = 0;
      let lastMoveTime = 0;
      const IDLE_STRENGTH  = 0.18;  // how much the idle drift moves the camera
      const MOUSE_STRENGTH = 6;     // how much full-width mouse movement shifts camera
      const LERP_IDLE      = 0.025; // slow lerp when idle
      const LERP_ACTIVE    = 0.055; // faster lerp when mouse is moving

      const onMouseMove = (e) => {
        mouseTargetX = (e.clientX / window.innerWidth  - 0.5) * MOUSE_STRENGTH;
        mouseTargetY = -(e.clientY / window.innerHeight - 0.5) * MOUSE_STRENGTH * 0.7;
        lastMoveTime = performance.now();
      };
      window.addEventListener('mousemove', onMouseMove, { passive: true });

      // Replace vanta's onUpdate — called every frame by vanta's RAF loop
      effect.onUpdate = function () {
        if (!this.camera) return;

        const now        = performance.now();
        const timeSince  = now - lastMoveTime;           // ms since last mouse move
        const mouseActive = timeSince < 800;              // "active" window = 800ms

        // Idle drift: very slow, low-amplitude sine wave
        const t     = now * 0.00018;
        const idleX = Math.sin(t)        * IDLE_STRENGTH;
        const idleY = Math.cos(t * 0.71) * IDLE_STRENGTH * 0.6;

        const targetX = mouseTargetX + idleX;
        const targetY = mouseTargetY + idleY;
        const lerpT   = mouseActive ? LERP_ACTIVE : LERP_IDLE;

        camSmoothX += (targetX - camSmoothX) * lerpT;
        camSmoothY += (targetY - camSmoothY) * lerpT;

        this.camera.position.x = camSmoothX;
        this.camera.position.y = camSmoothY;
        if (this.scene) this.camera.lookAt(this.scene.position);
      };

      cleanupRef.current = () => {
        window.removeEventListener('mousemove', onMouseMove);
      };
    });

    return () => {
      cancelled = true;
      if (cleanupRef.current) { cleanupRef.current(); cleanupRef.current = null; }
      if (effectRef.current)  { effectRef.current.destroy(); effectRef.current = null; }
    };
  }, [theme]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  );
}
