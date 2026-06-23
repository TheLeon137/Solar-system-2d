import { useRef, useEffect } from 'react';

export function useAnimationLoop(simRef, rendererRef) {
  const rafRef = useRef(null);
  const lastTimeRef = useRef(0);

  useEffect(() => {
    const loop = (time) => {
      const dt = Math.min((time - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = time;

      if (simRef.current) {
        simRef.current.update(dt);
      }
      if (rendererRef.current) {
        rendererRef.current.render(simRef.current);
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    lastTimeRef.current = performance.now();
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [simRef, rendererRef]);
}
