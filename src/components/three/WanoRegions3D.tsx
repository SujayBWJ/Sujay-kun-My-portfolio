import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollMutable } from '../../store/scrollMutable';
import { useScrollStore } from '../../store/useScrollStore';
import { getAnimeTextures } from './animeMaterials';
import { WanoTerrainMesh, sampleWanoTerrain } from './WanoTerrainMesh';

const KURI_PATH_COORDS: Array<[number, number]> = [
  [-26, 18],
  [-23.5, 13.5],
  [-21, 10],
  [-22.5, 6.2],
  [-19.5, 3.2],
];

const KIBI_LANTERNS: Array<[number, number]> = [
  [-26.5, -15.2],
  [-24.2, -17.5],
  [-21.4, -14.8],
  [-23.5, -12.6],
  [-19.8, -16.8],
];

const EBISU_STALLS: Array<[number, number]> = [
  [-0.8, -5.2],
  [1.8, -5.8],
  [4.3, -6.4],
  [0.5, -8.2],
  [3.4, -8.8],
];

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutBack(t: number): number {
  const c1 = 1.4;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function createCurvedPagodaRoofGeometry(baseRadius: number, height: number): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [];
  const steps = 10;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const r = baseRadius * (1 - Math.pow(t, 0.72));
    const y = height * Math.pow(t, 1.38) + (t < 0.2 ? (0.2 - t) * 0.45 : 0);
    pts.push(new THREE.Vector2(Math.max(0.02, r), y));
  }
  const geo = new THREE.LatheGeometry(pts, 4);
  geo.rotateY(Math.PI / 4);
  geo.computeVertexNormals();
  return geo;
}

