import React, { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { WANO_REGIONS } from '../../data/regions';
import { useScrollStore } from '../../store/useScrollStore';
import { scrollMutable } from '../../store/scrollMutable';
import { CameraRig } from './CameraRig';
import { OceanAndBoats } from './OceanAndBoats';
import { WanoRegions3D } from './WanoRegions3D';
import { InstancedFlora } from './InstancedFlora';
import { LuffyCharacter } from './LuffyCharacter';
import { AtmosphereParticles } from './AtmosphereParticles';
import { WanoMapPins } from './WanoMapPins';

export const WanoCanvas: React.FC = () => {
  const isMobile = useScrollStore((s) => s.isMobile);
  const isTabVisible = useScrollStore((s) => s.isTabVisible);
  const prefersReducedMotion = useScrollStore((s) => s.prefersReducedMotion);

  useEffect(() => {
    if (isMobile || prefersReducedMotion) return;
    const handlePointerMove = (e: PointerEvent) => {
      scrollMutable.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollMutable.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [isMobile, prefersReducedMotion]);

  return (
    <div className="wano-canvas-layer" aria-hidden="true">
      <Canvas
        shadows={!isMobile}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        frameloop={isTabVisible ? 'always' : 'never'}
        gl={{
          antialias: !isMobile,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.02,
        }}
        camera={{
          position: WANO_REGIONS[0].cameraPosition,
          fov: isMobile ? WANO_REGIONS[0].fov + 9 : WANO_REGIONS[0].fov,
          near: 0.5,
          far: 260,
        }}
      >
        <color attach="background" args={[WANO_REGIONS[0].skyColor]} />
        <fog
          attach="fog"
          args={[
            WANO_REGIONS[0].fogColor,
            WANO_REGIONS[0].fogNear,
            WANO_REGIONS[0].fogFar,
          ]}
        />

        <CameraRig />

        <Suspense fallback={null}>
          <OceanAndBoats />
          <WanoRegions3D />
          <InstancedFlora />
          <LuffyCharacter />
          <AtmosphereParticles />
          <WanoMapPins />
        </Suspense>
      </Canvas>
    </div>
  );
};
