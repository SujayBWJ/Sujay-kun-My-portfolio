import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { WANO_REGIONS } from '../../data/regions';
import { scrollMutable } from '../../store/scrollMutable';
import { useScrollStore } from '../../store/useScrollStore';

export const CameraRig: React.FC = () => {
  const { camera, scene } = useThree();
  const isMobile = useScrollStore((s) => s.isMobile);
  const prefersReducedMotion = useScrollStore((s) => s.prefersReducedMotion);

  const dirLightRef = useRef<THREE.DirectionalLight>(null);
  const ambientLightRef = useRef<THREE.AmbientLight>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight>(null);

  const smoothPos = useRef(new THREE.Vector3(...WANO_REGIONS[0].cameraPosition));
  const smoothTarget = useRef(new THREE.Vector3(...WANO_REGIONS[0].cameraTarget));
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredTarget = useMemo(() => new THREE.Vector3(), []);
  const colorA = useMemo(() => new THREE.Color(), []);
  const colorB = useMemo(() => new THREE.Color(), []);
  const sunA = useMemo(() => new THREE.Color(), []);
  const sunB = useMemo(() => new THREE.Color(), []);
  const fogA = useMemo(() => new THREE.Color(), []);
  const fogB = useMemo(() => new THREE.Color(), []);

  useFrame((_, delta) => {
    const clampedSegment = Math.max(
      0,
      Math.min(WANO_REGIONS.length - 1, scrollMutable.segmentFloat)
    );
    const idxA = Math.floor(clampedSegment);
    const idxB = Math.min(WANO_REGIONS.length - 1, idxA + 1);
    const rawT = clampedSegment - idxA;
    // Smoothstep easing between region destinations
    const t = rawT * rawT * (3 - 2 * rawT);

    const regA = WANO_REGIONS[idxA];
    const regB = WANO_REGIONS[idxB];

    desiredPos.set(
      THREE.MathUtils.lerp(regA.cameraPosition[0], regB.cameraPosition[0], t),
      THREE.MathUtils.lerp(regA.cameraPosition[1], regB.cameraPosition[1], t),
      THREE.MathUtils.lerp(regA.cameraPosition[2], regB.cameraPosition[2], t)
    );

    desiredTarget.set(
      THREE.MathUtils.lerp(regA.cameraTarget[0], regB.cameraTarget[0], t),
      THREE.MathUtils.lerp(regA.cameraTarget[1], regB.cameraTarget[1], t),
      THREE.MathUtils.lerp(regA.cameraTarget[2], regB.cameraTarget[2], t)
    );

    // Subtle mouse parallax on desktop
    if (!isMobile && !prefersReducedMotion) {
      desiredPos.x += scrollMutable.pointerX * 0.9;
      desiredPos.y += scrollMutable.pointerY * 0.45;
      desiredTarget.x += scrollMutable.pointerX * 0.45;
    }

    // Frame-rate independent damping
    const damp = prefersReducedMotion ? 1 : 1 - Math.exp(-6.5 * Math.min(delta, 0.05));
    smoothPos.current.lerp(desiredPos, damp);
    smoothTarget.current.lerp(desiredTarget, damp);

    camera.position.copy(smoothPos.current);
    camera.lookAt(smoothTarget.current);

    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov =
        THREE.MathUtils.lerp(regA.fov, regB.fov, t) + (isMobile ? 9 : 0);
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, damp);
        camera.updateProjectionMatrix();
      }
    }

    // Atmosphere color & fog interpolation
    colorA.set(regA.skyColor);
    colorB.set(regB.skyColor);
    colorA.lerp(colorB, t);
    if (scene.background instanceof THREE.Color) {
      scene.background.copy(colorA);
    }

    if (scene.fog instanceof THREE.Fog) {
      fogA.set(regA.fogColor);
      fogB.set(regB.fogColor);
      fogA.lerp(fogB, t);
      scene.fog.color.copy(fogA);
      scene.fog.near = THREE.MathUtils.lerp(regA.fogNear, regB.fogNear, t);
      scene.fog.far = THREE.MathUtils.lerp(regA.fogFar, regB.fogFar, t);
    }

    if (dirLightRef.current) {
      sunA.set(regA.sunColor);
      sunB.set(regB.sunColor);
      sunA.lerp(sunB, t);
      dirLightRef.current.color.copy(sunA);
      dirLightRef.current.intensity = THREE.MathUtils.lerp(
        regA.sunIntensity,
        regB.sunIntensity,
        t
      );
    }

    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = THREE.MathUtils.lerp(
        regA.ambientIntensity,
        regB.ambientIntensity,
        t
      );
    }

    if (hemiLightRef.current) {
      hemiLightRef.current.intensity = THREE.MathUtils.lerp(
        regA.isDarkScene ? 0.25 : 0.65,
        regB.isDarkScene ? 0.25 : 0.65,
        t
      );
    }
  });

  return (
    <>
      <ambientLight ref={ambientLightRef} intensity={0.78} color="#FFF8F0" />
      <hemisphereLight
        ref={hemiLightRef}
        args={['#F4F1EC', '#6B6258', 0.65]}
      />
      <directionalLight
        ref={dirLightRef}
        position={[-26, 34, 18]}
        intensity={1.85}
        color="#FFF5E4"
        castShadow={!isMobile}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={5}
        shadow-camera-far={120}
        shadow-camera-left={-45}
        shadow-camera-right={45}
        shadow-camera-top={45}
        shadow-camera-bottom={-45}
        shadow-bias={-0.0005}
      />
    </>
  );
};
