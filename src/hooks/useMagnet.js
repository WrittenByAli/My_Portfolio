import { useRef, useEffect } from 'react';

/*
 * Global registry of all mounted magnet elements.
 * On every mousemove, each magnet checks whether it is the CLOSEST
 * one to the cursor. Only the closest one pulls — all others return
 * to center. This completely prevents adjacent magnets from fighting.
 */
const REGISTRY = new Set();

export function useMagnet({ strength = 0.32, radius = 90 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    REGISTRY.add(el);

    let raf;
    let tx = 0, ty = 0, cx = 0, cy = 0;

    const onMove = (e) => {
      const r        = el.getBoundingClientRect();
      const centerX  = r.left + r.width  / 2;
      const centerY  = r.top  + r.height / 2;
      const dist     = Math.hypot(e.clientX - centerX, e.clientY - centerY);
      const maxDist  = radius + Math.max(r.width, r.height) / 2;

      // Outside activation radius → snap to rest
      if (dist > maxDist) { tx = 0; ty = 0; return; }

      // Find closest magnet to the cursor among all registered elements
      let closestEl = el, closestDist = dist;
      for (const other of REGISTRY) {
        if (other === el) continue;
        const or = other.getBoundingClientRect();
        const od = Math.hypot(
          e.clientX - (or.left + or.width  / 2),
          e.clientY - (or.top  + or.height / 2),
        );
        if (od < closestDist) { closestEl = other; closestDist = od; }
      }

      // Only activate if this element is the closest
      if (closestEl !== el) { tx = 0; ty = 0; return; }

      // Pull toward cursor, fade out near the edge of the radius
      const falloff = 1 - dist / maxDist;
      tx = (e.clientX - centerX) * strength * falloff;
      ty = (e.clientY - centerY) * strength * falloff;
    };

    const tick = () => {
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      el.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      REGISTRY.delete(el);
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [strength, radius]);

  return ref;
}
