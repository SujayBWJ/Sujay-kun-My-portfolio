import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollMutable } from '../../store/scrollMutable';
import { useScrollStore } from '../../store/useScrollStore';
import { getAnimeTextures } from './animeMaterials';
import { sampleWanoTerrain } from './WanoTerrainMesh';

interface TreePlacement {
  x: number;
  z: number;
  scale: number;
}

const SAKURA_TREES: TreePlacement[] = [
  { x: -6.5, z: -15.5, scale: 1.2 },
  { x: -4.2, z: -21.5, scale: 1.32 },
  { x: 5.8, z: -15.0, scale: 1.25 },
  { x: 7.2, z: -20.5, scale: 1.1 },
  { x: -1.5, z: -23.5, scale: 1.28 },
  { x: 2.8, z: -24.2, scale: 1.15 },
  { x: -8.5, z: -18.5, scale: 1.05 },
  { x: 9.0, z: -17.5, scale: 1.18 },
  { x: -2.6, z: -7.5, scale: 0.95 },
  { x: 6.2, z: -5.0, scale: 1.0 },
  { x: -25.2, z: 20.4, scale: 1.15 },
  { x: -18.2, z: 16.5, scale: 1.0 },
];

const GREEN_PINES: TreePlacement[] = [
  { x: -26, z: 12, scale: 1.15 },
  { x: -29, z: 8, scale: 1.28 },
  { x: -19, z: 6, scale: 1.02 },
  { x: -23, z: 15, scale: 0.98 },
  { x: -30, z: 16, scale: 1.15 },
  { x: -16, z: 19, scale: 0.95 },
  { x: 14, z: 4, scale: 1.18 },
  { x: 26, z: 5, scale: 1.12 },
  { x: 28, z: 13, scale: 1.05 },
  { x: 15, z: 17, scale: 1.0 },
  { x: -10, z: -9, scale: 1.05 },
  { x: 11, z: -8, scale: 1.08 },
];

const SNOW_PINES: TreePlacement[] = [
  { x: 18, z: -15, scale: 1.2 },
  { x: 21, z: -22, scale: 1.32 },
  { x: 27, z: -21, scale: 1.18 },
  { x: 29, z: -14, scale: 1.25 },
  { x: 23, z: -25, scale: 1.12 },
  { x: 17, z: -21, scale: 1.08 },
  { x: 26, z: -11, scale: 0.98 },
];

