import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WANO_MAP_BOUNDS } from '../../data/regions';
import { scrollMutable } from '../../store/scrollMutable';
import { useScrollStore } from '../../store/useScrollStore';
import { getAnimeTextures } from './animeMaterials';
import { getWano2DMapTexture, getWanoCoastRadius } from './wanoMapIllustration';

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function radialInfluence(
  x: number,
  z: number,
  cx: number,
  cz: number,
  innerR: number,
  outerR: number
): number {
  const d = Math.hypot(x - cx, z - cz);
  return 1 - smoothstep(innerR, outerR, d);
}

/**
 * Continuous heightmap & biome color sampler aligned with WANO_MAP_BOUNDS.
 */
export function sampleWanoTerrain(x: number, z: number): { y: number; color: THREE.Color } {
  const shiftedZ = z + 3;
  const angle = Math.atan2(shiftedZ, x);
  const organicCoastR = getWanoCoastRadius(angle);
  const distCenter = Math.hypot(x, shiftedZ);

  const islandMask = 1 - smoothstep(organicCoastR - 4.0, organicCoastR + 1.6, distCenter);

  const waveNoise =
    Math.sin(x * 0.14 + z * 0.08) * 0.45 + Math.cos(x * 0.09 - z * 0.15) * 0.38;

  let height = 1.45 + waveNoise * 0.55;

  const flowerInf = radialInfluence(x, z, 0, -18, 7.5, 16.5);
  height += flowerInf * 3.15;

  const kibiInf = radialInfluence(x, z, -24, -16, 4.0, 14.5);
  const kibiPeak = radialInfluence(x, z, -27, -18, 0.5, 7.5);
  height += kibiInf * 2.1 + kibiPeak * 3.4;

  const ringoInf = radialInfluence(x, z, 24, -18, 5.0, 15.0);
  height += ringoInf * 2.35;

  const kuriInf = radialInfluence(x, z, -22, 10, 6.0, 15.5);
  const atamayamaInf = radialInfluence(x, z, -29, 4, 0.5, 6.5);
  const overlookInf = radialInfluence(x, z, -21.4, 22.8, 1.4, 4.8);
  height += kuriInf * 1.15 + atamayamaInf * 5.2 + overlookInf * 2.45;

  const udonInf = radialInfluence(x, z, -7, 8, 4.5, 11.5);
  const udonInner = radialInfluence(x, z, -7, 8, 1.0, 5.2);
  height += udonInf * 1.25 - udonInner * 0.55;

  const hakumaiInf = radialInfluence(x, z, 20, 10, 4.0, 14.5);
  const terracedVal = Math.round(hakumaiInf * 1.65 * 3.5) / 3.5;
  height += terracedVal;

  // Outside mainland drops smoothly beneath the ocean surface (-1.8)
  const finalY = -1.8 + (height + 1.8) * islandMask;

  const cBase = new THREE.Color('#6F825A');
  const cFlower = new THREE.Color('#D5C8BC');
  const cKibi = new THREE.Color('#7C6959');
  const cRingo = new THREE.Color('#E3ECEF');
  const cUdon = new THREE.Color('#AD5A40');
  const cHakumai = new THREE.Color('#7B9B64');
  const cCliff = new THREE.Color('#5A534C');

  const color = cBase.clone();
  color.lerp(cFlower, flowerInf * 0.85);
  color.lerp(cKibi, kibiInf * 0.88);
  color.lerp(cRingo, ringoInf * 0.94);
  color.lerp(cUdon, udonInf * 0.92);
  color.lerp(cHakumai, hakumaiInf * 0.78);
  color.lerp(cCliff, smoothstep(organicCoastR - 4.8, organicCoastR - 0.5, distCenter));

  return { y: finalY, color };
}

