import { useState, useRef, useCallback, useEffect } from 'react';

/**
 * Tracks mouse position relative to a referenced container element.
 *
 * Velocity is derived from the distance travelled between events and the
 * elapsed time, then normalised to a [0, 1] scalar where 1 ≈ a fast sweep
 * (~3 px/ms). A short decay timer resets velocity to 0 when the pointer
 * stops moving, so downstream consumers don't hold a stale value.
 *
 * @param {React.RefObject<HTMLElement>} containerRef
 *   Ref attached to the element whose bounding box is used as the coordinate
 *   origin for returned x / y values.
 *
 * @returns {{
 *   position:     { x: number, y: number },   // px, relative to container
 *   velocity:     number,                      // normalised [0, 1]
 *   isInside:     boolean,                     // true while cursor is inside
 *   onMouseMove:  (e: MouseEvent) => void,
 *   onMouseEnter: ()              => void,
 *   onMouseLeave: ()              => void,
 * }}
 */
const useMousePosition = (containerRef) => {
  const [position, setPosition]   = useState({ x: 0, y: 0 });
  const [velocity, setVelocity]   = useState(0);
  const [isInside, setIsInside]   = useState(false);

  const lastPosRef    = useRef({ x: 0, y: 0 });
  const lastTimeRef   = useRef(performance.now());
  const decayTimerRef = useRef(null);

  // Cancels any pending velocity-decay timeout.
  // Defined outside useCallback so both onMouseMove and onMouseLeave can share
  // the same ref without creating a circular dependency.
  const cancelDecay = () => {
    if (decayTimerRef.current !== null) {
      clearTimeout(decayTimerRef.current);
      decayTimerRef.current = null;
    }
  };

  const onMouseMove = useCallback(
    (e) => {
      const el = containerRef.current;
      if (!el) return;

      const { left, top } = el.getBoundingClientRect();
      const x = e.clientX - left;
      const y = e.clientY - top;

      const now  = performance.now();
      const dt   = Math.max(1, now - lastTimeRef.current); // ms; floor at 1 to avoid ÷0
      const dist = Math.hypot(x - lastPosRef.current.x, y - lastPosRef.current.y);
      // 3 px/ms is roughly the upper bound of a fast human mouse sweep.
      const vel  = Math.min(dist / dt / 3, 1);

      setPosition({ x, y });
      setVelocity(vel);

      lastPosRef.current  = { x, y };
      lastTimeRef.current = now;

      // Schedule velocity decay so it returns to 0 when movement stops.
      cancelDecay();
      decayTimerRef.current = setTimeout(() => setVelocity(0), 120);
    },
    [containerRef],
  );

  const onMouseEnter = useCallback(() => setIsInside(true), []);

  const onMouseLeave = useCallback(() => {
    setIsInside(false);
    setVelocity(0);
    cancelDecay();
  }, []);

  // Ensure the decay timer is cleared if the component unmounts while the
  // pointer is still inside.
  useEffect(() => cancelDecay, []);

  return {
    position,
    velocity,
    isInside,
    onMouseMove,
    onMouseEnter,
    onMouseLeave,
  };
};

export default useMousePosition;
