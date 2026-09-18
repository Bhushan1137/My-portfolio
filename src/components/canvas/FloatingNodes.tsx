import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useScrollProgress } from '../../hooks/useScrollProgress';

export function FloatingNodes() {
  const groupRef = useRef<THREE.Group>(null);
  const { progress } = useScrollProgress();

  const { nodes, linePositions } = useMemo(() => {
    const nodeCount = 12;
    const nodePositions: THREE.Vector3[] = [];

    for (let index = 0; index < nodeCount; index++) {
      nodePositions.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 4
        )
      );
    }

    const lines: number[] = [];
    for (let indexA = 0; indexA < nodeCount; indexA++) {
      for (let indexB = indexA + 1; indexB < nodeCount; indexB++) {
        if (nodePositions[indexA].distanceTo(nodePositions[indexB]) < 5) {
          lines.push(
            nodePositions[indexA].x, nodePositions[indexA].y, nodePositions[indexA].z,
            nodePositions[indexB].x, nodePositions[indexB].y, nodePositions[indexB].z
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
    const elapsedTime = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(elapsedTime * 0.1) * 0.3;
    groupRef.current.rotation.x = Math.cos(elapsedTime * 0.08) * 0.15;

    const targetY = -progress * 30 + 15;
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      0.02
    );
  });

  return (
    <group ref={groupRef} position={[-3, 15, -5]}>
      {nodes.map((pos, index) => (
        <mesh key={index} position={pos}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial
            color={index % 3 === 0 ? '#6C63FF' : index % 3 === 1 ? '#00CEF5' : '#EC4899'}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}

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