const PagodaTier: React.FC<{
  y: number;
  wallSize: number;
  wallHeight: number;
  wallColor: string;
  roofHeight: number;
  roofGeo: THREE.LatheGeometry;
}> = ({ y, wallSize, wallHeight, wallColor, roofHeight, roofGeo }) => {
  const textures = useMemo(() => getAnimeTextures(), []);
  return (
    <group position={[0, y, 0]}>
      <mesh position={[0, wallHeight * 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[wallSize, wallHeight, wallSize]} />
        <meshToonMaterial
          color={wallColor}
          map={textures.shikkuiWall}
          gradientMap={textures.toonGradient}
        />
      </mesh>
      <mesh position={[0, 0.12, 0]} castShadow>
        <boxGeometry args={[wallSize + 0.42, 0.16, wallSize + 0.42]} />
        <meshToonMaterial color="#D8232A" gradientMap={textures.toonGradient} />
      </mesh>
      <mesh position={[0, wallHeight - 0.08, 0]} geometry={roofGeo} castShadow>
        <meshToonMaterial
          color="#2C2930"
          map={textures.kawaraRoof}
          gradientMap={textures.toonGradient}
        />
      </mesh>
      <mesh position={[0, wallHeight + roofHeight * 0.92, 0]}>
        <boxGeometry args={[wallSize * 0.25, 0.1, wallSize * 0.25]} />
        <meshToonMaterial color="#D8232A" gradientMap={textures.toonGradient} />
      </mesh>
    </group>
  );
};

export const WanoRegions3D: React.FC = () => {
  const isMobile = useScrollStore((s) => s.isMobile);
  const prefersReducedMotion = useScrollStore((s) => s.prefersReducedMotion);
  const textures = useMemo(() => getAnimeTextures(), []);

  // Flower Capital telescopic emergence refs
  const flowerRootRef = useRef<THREE.Group>(null);
  const stonePlinthRef = useRef<THREE.Mesh>(null);
  const mainTierRefs = useRef<Array<THREE.Group | null>>([]);
  const spireRef = useRef<THREE.Mesh>(null);
  const flankRefs = useRef<Array<THREE.Group | null>>([]);

  // Remaining regions emergence group
  const otherRegionsRef = useRef<THREE.Group>(null);
  const kuriMarkerRef = useRef<THREE.Group>(null);
  const lanternLightsRef = useRef<Array<THREE.Mesh | null>>([]);

  const roofGeos = useMemo(
    () => ({
      t1: createCurvedPagodaRoofGeometry(3.4, 1.05),
      t2: createCurvedPagodaRoofGeometry(2.65, 0.95),
      t3: createCurvedPagodaRoofGeometry(2.05, 0.9),
      t4: createCurvedPagodaRoofGeometry(1.5, 1.05),
      flank1: createCurvedPagodaRoofGeometry(1.9, 0.8),
      flank2: createCurvedPagodaRoofGeometry(1.4, 0.8),
      house: createCurvedPagodaRoofGeometry(1.15, 0.65),
    }),
    []
  );

  const kuriCurve = useMemo(() => {
    const pts = KURI_PATH_COORDS.map(([x, z]) => {
      const { y } = sampleWanoTerrain(x, z);
      return new THREE.Vector3(x, y + 0.14, z);
    });
    return new THREE.CatmullRomCurve3(pts);
  }, []);

  const kuriTubeGeo = useMemo(
    () => new THREE.TubeGeometry(kuriCurve, isMobile ? 28 : 48, 0.26, 8, false),
    [kuriCurve, isMobile]
  );

  useEffect(() => {
    return () => {
      Object.values(roofGeos).forEach((g) => g.dispose());
      kuriTubeGeo.dispose();
    };
  }, [roofGeos, kuriTubeGeo]);

  const flowerY = useMemo(() => sampleWanoTerrain(0, -18).y, []);
  const kibiY = useMemo(() => sampleWanoTerrain(-24, -16).y, []);
  const udonY = useMemo(() => sampleWanoTerrain(-7, 8).y, []);
  const ringoY = useMemo(() => sampleWanoTerrain(24, -18).y, []);
  const hakumaiY = useMemo(() => sampleWanoTerrain(20, 10).y, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const elev = scrollMutable.terrainElevation;
    const fEm = scrollMutable.flowerEmergence;
    const worldEm = scrollMutable.worldPropsEmergence;

    // 1. Flower Capital Stage 3 Telescopic Emergence (Game of Thrones style!)
    if (flowerRootRef.current) {
      flowerRootRef.current.visible = fEm > 0.01;
      flowerRootRef.current.position.y = flowerY * elev;
    }

    if (stonePlinthRef.current) {
      const p = clamp01(fEm / 0.28);
      stonePlinthRef.current.scale.set(1, Math.max(0.01, p), 1);
    }

    // Main Shogun Pagoda tiers rise sequentially bottom-to-top
    const tierWindows: Array<[number, number]> = [
      [0.1, 0.42],
      [0.26, 0.58],
      [0.42, 0.74],
      [0.58, 0.9],
    ];
    mainTierRefs.current.forEach((group, idx) => {
      if (!group) return;
      const [start, end] = tierWindows[idx];
      const localT = clamp01((fEm - start) / (end - start));
      const s = easeOutBack(localT);
      group.visible = localT > 0.01;
      group.scale.set(Math.max(0.01, s), Math.max(0.01, s), Math.max(0.01, s));
    });

    if (spireRef.current) {
      const spT = clamp01((fEm - 0.72) / 0.28);
      spireRef.current.visible = spT > 0.01;
      spireRef.current.scale.set(1, Math.max(0.01, spT), 1);
    }

    flankRefs.current.forEach((group, idx) => {
      if (!group) return;
      const offset = 0.28 + idx * 0.1;
      const localT = clamp01((fEm - offset) / 0.46);
      const s = easeOutBack(localT);
      group.visible = localT > 0.01;
      group.scale.set(Math.max(0.01, s), Math.max(0.01, s), Math.max(0.01, s));
    });

    // 2. Remaining Regions Emergence
    if (otherRegionsRef.current) {
      otherRegionsRef.current.visible = worldEm > 0.02;
      otherRegionsRef.current.scale.set(1, Math.max(0.001, worldEm), 1);
    }

    // 3. Kuri Trail Straw-Hat Marker
    if (kuriMarkerRef.current) {
      const u = Math.max(0.02, Math.min(0.98, scrollMutable.experienceProgress));
      const pos = kuriCurve.getPointAt(u);
      const tangent = kuriCurve.getTangentAt(u);
      kuriMarkerRef.current.position.set(pos.x, pos.y + 0.34, pos.z);
      kuriMarkerRef.current.rotation.y = Math.atan2(tangent.x, tangent.z);
    }

    if (!prefersReducedMotion) {
      lanternLightsRef.current.forEach((mesh, idx) => {
        if (!mesh) return;
        mesh.rotation.z = Math.sin(t * 1.4 + idx) * 0.08;
      });
    }
  });

  return (
    <group>
      {/* Unified 2D-to-3D Morphing Wano Terrain + Sacred Mount + Onigashima */}
      <WanoTerrainMesh />

      {/* ============================================================
          02. FLOWER CAPITAL (Centre-North) — Telescopic GoT Emergence
          ============================================================ */}
      <group ref={flowerRootRef} position={[0, flowerY, -18]}>
        <mesh ref={stonePlinthRef} position={[0, 0.45, -1.8]} castShadow receiveShadow>
          <cylinderGeometry args={[3.4, 4.1, 1.1, 16]} />
          <meshToonMaterial
            color="#5C554F"
            map={textures.rockStrata}
            gradientMap={textures.toonGradient}
          />
        </mesh>

        {/* Grand 4-Tier Shogun Pagoda */}
        <group position={[0, 1.0, -1.8]}>
          <group
            ref={(el) => {
              mainTierRefs.current[0] = el;
            }}
          >
            <PagodaTier
              y={0}
              wallSize={3.6}
              wallHeight={1.2}
              wallColor="#F5EFE4"
              roofHeight={1.05}
              roofGeo={roofGeos.t1}
            />
          </group>
          <group
            ref={(el) => {
              mainTierRefs.current[1] = el;
            }}
          >
            <PagodaTier
              y={1.85}
              wallSize={2.75}
              wallHeight={1.05}
              wallColor="#D8232A"
              roofHeight={0.95}
              roofGeo={roofGeos.t2}
            />
          </group>
          <group
            ref={(el) => {
              mainTierRefs.current[2] = el;
            }}
          >
            <PagodaTier
              y={3.5}
              wallSize={2.05}
              wallHeight={0.95}
              wallColor="#F5EFE4"
              roofHeight={0.9}
              roofGeo={roofGeos.t3}
            />
          </group>
          <group
            ref={(el) => {
              mainTierRefs.current[3] = el;
            }}
          >
            <PagodaTier
              y={5.0}
              wallSize={1.4}
              wallHeight={0.85}
              wallColor="#D8232A"
              roofHeight={1.05}
              roofGeo={roofGeos.t4}
            />
          </group>
          <mesh ref={spireRef} position={[0, 7.25, 0]}>
            <cylinderGeometry args={[0.04, 0.12, 1.4, 10]} />
            <meshToonMaterial color="#E09C34" gradientMap={textures.toonGradient} />
          </mesh>
        </group>

        {/* Flanking 2-Tier Pagodas */}
        {[
          [-5.2, 0.1, 1.1],
          [5.2, 0.1, 1.1],
        ].map((pos, idx) => (
          <group
            key={`flank-${idx}`}
            ref={(el) => {
              flankRefs.current[idx] = el;
            }}
            position={pos as [number, number, number]}
          >
            <PagodaTier
              y={0}
              wallSize={1.85}
              wallHeight={1.15}
              wallColor="#F5EFE4"
              roofHeight={0.8}
              roofGeo={roofGeos.flank1}
            />
            <PagodaTier
              y={1.65}
              wallSize={1.3}
              wallHeight={0.9}
              wallColor="#D8232A"
              roofHeight={0.8}
              roofGeo={roofGeos.flank2}
            />
          </group>
        ))}
      </group>

      {/* ============================================================
          REMAINING WANO REGIONS (Emerge after 2D overview)
          ============================================================ */}
      <group ref={otherRegionsRef}>
        {/* EBISU TOWN */}
        <group>
          {EBISU_STALLS.map(([sx, sz], idx) => {
            const sy = sampleWanoTerrain(sx, sz).y;
            return (
              <group
                key={`ebisu-stall-${idx}`}
                position={[sx, sy, sz]}
                rotation={[0, idx * 0.18 - 0.25, 0]}
              >
                <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
                  <boxGeometry args={[1.75, 0.9, 1.25]} />
                  <meshToonMaterial
                    color="#F5EFE4"
                    map={textures.shikkuiWall}
                    gradientMap={textures.toonGradient}
                  />
                </mesh>
                <mesh position={[0, 0.9, 0]} geometry={roofGeos.house} castShadow>
                  <meshToonMaterial
                    color={idx % 2 === 0 ? '#363E46' : '#6B3D34'}
                    map={textures.kawaraRoof}
                    gradientMap={textures.toonGradient}
                  />
                </mesh>
                <mesh position={[0, 0.72, 0.65]}>
                  <boxGeometry args={[1.4, 0.28, 0.05]} />
                  <meshToonMaterial
                    color={idx % 2 === 0 ? '#D8232A' : '#F4EFE6'}
                    gradientMap={textures.toonGradient}
                  />
                </mesh>
                <mesh position={[0.72, 0.68, 0.72]}>
                  <sphereGeometry args={[0.14, 10, 8]} />
                  <meshStandardMaterial color="#FFE7BA" emissive="#E09C34" emissiveIntensity={1.2} />
                </mesh>
              </group>
            );
          })}
        </group>

        {/* KURI */}
        <group>
          {[
            [-21, 10],
            [-19.5, 3.2],
            [-26, 18],
          ].map(([kx, kz], idx) => {
            const ky = sampleWanoTerrain(kx, kz).y;
            return (
              <group key={`kuri-village-${idx}`} position={[kx, ky, kz]}>
                <mesh position={[-0.65, 0.35, 0]} castShadow>
                  <boxGeometry args={[1.15, 0.72, 1.15]} />
                  <meshToonMaterial
                    color="#EFE7DA"
                    map={textures.shikkuiWall}
                    gradientMap={textures.toonGradient}
                  />
                </mesh>
                <mesh position={[-0.65, 0.7, 0]} geometry={roofGeos.house} scale={0.78} castShadow>
                  <meshToonMaterial
                    color="#4D4034"
                    map={textures.kawaraRoof}
                    gradientMap={textures.toonGradient}
                  />
                </mesh>
                <mesh position={[0.95, 0.32, 0.4]} castShadow>
                  <boxGeometry args={[1.0, 0.68, 1.0]} />
                  <meshToonMaterial
                    color="#EFE7DA"
                    map={textures.shikkuiWall}
                    gradientMap={textures.toonGradient}
                  />
                </mesh>
                <mesh position={[0.95, 0.64, 0.4]} geometry={roofGeos.house} scale={0.7} castShadow>
                  <meshToonMaterial
                    color="#3D4B3A"
                    map={textures.kawaraRoof}
                    gradientMap={textures.toonGradient}
                  />
                </mesh>
              </group>
            );
          })}

          <mesh geometry={kuriTubeGeo} receiveShadow>
            <meshToonMaterial color="#CEB999" gradientMap={textures.toonGradient} />
          </mesh>

          <group ref={kuriMarkerRef}>
            <mesh castShadow>
              <boxGeometry args={[0.56, 0.22, 0.98]} />
              <meshToonMaterial color="#D8232A" gradientMap={textures.toonGradient} />
            </mesh>
            <mesh position={[0, 0.22, 0]} castShadow>
              <cylinderGeometry args={[0.34, 0.38, 0.06, 16]} />
              <meshToonMaterial
                color="#E0BA6B"
                map={textures.strawWeave}
                gradientMap={textures.toonGradient}
              />
            </mesh>
            <mesh position={[0, 0.32, 0]}>
              <cylinderGeometry args={[0.17, 0.2, 0.16, 16]} />
              <meshToonMaterial
                color="#E0BA6B"
                map={textures.strawWeave}
                gradientMap={textures.toonGradient}
              />
            </mesh>
            <mesh position={[0, 0.27, 0]}>
              <cylinderGeometry args={[0.205, 0.21, 0.05, 16]} />
              <meshToonMaterial color="#D8232A" gradientMap={textures.toonGradient} />
            </mesh>
          </group>
        </group>

        {/* KIBI */}
        <group>
          <group position={[-24, kibiY, -13.8]}>
            <mesh position={[-1.4, 1.1, 0]} castShadow>
              <boxGeometry args={[1.25, 2.2, 1.8]} />
              <meshToonMaterial
                color="#5C4E43"
                map={textures.rockStrata}
                gradientMap={textures.toonGradient}
              />
            </mesh>
            <mesh position={[1.4, 1.1, 0]} castShadow>
              <boxGeometry args={[1.25, 2.2, 1.8]} />
              <meshToonMaterial
                color="#5C4E43"
                map={textures.rockStrata}
                gradientMap={textures.toonGradient}
              />
            </mesh>
            <mesh position={[0, 2.35, 0]} castShadow>
              <boxGeometry args={[4.2, 0.9, 2.0]} />
              <meshToonMaterial
                color="#52463B"
                map={textures.rockStrata}
                gradientMap={textures.toonGradient}
              />
            </mesh>
            <mesh position={[0, 1.0, -0.1]}>
              <boxGeometry args={[1.7, 1.9, 1.5]} />
              <meshBasicMaterial color="#181311" />
            </mesh>
          </group>

          {KIBI_LANTERNS.map(([lx, lz], idx) => {
            const ly = sampleWanoTerrain(lx, lz).y;
            return (
              <group key={`kibi-lantern-${idx}`} position={[lx, ly + 1.5, lz]}>
                <mesh position={[0, -0.75, 0]} castShadow>
                  <cylinderGeometry args={[0.05, 0.06, 1.55, 8]} />
                  <meshToonMaterial color="#3E3027" gradientMap={textures.toonGradient} />
                </mesh>
                <mesh
                  ref={(el) => {
                    lanternLightsRef.current[idx] = el;
                  }}
                  position={[0, 0.05, 0.2]}
                >
                  <cylinderGeometry args={[0.2, 0.16, 0.44, 12]} />
                  <meshStandardMaterial color="#FBE6BF" emissive="#E88B42" emissiveIntensity={1.35} />
                </mesh>
              </group>
            );
          })}
        </group>

        {/* UDON */}
        <group position={[-7, udonY, 8]}>
          {[
            [-2.8, 0.1, 1.4, 0.3],
            [-0.9, 0.1, -1.6, 0.1],
            [1.6, 0.1, -1.4, -0.2],
            [3.1, 0.1, 1.2, -0.4],
          ].map(([x, y, z, ry], idx) => (
            <group key={`udon-chamber-${idx}`} position={[x, y, z]} rotation={[0, ry, 0]}>
              <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
                <boxGeometry args={[1.6, 1.55, 1.45]} />
                <meshToonMaterial
                  color="#4B4340"
                  map={textures.rockStrata}
                  gradientMap={textures.toonGradient}
                />
              </mesh>
              <mesh position={[0, 0.55, 0.65]}>
                <boxGeometry args={[0.85, 1.0, 0.25]} />
                <meshBasicMaterial color="#181211" />
              </mesh>
              <mesh position={[0, 0.35, 0.79]}>
                <boxGeometry args={[0.45, 0.14, 0.08]} />
                <meshStandardMaterial color="#D8232A" emissive="#E09C34" emissiveIntensity={1.1} />
              </mesh>
            </group>
          ))}

          {[
            [-3.4, 1.7, -2.5, 3.4],
            [2.8, 1.4, -3.0, 2.8],
          ].map(([cx, cy, cz, ch], idx) => (
            <mesh key={`udon-chimney-${idx}`} position={[cx, cy, cz]} castShadow>
              <cylinderGeometry args={[0.42, 0.68, ch, 12]} />
              <meshToonMaterial color="#383230" gradientMap={textures.toonGradient} />
            </mesh>
          ))}
        </group>

        {/* RINGO */}
        <group position={[24, ringoY, -18]}>
          {[
            [-3.0, 0.1, 1.5],
            [-1.5, 0.1, -1.2],
            [0.8, 0.1, -2.6],
            [2.8, 0.1, 0.6],
            [1.2, 0.1, 2.2],
            [-2.4, 0.1, -3.5],
          ].map((pos, idx) => (
            <group key={`ringo-stone-${idx}`} position={pos as [number, number, number]}>
              <mesh position={[0, 0.65, 0]} castShadow>
                <boxGeometry args={[0.62, 1.3, 0.42]} />
                <meshToonMaterial
                  color="#737D84"
                  map={textures.rockStrata}
                  gradientMap={textures.toonGradient}
                />
              </mesh>
              <mesh position={[0, 1.34, 0]}>
                <boxGeometry args={[0.72, 0.16, 0.5]} />
                <meshToonMaterial color="#F2F7FA" gradientMap={textures.toonGradient} />
              </mesh>
            </group>
          ))}

          <group position={[0, 0.1, 3.8]} rotation={[0, -0.35, 0]}>
            <mesh position={[-0.85, 1.2, 0]} castShadow>
              <cylinderGeometry args={[0.11, 0.13, 2.4, 10]} />
              <meshToonMaterial color="#596168" gradientMap={textures.toonGradient} />
            </mesh>
            <mesh position={[0.85, 1.2, 0]} castShadow>
              <cylinderGeometry args={[0.11, 0.13, 2.4, 10]} />
              <meshToonMaterial color="#596168" gradientMap={textures.toonGradient} />
            </mesh>
            <mesh position={[0, 2.35, 0]} castShadow>
              <boxGeometry args={[2.55, 0.2, 0.24]} />
              <meshToonMaterial color="#485056" gradientMap={textures.toonGradient} />
            </mesh>
            <mesh position={[0, 2.5, 0]}>
              <boxGeometry args={[2.6, 0.12, 0.28]} />
              <meshToonMaterial color="#F4F8FA" gradientMap={textures.toonGradient} />
            </mesh>
          </group>
        </group>

        {/* HAKUMAI */}
        <group>
          <mesh position={[19, hakumaiY + 0.08, 11]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[3.4, 24]} />
            <meshToonMaterial
              color="#93B7C7"
              map={textures.waterRipple}
              gradientMap={textures.toonGradient}
            />
          </mesh>

          <group position={[25.8, 0.2, 21.4]} rotation={[0, -0.35, 0]}>
            <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
              <boxGeometry args={[3.5, 0.26, 5.6]} />
              <meshToonMaterial color="#7C5E46" gradientMap={textures.toonGradient} />
            </mesh>
            <mesh position={[-0.4, 0.85, -1.6]} castShadow>
              <boxGeometry args={[2.1, 1.15, 1.9]} />
              <meshToonMaterial
                color="#EFE7DA"
                map={textures.shikkuiWall}
                gradientMap={textures.toonGradient}
              />
            </mesh>
            <mesh position={[-0.4, 1.42, -1.6]} geometry={roofGeos.house} scale={1.15} castShadow>
              <meshToonMaterial
                color="#3A3533"
                map={textures.kawaraRoof}
                gradientMap={textures.toonGradient}
              />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
};
