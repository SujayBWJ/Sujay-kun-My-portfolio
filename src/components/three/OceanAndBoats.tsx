import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollMutable } from '../../store/scrollMutable';
import { useScrollStore } from '../../store/useScrollStore';
import { getAnimeTextures } from './animeMaterials';
import { sampleWanoTerrain } from './WanoTerrainMesh';
import { WANO_SEA_COLOR } from '../../data/regions';

const BOAT_POSITIONS: Array<{
  pos: [number, number, number];
  rotY: number;
  scale: number;
  speed: number;
}> = [
  { pos: [-16, 0.1, 34], rotY: 0.4, scale: 1.0, speed: 0.7 },
  { pos: [14, 0.1, 31], rotY: -0.5, scale: 0.9, speed: 0.9 },
  { pos: [34, 0.1, 18], rotY: -1.1, scale: 1.1, speed: 0.6 },
  { pos: [-38, 0.1, 8], rotY: 0.9, scale: 0.85, speed: 0.8 },
  { pos: [-8, 0.1, 56], rotY: 0.15, scale: 1.05, speed: 0.65 },
];

const TORII_POSITIONS: Array<{ x: number; z: number; rotY: number; scale: number; onSea?: boolean }> = [
  { x: 27, z: 25, rotY: -0.4, scale: 1.2, onSea: true },
  { x: -14, z: 29, rotY: 0.35, scale: 1.1, onSea: true },
  { x: 0, z: -10.8, rotY: 0, scale: 1.05, onSea: false },
];

const WATERFALL_CLUSTERS: Array<{ pos: [number, number, number]; rotY: number; width: number }> = [
  { pos: [-17, -1.6, 28], rotY: 0.35, width: 3.6 },
  { pos: [12, -1.6, 27], rotY: -0.25, width: 4.2 },
  { pos: [35, -1.6, 4], rotY: -1.45, width: 3.4 },
  { pos: [-37, -1.6, -4], rotY: 1.4, width: 3.8 },
];

