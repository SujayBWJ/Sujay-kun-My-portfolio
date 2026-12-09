import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollMutable } from '../../store/scrollMutable';
import { useScrollStore } from '../../store/useScrollStore';
import { getAnimeTextures } from './animeMaterials';

interface ParticleSeed {
  x: number;
  y: number;
  z: number;
  speed: number;
  phase: number;
  scale: number;
  rotSpeed: number;
}

function makeSeeds(
  count: number,
  bounds: { x: [number, number]; y: [number, number]; z: [number, number] },
  speedRange: [number, number],
  scaleRange: [number, number]
): ParticleSeed[] {
  const seeds: ParticleSeed[] = [];
  for (let i = 0; i < count; i++) {
    const s1 = Math.sin(i * 12.9898 + 1.23) * 43758.5453;
    const s2 = Math.sin(i * 78.233 + 4.56) * 43758.5453;
    const s3 = Math.sin(i * 45.164 + 7.89) * 43758.5453;
    const r1 = s1 - Math.floor(s1);
    const r2 = s2 - Math.floor(s2);
    const r3 = s3 - Math.floor(s3);
    seeds.push({
      x: bounds.x[0] + r1 * (bounds.x[1] - bounds.x[0]),
      y: bounds.y[0] + r2 * (bounds.y[1] - bounds.y[0]),
      z: bounds.z[0] + r3 * (bounds.z[1] - bounds.z[0]),
      speed: speedRange[0] + ((r1 + r2) * 0.5) * (speedRange[1] - speedRange[0]),
      phase: r3 * Math.PI * 2,
      scale: scaleRange[0] + r2 * (scaleRange[1] - scaleRange[0]),
      rotSpeed: (r1 - 0.5) * 2.2,
    });
  }
  return seeds;
}

const CLOUD_CLUSTERS: Array<{ pos: [number, number, number]; scale: number; speed: number }> = [
  { pos: [-18, 17, -28], scale: 2.3, speed: 0.16 },
  { pos: [14, 18.5, -30], scale: 2.6, speed: 0.12 },
  { pos: [0, 15.5, -36], scale: 3.0, speed: 0.1 },
  { pos: [-30, 14, 4], scale: 2.0, speed: 0.18 },
  { pos: [28, 14.5, 6], scale: 2.1, speed: 0.14 },
];

