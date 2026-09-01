import { useState, useEffect } from 'react';

interface MousePosition {
  /** Normalized X: -1 (left) to 1 (right) */
  x: number;
  /** Normalized Y: -1 (top) to 1 (bottom) */
  y: number;
}

/**
 * Tracks the mouse position normalized to [-1, 1] across the viewport.
 * Used for 3D parallax effects on the hero geometry.
 */
export function useMousePosition(): MousePosition {
  const [position, setPosition] = useState<MousePosition>({ x: 0, y: 0 });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setPosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };

    window.addEventListener('mousemove', handler, { passive: true });
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  return position;
}