export const InstancedFlora: React.FC = () => {
  const isMobile = useScrollStore((s) => s.isMobile);
  const textures = useMemo(() => getAnimeTextures(), []);

  const sakuraGroupRef = useRef<THREE.Group>(null);
  const otherFloraGroupRef = useRef<THREE.Group>(null);

  const sakuraTrunkRef = useRef<THREE.InstancedMesh>(null);
  const sakuraCanopyRef = useRef<THREE.InstancedMesh>(null);
  const greenTrunkRef = useRef<THREE.InstancedMesh>(null);
  const greenCanopyRef = useRef<THREE.InstancedMesh>(null);
  const snowTrunkRef = useRef<THREE.InstancedMesh>(null);
  const snowCanopyRef = useRef<THREE.InstancedMesh>(null);

  const sakuraList = useMemo(
    () => (isMobile ? SAKURA_TREES.slice(0, 8) : SAKURA_TREES),
    [isMobile]
  );
  const greenList = useMemo(
    () => (isMobile ? GREEN_PINES.slice(0, 7) : GREEN_PINES),
    [isMobile]
  );
  const snowList = useMemo(
    () => (isMobile ? SNOW_PINES.slice(0, 5) : SNOW_PINES),
    [isMobile]
  );

  useEffect(() => {
    const dummy = new THREE.Object3D();

    if (sakuraTrunkRef.current && sakuraCanopyRef.current) {
      sakuraList.forEach((t, i) => {
        const ty = sampleWanoTerrain(t.x, t.z).y;
        dummy.position.set(t.x, ty + 0.72 * t.scale, t.z);
        dummy.rotation.set(0.05, i * 0.9, 0.04);
        dummy.scale.set(t.scale, t.scale, t.scale);
        dummy.updateMatrix();
        sakuraTrunkRef.current!.setMatrixAt(i, dummy.matrix);

        const lobes: Array<[number, number, number, number]> = [
          [0, 1.75, 0, 1.15],
          [-0.55, 1.55, 0.35, 0.85],
          [0.58, 1.62, -0.3, 0.82],
        ];
        lobes.forEach(([ox, oy, oz, r], lobeIdx) => {
          dummy.position.set(
            t.x + ox * t.scale,
            ty + oy * t.scale,
            t.z + oz * t.scale
          );
          dummy.rotation.set(0, i + lobeIdx, 0);
          dummy.scale.set(t.scale * r * 1.12, t.scale * r * 0.72, t.scale * r * 1.08);
          dummy.updateMatrix();
          sakuraCanopyRef.current!.setMatrixAt(i * 3 + lobeIdx, dummy.matrix);
        });
      });
      sakuraTrunkRef.current.instanceMatrix.needsUpdate = true;
      sakuraCanopyRef.current.instanceMatrix.needsUpdate = true;
    }

    const applyPines = (
      trunkMesh: THREE.InstancedMesh | null,
      canopyMesh: THREE.InstancedMesh | null,
      list: TreePlacement[]
    ) => {
      if (!trunkMesh || !canopyMesh) return;
      list.forEach((t, i) => {
        const ty = sampleWanoTerrain(t.x, t.z).y;
        dummy.position.set(t.x, ty + 0.75 * t.scale, t.z);
        dummy.rotation.set(0, i * 0.7, 0);
        dummy.scale.set(t.scale, t.scale, t.scale);
        dummy.updateMatrix();
        trunkMesh.setMatrixAt(i, dummy.matrix);

        const tiers: Array<[number, number, number]> = [
          [1.45, 1.05, 0.82],
          [2.15, 0.78, 0.78],
        ];
        tiers.forEach(([oy, rxz, ry], tierIdx) => {
          dummy.position.set(t.x, ty + oy * t.scale, t.z);
          dummy.rotation.set(0, i * 0.5, 0);
          dummy.scale.set(t.scale * rxz, t.scale * ry, t.scale * rxz);
          dummy.updateMatrix();
          canopyMesh.setMatrixAt(i * 2 + tierIdx, dummy.matrix);
        });
      });
      trunkMesh.instanceMatrix.needsUpdate = true;
      canopyMesh.instanceMatrix.needsUpdate = true;
    };

    applyPines(greenTrunkRef.current, greenCanopyRef.current, greenList);
    applyPines(snowTrunkRef.current, snowCanopyRef.current, snowList);
  }, [sakuraList, greenList, snowList]);

  useFrame(() => {
    const fEm = scrollMutable.flowerEmergence;
    const wEm = scrollMutable.worldPropsEmergence;

    if (sakuraGroupRef.current) {
      const s = Math.max(0.001, Math.min(1, fEm * 1.25));
      sakuraGroupRef.current.visible = fEm > 0.05;
      sakuraGroupRef.current.scale.set(1, s, 1);
    }

    if (otherFloraGroupRef.current) {
      const s = Math.max(0.001, wEm);
      otherFloraGroupRef.current.visible = wEm > 0.05;
      otherFloraGroupRef.current.scale.set(1, s, 1);
    }
  });

  return (
    <group>
      {/* Sakura Trees emerge during Flower Capital Stage 3 */}
      <group ref={sakuraGroupRef}>
        <instancedMesh ref={sakuraTrunkRef} args={[undefined, undefined, sakuraList.length]} castShadow>
          <cylinderGeometry args={[0.11, 0.21, 1.6, 10]} />
          <meshToonMaterial color="#4A362E" gradientMap={textures.toonGradient} />
        </instancedMesh>
        <instancedMesh
          ref={sakuraCanopyRef}
          args={[undefined, undefined, sakuraList.length * 3]}
          castShadow
        >
          <sphereGeometry args={[1, 14, 10]} />
          <meshToonMaterial
            color="#EBB4C2"
            map={textures.sakuraCanopy}
            gradientMap={textures.toonGradient}
          />
        </instancedMesh>
      </group>

      {/* Other Regional Flora emerge smoothly after Flat Map overview */}
      <group ref={otherFloraGroupRef}>
        <instancedMesh ref={greenTrunkRef} args={[undefined, undefined, greenList.length]} castShadow>
          <cylinderGeometry args={[0.1, 0.17, 1.5, 10]} />
          <meshToonMaterial color="#48392F" gradientMap={textures.toonGradient} />
        </instancedMesh>
        <instancedMesh
          ref={greenCanopyRef}
          args={[undefined, undefined, greenList.length * 2]}
          castShadow
        >
          <sphereGeometry args={[1, 14, 10]} />
          <meshToonMaterial
            color="#3A5B44"
            map={textures.terrainBrush}
            gradientMap={textures.toonGradient}
          />
        </instancedMesh>

        <instancedMesh ref={snowTrunkRef} args={[undefined, undefined, snowList.length]} castShadow>
          <cylinderGeometry args={[0.1, 0.17, 1.5, 10]} />
          <meshToonMaterial color="#3E3735" gradientMap={textures.toonGradient} />
        </instancedMesh>
        <instancedMesh
          ref={snowCanopyRef}
          args={[undefined, undefined, snowList.length * 2]}
          castShadow
        >
          <sphereGeometry args={[1, 14, 10]} />
          <meshToonMaterial
            color="#D5E3EB"
            map={textures.terrainBrush}
            gradientMap={textures.toonGradient}
          />
        </instancedMesh>
      </group>
    </group>
  );
};
