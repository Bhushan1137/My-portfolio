import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useScrollProgress } from '../../hooks/useScrollProgress';

export function ContactSphere() {
  const groupRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const { progress } = useScrollProgress();

  const particlePositions = useMemo(() => {
    const count = 150;
    const positions = new Float32Array(count * 3);
    for (let index = 0; index < count; index++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 1 + Math.random() * 2;
      positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[index * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const elapsedTime = state.clock.getElapsedTime();

    const targetY = -progress * 30 + 40;
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      0.02
    );

    if (sphereRef.current) {
      const pulse = 1 + Math.sin(elapsedTime * 2) * 0.1;
      sphereRef.current.scale.setScalar(pulse);
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = elapsedTime * 0.15;
      particlesRef.current.rotation.x = elapsedTime * 0.08;
      const expand = 1 + Math.sin(elapsedTime * 0.5) * 0.3;
      particlesRef.current.scale.setScalar(expand);
    }
  });

  return (
    <group ref={groupRef} position={[-2, 40, -3]}>
      <mesh ref={sphereRef}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshBasicMaterial color="#6C63FF" transparent opacity={0.2} />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshBasicMaterial color="#915EFF" transparent opacity={0.05} />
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
          opacity={0.6}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.5, 0.008, 16, 80]} />
        <meshBasicMaterial color="#EC4899" transparent opacity={0.25} />
      </mesh>
    </group>
  );
}
