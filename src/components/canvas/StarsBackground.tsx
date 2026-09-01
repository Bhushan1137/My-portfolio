import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { useTheme } from '../../contexts/ThemeContext';

/**
 * Ambient star-like particles that fill the background.
 * Uses Drei Points for performance (instanced rendering).
 */
export function StarsBackground() {
  const ref = useRef<THREE.Points>(null);
  const { progress } = useScrollProgress();
  const { theme } = useTheme();

  const positions = useMemo(() => {
    const pos = new Float32Array(3000 * 3);
    for (let i = 0; i < 3000; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 50;
    }
    return pos;
  }, []);

  useFrame((_state, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.02;
      ref.current.rotation.y += delta * 0.015;
    }
  });

  // Color shifts based on scroll: violet → cyan → pink
  const color = useMemo(() => {
    if (theme === 'light') {
      return '#6366F1';
    }
    if (progress < 0.33) return '#915EFF';
    if (progress < 0.66) return '#00CEF5';
    return '#EC4899';
  }, [progress, theme]);

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={color}
        size={0.035}
        sizeAttenuation
        depthWrite={false}
        opacity={theme === 'dark' ? 0.6 : 0.2}
      />
    </Points>
  );
}
