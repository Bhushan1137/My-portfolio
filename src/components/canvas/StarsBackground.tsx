import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { useTheme } from '../../contexts/ThemeContext';

export function StarsBackground() {
  const pointsRef = useRef<THREE.Points>(null);
  const { progress } = useScrollProgress();
  const { theme } = useTheme();

  const starPositions = useMemo(() => {
    const starCount = 3000;
    const positions = new Float32Array(starCount * 3);
    for (let index = 0; index < starCount; index++) {
      positions[index * 3] = (Math.random() - 0.5) * 50;
      positions[index * 3 + 1] = (Math.random() - 0.5) * 50;
      positions[index * 3 + 2] = (Math.random() - 0.5) * 50;
    }
    return positions;
  }, []);

  useFrame((_state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x += delta * 0.02;
      pointsRef.current.rotation.y += delta * 0.015;
    }
  });

  const starColor = useMemo(() => {
    if (theme === 'light') {
      return '#6366F1';
    }
    if (progress < 0.33) return '#915EFF';
    if (progress < 0.66) return '#00CEF5';
    return '#EC4899';
  }, [progress, theme]);

  return (
    <Points ref={pointsRef} positions={starPositions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={starColor}
        size={0.035}
        sizeAttenuation
        depthWrite={false}
        opacity={theme === 'dark' ? 0.6 : 0.2}
      />
    </Points>
  );
}
