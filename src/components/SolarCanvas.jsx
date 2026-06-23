import { useRef, useEffect } from 'react';
import { Renderer } from '../ui/Renderer.js';
import { useAnimationLoop } from '../hooks/useAnimationLoop.js';

export function SolarCanvas({ simRef, onResize }) {
  const canvasRef = useRef(null);
  const rendererRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const rect = wrapper.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    rendererRef.current = new Renderer(canvas);

    const handleResize = () => {
      const r = wrapper.getBoundingClientRect();
      canvas.width = r.width;
      canvas.height = r.height;
      rendererRef.current.resize(r.width, r.height);
      if (onResize) onResize(r.width, r.height);
    };

    const observer = new ResizeObserver(handleResize);
    observer.observe(wrapper);

    if (onResize) onResize(rect.width, rect.height);

    return () => observer.disconnect();
  }, [onResize]);

  useAnimationLoop(simRef, rendererRef);

  return (
    <div ref={wrapperRef} className="canvas-wrapper">
      <canvas ref={canvasRef} />
    </div>
  );
}