export const AtmosphereParticles: React.FC = () => {
  const isMobile = useScrollStore((s) => s.isMobile);
  const prefersReducedMotion = useScrollStore((s) => s.prefersReducedMotion);
  const textures = useMemo(() => getAnimeTextures(), []);

  const petalCount = isMobile ? 45 : 140;
  const snowCount = isMobile ? 40 : 120;
  const emberCount = isMobile ? 35 : 95;

  const petalMeshRef = useRef<THREE.InstancedMesh>(null);
  const snowMeshRef = useRef<THREE.InstancedMesh>(null);
  const emberMeshRef = useRef<THREE.InstancedMesh>(null);
  const cloudGroupRefs = useRef<Array<THREE.Group | null>>([]);
  const mistRingRef = useRef<THREE.Mesh>(null);
  const rootGroupRef = useRef<THREE.Group>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  const petalSeeds = useMemo(
    () =>
      makeSeeds(
        petalCount,
        { x: [-30, 16], y: [2, 16], z: [-28, 28] },
        [0.45, 1.1],
        [0.11, 0.21]
      ),
    [petalCount]
  );

  const snowSeeds = useMemo(
    () =>
      makeSeeds(
        snowCount,
        { x: [14, 34], y: [3, 15], z: [-28, -8] },
        [0.6, 1.3],
        [0.06, 0.11]
      ),
    [snowCount]
  );

  const emberSeeds = useMemo(
    () =>
      makeSeeds(
        emberCount,
        { x: [-9, 13], y: [1.5, 14], z: [36, 52] },
        [0.8, 1.9],
        [0.06, 0.13]
      ),
    [emberCount]
  );

  useEffect(() => {
    const placeStatic = (
      mesh: THREE.InstancedMesh | null,
      seeds: ParticleSeed[],
      flatY = false
    ) => {
      if (!mesh) return;
      seeds.forEach((s, i) => {
        dummy.position.set(s.x, s.y, s.z);
        dummy.rotation.set(s.phase, s.phase * 0.5, 0);
        dummy.scale.setScalar(s.scale);
        if (flatY) dummy.scale.y *= 0.22;
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
    };

    placeStatic(petalMeshRef.current, petalSeeds, true);
    placeStatic(snowMeshRef.current, snowSeeds);
    placeStatic(emberMeshRef.current, emberSeeds);
  }, [petalSeeds, snowSeeds, emberSeeds, dummy]);

  useFrame(({ clock }) => {
    if (rootGroupRef.current) {
      rootGroupRef.current.visible = scrollMutable.flowerEmergence > 0.15;
    }
    if (prefersReducedMotion) return;
    const t = clock.getElapsedTime();

    cloudGroupRefs.current.forEach((group, idx) => {
      if (!group) return;
      const cfg = CLOUD_CLUSTERS[idx];
      group.position.x = cfg.pos[0] + Math.sin(t * cfg.speed + idx) * 2.5;
    });

    if (mistRingRef.current) {
      mistRingRef.current.rotation.z = t * 0.03;
    }

    if (petalMeshRef.current) {
      for (let i = 0; i < petalSeeds.length; i++) {
        const s = petalSeeds[i];
        const yRange = 14;
        const y = 2 + ((((s.y - 2 - t * s.speed) % yRange) + yRange) % yRange);
        const x = s.x + Math.sin(t * 0.7 + s.phase) * 1.1;
        const z = s.z + Math.cos(t * 0.5 + s.phase) * 0.8;
        dummy.position.set(x, y, z);
        dummy.rotation.set(t * s.rotSpeed, s.phase + t * 0.8, Math.sin(t + s.phase) * 0.5);
        dummy.scale.set(s.scale, s.scale * 0.2, s.scale * 0.65);
        dummy.updateMatrix();
        petalMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      petalMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    if (snowMeshRef.current) {
      for (let i = 0; i < snowSeeds.length; i++) {
        const s = snowSeeds[i];
        const yRange = 12;
        const y = 3 + ((((s.y - 3 - t * s.speed) % yRange) + yRange) % yRange);
        const x = s.x + Math.sin(t * 0.9 + s.phase) * 0.5;
        dummy.position.set(x, y, s.z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(s.scale);
        dummy.updateMatrix();
        snowMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      snowMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    if (emberMeshRef.current) {
      for (let i = 0; i < emberSeeds.length; i++) {
        const s = emberSeeds[i];
        const yRange = 12.5;
        const y = 1.5 + ((s.y - 1.5 + t * s.speed) % yRange);
        const x = s.x + Math.sin(t * 1.4 + s.phase) * 0.6;
        dummy.position.set(x, y, s.z);
        dummy.rotation.set(t, s.phase, 0);
        dummy.scale.setScalar(s.scale * (1 - (y - 1.5) / 16));
        dummy.updateMatrix();
        emberMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      emberMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={rootGroupRef}>
      {/* Cel-Shaded Soft Anime Clouds */}
      {(isMobile ? CLOUD_CLUSTERS.slice(0, 3) : CLOUD_CLUSTERS).map((cloud, idx) => (
        <group
          key={`cloud-${idx}`}
          ref={(el) => {
            cloudGroupRefs.current[idx] = el;
          }}
          position={cloud.pos}
          scale={cloud.scale}
        >
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[1.45, 16, 12]} />
            <meshToonMaterial
              color="#FFF9F2"
              gradientMap={textures.toonGradient}
              transparent
              opacity={0.78}
            />
          </mesh>
          <mesh position={[-1.3, -0.25, 0.2]}>
            <sphereGeometry args={[1.1, 14, 10]} />
            <meshToonMaterial
              color="#FFF9F2"
              gradientMap={textures.toonGradient}
              transparent
              opacity={0.74}
            />
          </mesh>
          <mesh position={[1.35, -0.2, -0.15]}>
            <sphereGeometry args={[1.15, 14, 10]} />
            <meshToonMaterial
              color="#FFF9F2"
              gradientMap={textures.toonGradient}
              transparent
              opacity={0.74}
            />
          </mesh>
        </group>
      ))}

      {/* Soft mist ring around the Sacred Mountain valley */}
      <mesh
        ref={mistRingRef}
        position={[0, 6.2, -32]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <ringGeometry args={[10, 22, 36]} />
        <meshBasicMaterial color="#F7F1EA" transparent opacity={0.22} side={THREE.DoubleSide} />
      </mesh>

      {/* Instanced Sakura Petals (smooth oval petals) */}
      <instancedMesh
        ref={petalMeshRef}
        args={[undefined, undefined, petalCount]}
        frustumCulled={false}
      >
        <sphereGeometry args={[0.8, 6, 4]} />
        <meshBasicMaterial color="#F0B5C4" />
      </instancedMesh>

      {/* Instanced Ringo Snow */}
      <instancedMesh
        ref={snowMeshRef}
        args={[undefined, undefined, snowCount]}
        frustumCulled={false}
      >
        <sphereGeometry args={[0.8, 6, 5]} />
        <meshBasicMaterial color="#F7FAFC" />
      </instancedMesh>

      {/* Instanced Onigashima Embers */}
      <instancedMesh
        ref={emberMeshRef}
        args={[undefined, undefined, emberCount]}
        frustumCulled={false}
      >
        <sphereGeometry args={[0.75, 6, 5]} />
        <meshBasicMaterial color="#FF9642" />
      </instancedMesh>
    </group>
  );
};