export const OceanAndBoats: React.FC = () => {
  const isMobile = useScrollStore((s) => s.isMobile);
  const prefersReducedMotion = useScrollStore((s) => s.prefersReducedMotion);
  const textures = useMemo(() => getAnimeTextures(), []);

  const seaPropsGroupRef = useRef<THREE.Group>(null);
  const flowerToriiRef = useRef<THREE.Group>(null);
  const boatGroupRefs = useRef<Array<THREE.Group | null>>([]);
  const waterfallRefs = useRef<Array<THREE.Mesh | null>>([]);
  const oceanRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const elev = scrollMutable.terrainElevation;
    const fEm = scrollMutable.flowerEmergence;
    const worldEm = scrollMutable.worldPropsEmergence;

    if (oceanRef.current) {
      // Keep surrounding sea just below the 2D flat map (y = 0.02) during Stage 1,
      // then reveal ocean around elevated island cliffs in 3D!
      oceanRef.current.position.y = -0.35 + (prefersReducedMotion ? 0 : Math.sin(t * 0.55) * 0.05);
      oceanRef.current.visible = elev > 0.001;
    }

    if (seaPropsGroupRef.current) {
      seaPropsGroupRef.current.visible = worldEm > 0.03;
      seaPropsGroupRef.current.scale.set(1, Math.max(0.001, worldEm), 1);
    }

    if (flowerToriiRef.current) {
      flowerToriiRef.current.visible = fEm > 0.15;
      const s = Math.max(0.001, Math.min(1, (fEm - 0.15) / 0.45));
      flowerToriiRef.current.scale.set(1.05, 1.05 * s, 1.05);
    }

    if (!prefersReducedMotion) {
      boatGroupRefs.current.forEach((boat, idx) => {
        if (!boat) return;
        const cfg = BOAT_POSITIONS[idx];
        boat.position.y = cfg.pos[1] + Math.sin(t * cfg.speed + idx * 1.4) * 0.1;
        boat.rotation.z = Math.sin(t * cfg.speed * 0.8 + idx) * 0.04;
        boat.rotation.x = Math.cos(t * cfg.speed * 0.7 + idx) * 0.025;
      });

      waterfallRefs.current.forEach((mesh, idx) => {
        if (!mesh) return;
        mesh.scale.x = 0.9 + Math.sin(t * 2.5 + idx) * 0.1;
      });
    }
  });

  const activeBoats = isMobile ? BOAT_POSITIONS.slice(0, 3) : BOAT_POSITIONS;

  return (
    <group>
      {/* Ukiyo-e Cel-Shaded Calm Ocean */}
      <mesh ref={oceanRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.35, 8]} receiveShadow>
        <circleGeometry args={[600, isMobile ? 48 : 96]} />
        <meshToonMaterial
          color={WANO_SEA_COLOR}
          map={textures.waterRipple}
          gradientMap={textures.toonGradient}
        />
      </mesh>

      {/* Flower Capital Entrance Torii Gate (emerges with Flower Capital) */}
      <group
        ref={flowerToriiRef}
        position={[0, sampleWanoTerrain(0, -10.8).y - 0.1, -10.8]}
      >
        <mesh position={[-1.05, 1.6, 0]} castShadow>
          <cylinderGeometry args={[0.13, 0.16, 3.2, 12]} />
          <meshToonMaterial color="#D8232A" gradientMap={textures.toonGradient} />
        </mesh>
        <mesh position={[1.05, 1.6, 0]} castShadow>
          <cylinderGeometry args={[0.13, 0.16, 3.2, 12]} />
          <meshToonMaterial color="#D8232A" gradientMap={textures.toonGradient} />
        </mesh>
        <mesh position={[-1.05, 0.2, 0]}>
          <cylinderGeometry args={[0.21, 0.25, 0.45, 12]} />
          <meshToonMaterial color="#2C2624" gradientMap={textures.toonGradient} />
        </mesh>
        <mesh position={[1.05, 0.2, 0]}>
          <cylinderGeometry args={[0.21, 0.25, 0.45, 12]} />
          <meshToonMaterial color="#2C2624" gradientMap={textures.toonGradient} />
        </mesh>
        <mesh position={[0, 2.45, 0]} castShadow>
          <boxGeometry args={[2.8, 0.16, 0.18]} />
          <meshToonMaterial color="#D8232A" gradientMap={textures.toonGradient} />
        </mesh>
        <mesh position={[0, 3.08, 0]} castShadow>
          <boxGeometry args={[3.45, 0.22, 0.28]} />
          <meshToonMaterial color="#D8232A" gradientMap={textures.toonGradient} />
        </mesh>
        <mesh position={[0, 3.23, 0]}>
          <boxGeometry args={[3.68, 0.11, 0.32]} />
          <meshToonMaterial color="#1E1A18" gradientMap={textures.toonGradient} />
        </mesh>
      </group>

      {/* Waterfalls, Sea Torii & Sailing Boats */}
      <group ref={seaPropsGroupRef}>
        {WATERFALL_CLUSTERS.map((wf, idx) => (
          <group key={`wf-${idx}`} position={wf.pos} rotation={[0, wf.rotY, 0]}>
            <mesh
              ref={(el) => {
                waterfallRefs.current[idx] = el;
              }}
              position={[0, 1.6, 0]}
            >
              <cylinderGeometry args={[wf.width * 0.45, wf.width * 0.55, 4.8, 12]} />
              <meshToonMaterial
                color="#DDECF2"
                gradientMap={textures.toonGradient}
                transparent
                opacity={0.86}
              />
            </mesh>
            <mesh position={[0, 1.35, 0.75]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[wf.width * 0.78, 18]} />
              <meshBasicMaterial color="#F5F8FA" transparent opacity={0.55} />
            </mesh>
          </group>
        ))}

        {TORII_POSITIONS.filter((t) => t.onSea).map((torii, idx) => (
          <group
            key={`sea-torii-${idx}`}
            position={[torii.x, -0.35, torii.z]}
            rotation={[0, torii.rotY, 0]}
            scale={torii.scale}
          >
            <mesh position={[-1.05, 1.6, 0]} castShadow>
              <cylinderGeometry args={[0.13, 0.16, 3.2, 12]} />
              <meshToonMaterial color="#D8232A" gradientMap={textures.toonGradient} />
            </mesh>
            <mesh position={[1.05, 1.6, 0]} castShadow>
              <cylinderGeometry args={[0.13, 0.16, 3.2, 12]} />
              <meshToonMaterial color="#D8232A" gradientMap={textures.toonGradient} />
            </mesh>
            <mesh position={[0, 2.45, 0]} castShadow>
              <boxGeometry args={[2.8, 0.16, 0.18]} />
              <meshToonMaterial color="#D8232A" gradientMap={textures.toonGradient} />
            </mesh>
            <mesh position={[0, 3.08, 0]} castShadow>
              <boxGeometry args={[3.45, 0.22, 0.28]} />
              <meshToonMaterial color="#D8232A" gradientMap={textures.toonGradient} />
            </mesh>
          </group>
        ))}

        {activeBoats.map((boat, idx) => (
          <group
            key={`boat-${idx}`}
            ref={(el) => {
              boatGroupRefs.current[idx] = el;
            }}
            position={boat.pos}
            rotation={[0, boat.rotY, 0]}
            scale={boat.scale}
          >
            <mesh position={[0, 0.22, 0]} castShadow>
              <boxGeometry args={[1.15, 0.44, 3.2]} />
              <meshToonMaterial color="#6D4B37" gradientMap={textures.toonGradient} />
            </mesh>
            <mesh position={[0, 0.35, 1.8]} rotation={[0.35, 0, 0]} castShadow>
              <boxGeometry args={[0.85, 0.35, 0.9]} />
              <meshToonMaterial color="#583B2A" gradientMap={textures.toonGradient} />
            </mesh>
            <mesh position={[0, 1.65, 0.1]} castShadow>
              <cylinderGeometry args={[0.06, 0.08, 2.8, 10]} />
              <meshToonMaterial color="#4B3426" gradientMap={textures.toonGradient} />
            </mesh>
            <mesh position={[0, 1.85, 0.22]} castShadow>
              <boxGeometry args={[1.85, 1.9, 0.06]} />
              <meshToonMaterial color="#F5F0E6" gradientMap={textures.toonGradient} />
            </mesh>
            <mesh position={[0, 1.85, 0.26]}>
              <boxGeometry args={[1.85, 0.26, 0.03]} />
              <meshToonMaterial color="#D8232A" gradientMap={textures.toonGradient} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
};
