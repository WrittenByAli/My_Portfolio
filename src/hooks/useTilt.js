import { useRef, useEffect } from 'react';

export function useTilt({ max = 8, scale = 1 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let rect = el.getBoundingClientRect();

    const onEnter = () => { rect = el.getBoundingClientRect(); };
    const onMove  = (e) => {
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      el.style.transform = `perspective(1100px) rotateY(${x * max}deg) rotateX(${-y * max}deg) scale(${scale})`;
    };
    const reset = () => {
      el.style.transform = `perspective(1100px) rotateY(0) rotateX(0) scale(1)`;
    };

    el.addEventListener('pointerenter',  onEnter);
    el.addEventListener('pointermove',   onMove);
    el.addEventListener('pointerleave',  reset);
    el.addEventListener('pointerup',     reset);
    el.addEventListener('pointercancel', reset);
    return () => {
      el.removeEventListener('pointerenter',  onEnter);
      el.removeEventListener('pointermove',   onMove);
      el.removeEventListener('pointerleave',  reset);
      el.removeEventListener('pointerup',     reset);
      el.removeEventListener('pointercancel', reset);
    };
  }, [max, scale]);

  return ref;
}
