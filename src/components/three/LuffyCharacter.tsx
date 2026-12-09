import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollMutable } from '../../store/scrollMutable';
import { useScrollStore } from '../../store/useScrollStore';
import { getAnimeTextures } from './animeMaterials';
import { sampleWanoTerrain } from './WanoTerrainMesh';

export const LuffyCharacter: React.FC<{
  rotationY?: number;
}> = ({ rotationY = 0.65 }) => {
  const prefersReducedMotion = useScrollStore((s) => s.prefersReducedMotion);
  const textures = useMemo(() => getAnimeTextures(), []);

  const rootRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const haoriRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);

  const overlookPos = useMemo<[number, number, number]>(() => {
    const x = -21.4;
    const z = 22.8;
    const { y } = sampleWanoTerrain(x, z);
    return [x, y, z];
  }, []);

  useFrame(({ clock }) => {
    const wEm = scrollMutable.worldPropsEmergence;
    if (rootRef.current) {
      rootRef.current.visible = wEm > 0.03;
      const s = Math.max(0.001, wEm);
      rootRef.current.scale.set(1, s, 1);
    }

    if (prefersReducedMotion) return;
    const t = clock.getElapsedTime();

    if (bodyRef.current) {
      bodyRef.current.position.y = Math.sin(t * 1.55) * 0.03;
    }
    if (haoriRef.current) {
      haoriRef.current.rotation.x = 0.14 + Math.sin(t * 2.3) * 0.055;
      haoriRef.current.rotation.z = Math.cos(t * 1.8) * 0.03;
    }
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.65) * 0.05;
    }
  });

  return (
    <group ref={rootRef} position={overlookPos} rotation={[0, rotationY, 0]}>
      <group position={[0, -0.35, 0]}>
        <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.65, 2.25, 0.95, 20]} />
          <meshToonMaterial
            color="#736B63"
            map={textures.rockStrata}
            gradientMap={textures.toonGradient}
          />
        </mesh>
        <mesh position={[0.75, -0.08, -0.55]} castShadow receiveShadow>
          <sphereGeometry args={[0.85, 16, 12]} />
          <meshToonMaterial
            color="#655E57"
            map={textures.rockStrata}
            gradientMap={textures.toonGradient}
          />
        </mesh>
        <mesh position={[-0.85, -0.1, 0.6]} castShadow receiveShadow>
          <sphereGeometry args={[0.72, 16, 12]} />
          <meshToonMaterial
            color="#7E756D"
            map={textures.rockStrata}
            gradientMap={textures.toonGradient}
          />
        </mesh>
      </group>

      <group ref={bodyRef} position={[0, 0.16, 0]} scale={1.16}>
        <group position={[0, 0.55, 0]}>
          <mesh position={[-0.18, 0.05, 0.05]} rotation={[0.06, 0, 0.05]} castShadow>
            <capsuleGeometry args={[0.1, 0.45, 10, 14]} />
            <meshToonMaterial color="#EAC0A4" gradientMap={textures.toonGradient} />
          </mesh>
          <mesh position={[0.18, 0.05, -0.04]} rotation={[-0.06, 0, -0.05]} castShadow>
            <capsuleGeometry args={[0.1, 0.45, 10, 14]} />
            <meshToonMaterial color="#EAC0A4" gradientMap={textures.toonGradient} />
          </mesh>
          <mesh position={[-0.19, -0.38, 0.1]} castShadow>
            <boxGeometry args={[0.18, 0.07, 0.34]} />
            <meshToonMaterial color="#CEA469" gradientMap={textures.toonGradient} />
          </mesh>
          <mesh position={[0.19, -0.38, -0.02]} castShadow>
            <boxGeometry args={[0.18, 0.07, 0.34]} />
            <meshToonMaterial color="#CEA469" gradientMap={textures.toonGradient} />
          </mesh>
          <mesh position={[0, 0.46, 0]} castShadow>
            <cylinderGeometry args={[0.3, 0.36, 0.5, 18]} />
            <meshToonMaterial color="#2A2529" gradientMap={textures.toonGradient} />
          </mesh>
        </group>

        <group position={[0, 1.35, 0]}>
          <mesh position={[0, 0.05, 0]} castShadow>
            <capsuleGeometry args={[0.25, 0.36, 12, 18]} />
            <meshToonMaterial color="#EAC0A4" gradientMap={textures.toonGradient} />
          </mesh>
          <mesh position={[0, 0.1, 0.246]} rotation={[0, 0, 0.72]}>
            <boxGeometry args={[0.26, 0.045, 0.03]} />
            <meshToonMaterial color="#B56A5A" gradientMap={textures.toonGradient} />
          </mesh>
          <mesh position={[0, 0.1, 0.246]} rotation={[0, 0, -0.72]}>
            <boxGeometry args={[0.26, 0.045, 0.03]} />
            <meshToonMaterial color="#B56A5A" gradientMap={textures.toonGradient} />
          </mesh>
          <mesh position={[-0.17, 0.02, 0.02]} rotation={[0, 0, 0.08]} castShadow>
            <boxGeometry args={[0.22, 0.62, 0.48]} />
            <meshToonMaterial color="#D8232A" gradientMap={textures.toonGradient} />
          </mesh>
          <mesh position={[0.17, 0.02, 0.02]} rotation={[0, 0, -0.08]} castShadow>
            <boxGeometry args={[0.22, 0.62, 0.48]} />
            <meshToonMaterial color="#D8232A" gradientMap={textures.toonGradient} />
          </mesh>
          <mesh position={[0, 0.04, -0.14]} castShadow>
            <boxGeometry args={[0.52, 0.62, 0.24]} />
            <meshToonMaterial color="#D8232A" gradientMap={textures.toonGradient} />
          </mesh>
          <mesh position={[0, -0.22, 0]} castShadow>
            <cylinderGeometry args={[0.315, 0.315, 0.22, 20]} />
            <meshToonMaterial color="#593E75" gradientMap={textures.toonGradient} />
          </mesh>
          <group position={[-0.36, -0.18, 0.04]} rotation={[0.45, 0.18, -0.2]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.032, 0.028, 1.05, 12]} />
              <meshToonMaterial color="#422C59" gradientMap={textures.toonGradient} />
            </mesh>
            <mesh position={[0, 0.36, 0]}>
              <cylinderGeometry args={[0.075, 0.075, 0.03, 14]} />
              <meshToonMaterial color="#E09C34" gradientMap={textures.toonGradient} />
            </mesh>
            <mesh position={[0, 0.52, 0]}>
              <cylinderGeometry args={[0.03, 0.032, 0.28, 12]} />
              <meshToonMaterial color="#201A20" gradientMap={textures.toonGradient} />
            </mesh>
          </group>
          <mesh position={[-0.34, 0.06, 0.06]} rotation={[0.18, 0, 0.24]} castShadow>
            <capsuleGeometry args={[0.078, 0.42, 10, 14]} />
            <meshToonMaterial color="#EAC0A4" gradientMap={textures.toonGradient} />
          </mesh>
          <mesh position={[0.35, 0.08, 0.1]} rotation={[-0.28, 0, -0.22]} castShadow>
            <capsuleGeometry args={[0.078, 0.42, 10, 14]} />
            <meshToonMaterial color="#EAC0A4" gradientMap={textures.toonGradient} />
          </mesh>
          <group ref={haoriRef} position={[0, 0.34, -0.12]} rotation={[0.14, 0, 0]}>
            <mesh position={[0, 0.02, 0.05]} castShadow>
              <boxGeometry args={[0.78, 0.14, 0.42]} />
              <meshToonMaterial color="#1E1A19" gradientMap={textures.toonGradient} />
            </mesh>
            <mesh position={[0, -0.52, -0.12]} rotation={[0.16, 0, 0]} castShadow>
              <boxGeometry args={[0.76, 1.08, 0.12]} />
              <meshToonMaterial color="#1E1A19" gradientMap={textures.toonGradient} />
            </mesh>
            <mesh position={[-0.44, -0.35, -0.05]} rotation={[0.1, 0, 0.18]} castShadow>
              <boxGeometry args={[0.18, 0.68, 0.18]} />
              <meshToonMaterial color="#1E1A19" gradientMap={textures.toonGradient} />
            </mesh>
            <mesh position={[0.44, -0.35, -0.05]} rotation={[0.1, 0, -0.18]} castShadow>
              <boxGeometry args={[0.18, 0.68, 0.18]} />
              <meshToonMaterial color="#1E1A19" gradientMap={textures.toonGradient} />
            </mesh>
          </group>
        </group>

        <group ref={headRef} position={[0, 1.96, 0.02]}>
          <mesh castShadow>
            <sphereGeometry args={[0.24, 24, 20]} />
            <meshToonMaterial color="#EAC0A4" gradientMap={textures.toonGradient} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.252, 20, 16]} />
            <meshBasicMaterial color="#141110" side={THREE.BackSide} />
          </mesh>

          {[-0.085, 0.085].map((ex, idx) => (
            <group key={`eye-${idx}`} position={[ex, 0.03, 0.215]}>
              <mesh>
                <sphereGeometry args={[0.036, 10, 10]} />
                <meshBasicMaterial color="#FFFFFF" />
              </mesh>
              <mesh position={[0, 0, 0.015]}>
                <sphereGeometry args={[0.024, 10, 10]} />
                <meshBasicMaterial color="#141110" />
              </mesh>
              <mesh position={[0.008, 0.01, 0.032]}>
                <sphereGeometry args={[0.008, 6, 6]} />
                <meshBasicMaterial color="#FFFFFF" />
              </mesh>
            </group>
          ))}

          <mesh position={[-0.095, -0.035, 0.228]} rotation={[0, 0, 0.15]}>
            <boxGeometry args={[0.058, 0.012, 0.01]} />
            <meshBasicMaterial color="#7A443B" />
          </mesh>
          <mesh position={[0, -0.082, 0.22]}>
            <boxGeometry args={[0.125, 0.028, 0.02]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>

          <mesh position={[0, 0.06, -0.07]} castShadow>
            <sphereGeometry args={[0.242, 18, 14]} />
            <meshToonMaterial color="#171413" gradientMap={textures.toonGradient} />
          </mesh>
          <mesh position={[-0.16, 0.07, 0.11]} rotation={[0.2, 0, 0.4]}>
            <coneGeometry args={[0.07, 0.18, 10]} />
            <meshToonMaterial color="#171413" gradientMap={textures.toonGradient} />
          </mesh>
          <mesh position={[0.16, 0.07, 0.11]} rotation={[0.2, 0, -0.4]}>
            <coneGeometry args={[0.07, 0.18, 10]} />
            <meshToonMaterial color="#171413" gradientMap={textures.toonGradient} />
          </mesh>
          <mesh position={[0, 0.08, 0.18]} rotation={[0.5, 0, 0]}>
            <coneGeometry args={[0.08, 0.16, 10]} />
            <meshToonMaterial color="#171413" gradientMap={textures.toonGradient} />
          </mesh>

          <group position={[0, 0.17, -0.02]} rotation={[-0.16, 0, 0.04]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.49, 0.53, 0.045, 28]} />
              <meshToonMaterial
                color="#E5BE6D"
                map={textures.strawWeave}
                gradientMap={textures.toonGradient}
              />
            </mesh>
            <mesh>
              <cylinderGeometry args={[0.505, 0.545, 0.052, 24]} />
              <meshBasicMaterial color="#141110" side={THREE.BackSide} />
            </mesh>
            <mesh position={[0, 0.13, 0]} castShadow>
              <cylinderGeometry args={[0.22, 0.26, 0.24, 24]} />
              <meshToonMaterial
                color="#E5BE6D"
                map={textures.strawWeave}
                gradientMap={textures.toonGradient}
              />
            </mesh>
            <mesh position={[0, 0.24, 0]} castShadow>
              <sphereGeometry args={[0.22, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
              <meshToonMaterial
                color="#E5BE6D"
                map={textures.strawWeave}
                gradientMap={textures.toonGradient}
              />
            </mesh>
            <mesh position={[0, 0.06, 0]}>
              <cylinderGeometry args={[0.264, 0.27, 0.076, 24]} />
              <meshToonMaterial color="#D8232A" gradientMap={textures.toonGradient} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
};
