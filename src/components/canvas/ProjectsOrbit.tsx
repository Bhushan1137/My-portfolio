import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useScrollProgress } from '../../hooks/useScrollProgress';

interface OrbitShape {
  geometryType: 'box' | 'torus' | 'octahedron' | 'tetrahedron';
  color: string;
  offset: number;
}

const orbitShapes: OrbitShape[] = [
  { geometryType: 'box', color: '#6C63FF', offset: 0 },
  { geometryType: 'torus', color: '#00CEF5', offset: Math.PI / 2 },
  { geometryType: 'octahedron', color: '#EC4899', offset: Math.PI },
  { geometryType: 'tetrahedron', color: '#915EFF', offset: (3 * Math.PI) / 2 },
];

export function ProjectsOrbit() {
  const groupRef = useRef<THREE.Group>(null);
  const { progress } = useScrollProgress();

  useFrame((state) => {
    if (!groupRef.current) return;
    const elapsedTime = state.clock.getElapsedTime();

    const targetY = -progress * 30 + 30;
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      0.02
    );

    groupRef.current.rotation.y = elapsedTime * 0.1;

    groupRef.current.children.forEach((child, index) => {
      const angle = elapsedTime * 0.3 + orbitShapes[index].offset;
      const radius = 2.5 + Math.sin(elapsedTime * 0.5 + index) * 0.5;
      child.position.x = Math.cos(angle) * radius;
      child.position.z = Math.sin(angle) * radius;
      child.position.y = Math.sin(elapsedTime * 0.4 + index * 1.2) * 0.8;
      child.rotation.x = elapsedTime * 0.3 + index;
      child.rotation.y = elapsedTime * 0.4 + index;
    });
  });

  return (
    <group ref={groupRef} position={[4, 30, -4]}>
      {orbitShapes.map((shape, index) => (
        <mesh key={index}>
          {shape.geometryType === 'box' && <boxGeometry args={[0.6, 0.6, 0.6]} />}
          {shape.geometryType === 'torus' && <torusGeometry args={[0.4, 0.15, 16, 32]} />}
          {shape.geometryType === 'octahedron' && <octahedronGeometry args={[0.4]} />}
          {shape.geometryType === 'tetrahedron' && <tetrahedronGeometry args={[0.5]} />}
          <meshBasicMaterial
            color={shape.color}
            wireframe
            transparent
            opacity={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}
