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
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1 + Math.random() * 2;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    // Position — aligned with contact section at bottom
    const targetY = -progress * 30 + 40;
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      0.02
    );

    // Pulsing sphere
    if (sphereRef.current) {
      const pulse = 1 + Math.sin(t * 2) * 0.1;
      sphereRef.current.scale.setScalar(pulse);
    }

    // Expand particles outward over time
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.15;
      particlesRef.current.rotation.x = t * 0.08;
      const expand = 1 + Math.sin(t * 0.5) * 0.3;
      particlesRef.current.scale.setScalar(expand);
    }
  });

  return (
    <group ref={groupRef} position={[-2, 40, -3]}>
      {/* Core sphere */}
      <mesh ref={sphereRef}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshBasicMaterial color="#6C63FF" transparent opacity={0.2} />
      </mesh>

      {/* Glow layer */}
      <mesh>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshBasicMaterial color="#915EFF" transparent opacity={0.05} />
      </mesh>

      {/* Radiating particles */}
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

      {/* Orbital ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.5, 0.008, 16, 80]} />
        <meshBasicMaterial color="#EC4899" transparent opacity={0.25} />
      </mesh>
    </group>
  );
}
