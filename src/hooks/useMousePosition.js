import { useEffect, useState } from 'react';

/**
 * Returns normalized mouse position (-0.5 to 0.5 on each axis)
 * relative to the viewport, for use in parallax transforms.
 */
export function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let frame = null;

    function handleMove(e) {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        setPosition({ x, y });
      });
    }

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return position;
}
