import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useScrollProgress } from '../../hooks/useScrollProgress';

export function ParticleField() {
  const meshRef = useRef<THREE.Points>(null);
  const { progress } = useScrollProgress();

  const particleCount = 800;

  const { positions, velocities } = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const vel = new Float32Array(particleCount * 3);
    for (let index = 0; index < particleCount; index++) {
      pos[index * 3] = (Math.random() - 0.5) * 30;
      pos[index * 3 + 1] = (Math.random() - 0.5) * 30;
      pos[index * 3 + 2] = (Math.random() - 0.5) * 15;
      vel[index * 3] = (Math.random() - 0.5) * 0.005;
      vel[index * 3 + 1] = (Math.random() - 0.5) * 0.005;
      vel[index * 3 + 2] = (Math.random() - 0.5) * 0.003;
    }
    return { positions: pos, velocities: vel };
  }, [particleCount]);

  useFrame(() => {
    if (!meshRef.current) return;
    const positionsArray = meshRef.current.geometry.attributes.position.array as Float32Array;

    for (let index = 0; index < particleCount; index++) {
      positionsArray[index * 3] += velocities[index * 3];
      positionsArray[index * 3 + 1] += velocities[index * 3 + 1];
      positionsArray[index * 3 + 2] += velocities[index * 3 + 2];

      for (let axis = 0; axis < 3; axis++) {
        const bound = axis === 2 ? 7.5 : 15;
        if (Math.abs(positionsArray[index * 3 + axis]) > bound) {
          positionsArray[index * 3 + axis] *= -0.9;
        }
      }
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });

  const particleOpacity = 0.4 - progress * 0.15;

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#6C63FF"
        transparent
        opacity={Math.max(particleOpacity, 0.1)}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