export const WanoTerrainMesh: React.FC = () => {
  const isMobile = useScrollStore((s) => s.isMobile);
  const prefersReducedMotion = useScrollStore((s) => s.prefersReducedMotion);
  const textures = useMemo(() => getAnimeTextures(), []);
  const map2DTexture = useMemo(() => getWano2DMapTexture(), []);

  const sacredMountainRef = useRef<THREE.Mesh>(null);
  const onigashimaGroupRef = useRef<THREE.Group>(null);
  const craterLightRef = useRef<THREE.PointLight>(null);

  const morphUniforms = useMemo(
    () => ({
      uElevation: { value: 0 },
      uMap2D: { value: map2DTexture },
    }),
    [map2DTexture]
  );

  // Morphable terrain material: blends flat 2D Japanese ink map -> cel-shaded 3D terrain on GPU
  const morphTerrainMaterial = useMemo(() => {
    const mat = new THREE.MeshToonMaterial({
      map: textures.terrainBrush,
      gradientMap: textures.toonGradient,
      transparent: true,
      alphaTest: 0.02,
    });

    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uElevation = morphUniforms.uElevation;
      shader.uniforms.uMap2D = morphUniforms.uMap2D;

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
          attribute float aTargetY;
          attribute vec3 aTargetNormal;
          attribute vec3 aColor3D;
          uniform float uElevation;
          varying vec3 vColor3D;
          varying vec2 vWanoMapUv;`
        )
        .replace(
          '#include <beginnormal_vertex>',
          `#include <beginnormal_vertex>
          objectNormal = normalize(mix(vec3(0.0, 1.0, 0.0), aTargetNormal, uElevation));`
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          transformed.y = mix(0.02, aTargetY, uElevation);
          vColor3D = aColor3D;
          vWanoMapUv = uv;`
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform sampler2D uMap2D;
          uniform float uElevation;
          varying vec3 vColor3D;
          varying vec2 vWanoMapUv;`
        )
        .replace(
          '#include <map_fragment>',
          `#include <map_fragment>
          vec4 flatMapColor = texture2D(uMap2D, vWanoMapUv);
          vec3 elevatedTerrainColor = diffuseColor.rgb * vColor3D;
          float morphBlend = smoothstep(0.14, 0.86, uElevation);
          float edgeDistance = min(
            min(vWanoMapUv.x, 1.0 - vWanoMapUv.x),
            min(vWanoMapUv.y, 1.0 - vWanoMapUv.y)
          );
          float edgeFade = smoothstep(0.0, 0.035, edgeDistance);
          diffuseColor.rgb = mix(flatMapColor.rgb, elevatedTerrainColor, morphBlend);
          diffuseColor.a *= mix(flatMapColor.a, 1.0, morphBlend) * edgeFade;`
        );
    };
    mat.customProgramCacheKey = () => 'wano-map-morph-v1';
    return mat;
  }, [textures, morphUniforms]);

  // Continuous Wano plane aligned with WANO_MAP_BOUNDS
  const terrainGeo = useMemo(() => {
    const segsX = isMobile ? 64 : 112;
    const segsZ = isMobile ? 70 : 124;
    const geo = new THREE.PlaneGeometry(
      WANO_MAP_BOUNDS.width,
      WANO_MAP_BOUNDS.height,
      segsX,
      segsZ
    );
    geo.rotateX(-Math.PI / 2);

    // Build an elevated copy temporarily so Three.js computes exact smooth 3D normals
    const elevatedCopy = geo.clone();
    const pos = geo.attributes.position;
    const elevPos = elevatedCopy.attributes.position;

    const targetY = new Float32Array(pos.count);
    const colors3D = new Float32Array(pos.count * 3);

    for (let i = 0; i < pos.count; i++) {
      const localX = pos.getX(i);
      const localZ = pos.getZ(i);
      const worldX = localX + WANO_MAP_BOUNDS.centerX;
      const worldZ = localZ + WANO_MAP_BOUNDS.centerZ;
      const { y, color } = sampleWanoTerrain(worldX, worldZ);

      targetY[i] = y;
      elevPos.setY(i, y);
      colors3D[i * 3] = color.r;
      colors3D[i * 3 + 1] = color.g;
      colors3D[i * 3 + 2] = color.b;
    }

    elevatedCopy.computeVertexNormals();
    const targetNormals = new Float32Array(
      (elevatedCopy.attributes.normal as THREE.BufferAttribute).array
    );
    elevatedCopy.dispose();

    geo.setAttribute('aTargetY', new THREE.BufferAttribute(targetY, 1));
    geo.setAttribute('aTargetNormal', new THREE.BufferAttribute(targetNormals, 3));
    geo.setAttribute('aColor3D', new THREE.BufferAttribute(colors3D, 3));
    geo.computeVertexNormals();
    return geo;
  }, [isMobile]);

  // Smooth concave Sacred Mount Fuji-like peak behind Flower Capital
  const sacredMountainGeo = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    const steps = 18;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const r = 15.5 * Math.pow(1 - t * 0.88, 1.55);
      const y = t * 17.2;
      pts.push(new THREE.Vector2(r, y));
    }
    const geo = new THREE.LatheGeometry(pts, 40);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const cRock = new THREE.Color('#646B73');
    const cSnow = new THREE.Color('#F2F5F7');

    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const vz = pos.getZ(i);
      const snowLine = 10.6 + Math.sin(Math.atan2(vz, vx) * 6) * 0.9;
      const snowMix = smoothstep(snowLine - 0.9, snowLine + 0.9, vy);
      const col = cRock.clone().lerp(cSnow, snowMix);
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Sweeping Onigashima Skull Horns
  const { leftHornGeo, rightHornGeo } = useMemo(() => {
    const makeHorn = (side: -1 | 1) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 3.8, 3.6, -0.4),
        new THREE.Vector3(side * 6.4, 5.2, 0.2),
        new THREE.Vector3(side * 7.8, 7.6, 1.0),
        new THREE.Vector3(side * 6.8, 10.2, 1.4),
      ]);
      const geo = new THREE.TubeGeometry(curve, 24, 1.05, 14, false);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vy = pos.getY(i);
        const vz = pos.getZ(i);
        const progress = Math.max(0, Math.min(1, (vy - 3.4) / 7.0));
        const taper = 1 - progress * 0.78;
        const center = curve.getPointAt(progress);
        pos.setXYZ(
          i,
          center.x + (vx - center.x) * taper,
          center.y + (vy - center.y) * taper,
          center.z + (vz - center.z) * taper
        );
      }
      geo.computeVertexNormals();
      return geo;
    };
    return { leftHornGeo: makeHorn(-1), rightHornGeo: makeHorn(1) };
  }, []);

  useEffect(() => {
    return () => {
      terrainGeo.dispose();
      morphTerrainMaterial.dispose();
      sacredMountainGeo.dispose();
      leftHornGeo.dispose();
      rightHornGeo.dispose();
    };
  }, [terrainGeo, morphTerrainMaterial, sacredMountainGeo, leftHornGeo, rightHornGeo]);

  useFrame(({ clock }) => {
    const elev = scrollMutable.terrainElevation;
    morphUniforms.uElevation.value = elev;

    if (sacredMountainRef.current) {
      const mScale = Math.max(0.001, elev);
      sacredMountainRef.current.visible = elev > 0.015;
      sacredMountainRef.current.scale.set(1, mScale, 1);
      sacredMountainRef.current.position.y = 1.4 * elev;
    }

    if (onigashimaGroupRef.current) {
      const oniElev = scrollMutable.worldPropsEmergence;
      onigashimaGroupRef.current.visible = oniElev > 0.02;
      onigashimaGroupRef.current.scale.set(1, Math.max(0.001, oniElev), 1);
    }

    if (!prefersReducedMotion && craterLightRef.current) {
      craterLightRef.current.intensity =
        (6.2 + Math.sin(clock.getElapsedTime() * 2.1) * 1.2) *
        scrollMutable.worldPropsEmergence;
    }
  });

  return (
    <group>
      {/* Unified 2D-Map-to-3D-Terrain Morph Mesh */}
      <mesh
        position={[WANO_MAP_BOUNDS.centerX, 0, WANO_MAP_BOUNDS.centerZ]}
        geometry={terrainGeo}
        material={morphTerrainMaterial}
        receiveShadow
        castShadow
      />

      {/* Sacred Mount Fuji-like Peak rising out of Flower Capital ink glyph */}
      <mesh
        ref={sacredMountainRef}
        position={[0, 0, -35.5]}
        geometry={sacredMountainGeo}
        castShadow
        receiveShadow
      >
        <meshToonMaterial
          vertexColors
          map={textures.rockStrata}
          gradientMap={textures.toonGradient}
        />
      </mesh>

      {/* ONIGASHIMA: Horned Skull Island rising off Southern Coast */}
      <group ref={onigashimaGroupRef} position={[2, -0.2, 44]}>
        <mesh position={[0, 0.35, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[10.5, 13.5, 1.9, 32]} />
          <meshToonMaterial
            color="#2B2424"
            map={textures.rockStrata}
            gradientMap={textures.toonGradient}
          />
        </mesh>

        <mesh position={[0, 3.9, 0]} castShadow receiveShadow>
          <sphereGeometry args={[4.7, 32, 24]} />
          <meshToonMaterial
            color="#3E3534"
            map={textures.rockStrata}
            gradientMap={textures.toonGradient}
          />
        </mesh>

        <mesh position={[0, 1.7, 3.2]} castShadow>
          <boxGeometry args={[4.6, 2.4, 2.8]} />
          <meshToonMaterial
            color="#352D2C"
            map={textures.rockStrata}
            gradientMap={textures.toonGradient}
          />
        </mesh>

        <mesh position={[-1.55, 4.1, 3.9]}>
          <sphereGeometry args={[0.78, 16, 12]} />
          <meshStandardMaterial color="#180D0D" emissive="#D8232A" emissiveIntensity={1.1} />
        </mesh>
        <mesh position={[1.55, 4.1, 3.9]}>
          <sphereGeometry args={[0.78, 16, 12]} />
          <meshStandardMaterial color="#180D0D" emissive="#D8232A" emissiveIntensity={1.1} />
        </mesh>

        <mesh geometry={leftHornGeo} castShadow>
          <meshToonMaterial
            color="#DDD3C5"
            map={textures.rockStrata}
            gradientMap={textures.toonGradient}
          />
        </mesh>
        <mesh geometry={rightHornGeo} castShadow>
          <meshToonMaterial
            color="#DDD3C5"
            map={textures.rockStrata}
            gradientMap={textures.toonGradient}
          />
        </mesh>

        <mesh position={[0, 8.2, -0.5]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[2.3, 28]} />
          <meshStandardMaterial color="#E09C34" emissive="#D8232A" emissiveIntensity={2.0} />
        </mesh>
        <pointLight
          ref={craterLightRef}
          position={[0, 9.5, 0.2]}
          color="#E09C34"
          intensity={6.2}
          distance={34}
        />

        {[
          [-8.8, 1.8, 3.5, 2.3, 4.6],
          [8.9, 2.0, 2.8, 2.1, 5.0],
          [-6.8, 1.6, -6.5, 1.9, 3.8],
          [7.2, 1.7, -6.0, 2.0, 4.0],
        ].map(([x, y, z, r, h], idx) => (
          <mesh key={`oni-spire-${idx}`} position={[x, y, z]} castShadow>
            <coneGeometry args={[r, h, 14]} />
            <meshToonMaterial
              color="#261F1F"
              map={textures.rockStrata}
              gradientMap={textures.toonGradient}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};
