import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import { StarsBackground } from './StarsBackground';
import { ParticleField } from './ParticleField';
import { HeroGeometry } from './HeroGeometry';
import { FloatingNodes } from './FloatingNodes';
import { ProjectsOrbit } from './ProjectsOrbit';
import { ContactSphere } from './ContactSphere';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * The main Three.js canvas — rendered fixed behind all page content.
 * Contains all 3D scene elements that react to scroll.
 * Wrapped in Suspense with a null fallback (loading screen handled externally).
 * Completely disabled when prefers-reduced-motion is set.
 */
export function Scene3D() {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50, near: 0.1, far: 100 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          {/* Ambient lighting */}
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={0.5} color="#6C63FF" />
          <pointLight position={[-10, -10, -5]} intensity={0.3} color="#00CEF5" />

          {/* Background elements */}
          <StarsBackground />
          <ParticleField />

          {/* Section-specific 3D elements */}
          <HeroGeometry />
          <FloatingNodes />
          <ProjectsOrbit />
          <ContactSphere />

          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
