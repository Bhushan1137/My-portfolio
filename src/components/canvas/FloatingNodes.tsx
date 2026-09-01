import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useScrollProgress } from '../../hooks/useScrollProgress';

/**
 * Floating interconnected nodes for the About/Skills sections.
 * A network of glowing spheres connected by lines.
 * Nodes pulse and connections shimmer as sections enter viewport.
 */
export function FloatingNodes() {
  const groupRef = useRef<THREE.Group>(null);
  const { progress } = useScrollProgress();

  const { nodes, linePositions } = useMemo(() => {
    const nodeCount = 12;
    const nodePositions: THREE.Vector3[] = [];

    for (let i = 0; i < nodeCount; i++) {
      nodePositions.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 4
        )
      );
    }

    // Create connections between nearby nodes
    const lines: number[] = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 5) {
          lines.push(
            nodePositions[i].x, nodePositions[i].y, nodePositions[i].z,
            nodePositions[j].x, nodePositions[j].y, nodePositions[j].z
          );
        }
      }
    }

    return {
      nodes: nodePositions,
      linePositions: new Float32Array(lines),
    };
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.1) * 0.3;
    groupRef.current.rotation.x = Math.cos(t * 0.08) * 0.15;

    // Position based on scroll — visible in about/skills area
    const targetY = -progress * 30 + 15;
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      0.02
    );
  });

  return (
    <group ref={groupRef} position={[-3, 15, -5]}>
      {/* Nodes (spheres) */}
      {nodes.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial
            color={i % 3 === 0 ? '#6C63FF' : i % 3 === 1 ? '#00CEF5' : '#EC4899'}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}

      {/* Connection lines */}
      {linePositions.length > 0 && (
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[linePositions, 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#6C63FF" transparent opacity={0.15} />
        </lineSegments>
      )}
    </group>
  );
}
