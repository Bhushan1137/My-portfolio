import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useScrollProgress } from '../../hooks/useScrollProgress';

/**
 * Projects section 3D element — geometric shapes orbiting a central point.
 * Each shape represents a project category (cube, torus, octahedron, tetrahedron).
 * Expands/contracts based on scroll position.
 */
export function ProjectsOrbit() {
  const groupRef = useRef<THREE.Group>(null);
  const { progress } = useScrollProgress();

  const shapes = [
    { geo: 'box', color: '#6C63FF', offset: 0 },
    { geo: 'torus', color: '#00CEF5', offset: Math.PI / 2 },
    { geo: 'octahedron', color: '#EC4899', offset: Math.PI },
    { geo: 'tetrahedron', color: '#915EFF', offset: (3 * Math.PI) / 2 },
  ];

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    // Position in world space — roughly aligned with projects section
    const targetY = -progress * 30 + 30;
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      0.02
    );

    groupRef.current.rotation.y = t * 0.1;

    // Animate children orbit
    groupRef.current.children.forEach((child, i) => {
      const angle = t * 0.3 + shapes[i].offset;
      const radius = 2.5 + Math.sin(t * 0.5 + i) * 0.5;
      child.position.x = Math.cos(angle) * radius;
      child.position.z = Math.sin(angle) * radius;
      child.position.y = Math.sin(t * 0.4 + i * 1.2) * 0.8;
      child.rotation.x = t * 0.3 + i;
      child.rotation.y = t * 0.4 + i;
    });
  });

  return (
    <group ref={groupRef} position={[4, 30, -4]}>
      {shapes.map((shape, i) => (
        <mesh key={i}>
          {shape.geo === 'box' && <boxGeometry args={[0.6, 0.6, 0.6]} />}
          {shape.geo === 'torus' && <torusGeometry args={[0.4, 0.15, 16, 32]} />}
          {shape.geo === 'octahedron' && <octahedronGeometry args={[0.4]} />}
          {shape.geo === 'tetrahedron' && <tetrahedronGeometry args={[0.5]} />}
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
