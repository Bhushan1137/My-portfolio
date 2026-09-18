import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useMousePosition } from '../../hooks/useMousePosition';
import { useScrollProgress } from '../../hooks/useScrollProgress';

export function HeroGeometry() {
  const groupRef = useRef<THREE.Group>(null);
  const icoRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const mousePosition = useMousePosition();
  const { sectionProgress } = useScrollProgress('home');

  const particlePositions = useMemo(() => {
    const count = 200;
    const positions = new Float32Array(count * 3);
    for (let index = 0; index < count; index++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 2.2 + Math.random() * 1.5;
      positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[index * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const elapsedTime = state.clock.getElapsedTime();

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mousePosition.x * 0.3 + elapsedTime * 0.15,
      0.05
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      mousePosition.y * 0.2 + Math.sin(elapsedTime * 0.3) * 0.1,
      0.05
    );

    const scrollFactor = Math.max(1 - sectionProgress * 1.5, 0);
    groupRef.current.scale.setScalar(scrollFactor * 1.2);
    groupRef.current.position.y = -sectionProgress * 3;

    if (particlesRef.current) {
      particlesRef.current.rotation.y = elapsedTime * 0.08;
      particlesRef.current.rotation.z = elapsedTime * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={[3, 0, -2]}>
      <mesh ref={icoRef}>
        <icosahedronGeometry args={[1.8, 1]} />
        <meshBasicMaterial
          color="#6C63FF"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshBasicMaterial
          color="#915EFF"
          transparent
          opacity={0.08}
        />
      </mesh>

      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          color="#00CEF5"
          transparent
          opacity={0.7}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.8, 0.01, 16, 100]} />
        <meshBasicMaterial color="#915EFF" transparent opacity={0.3} />
      </mesh>

      <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <torusGeometry args={[3.2, 0.008, 16, 100]} />
        <meshBasicMaterial color="#00CEF5" transparent opacity={0.2} />
      </mesh>
    </group>
  );
}
