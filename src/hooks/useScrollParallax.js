import { useRef, useEffect } from 'react';

export function useScrollParallax(depth = 0.15) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf;
    let target = 0, current = 0;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const mid  = rect.top + rect.height / 2 - window.innerHeight / 2;
      target = mid * depth;
    };

    const tick = () => {
      current += (target - current) * 0.08;
      el.style.transform = `translate3d(0, ${current.toFixed(2)}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', measure, { passive: true });
    measure();
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', measure);
      cancelAnimationFrame(raf);
    };
  }, [depth]);

  return ref;
}
