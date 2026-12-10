import React, { useMemo, useRef } from 'react';
import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WANO_REGIONS, type RegionId } from '../../data/regions';
import { scrollMutable } from '../../store/scrollMutable';
import { useScrollStore } from '../../store/useScrollStore';

interface WanoMapPinsProps {
  portalElement: HTMLElement;
}

const MAP_REGION_ITEMS: Array<{
  id: RegionId;
  label: string;
  kanji: string;
  roleTag: string;
  pos: [number, number, number];
}> = [
  {
    id: 'about',
    label: 'FLOWER CAPITAL',
    kanji: '花の都',
    roleTag: 'ABOUT',
    pos: [0, 0.25, -18],
  },
  {
    id: 'projects',
    label: 'EBISU TOWN',
    kanji: 'えびす町',
    roleTag: 'PROJECTS',
    pos: [3.5, 0.25, -5.5],
  },
  {
    id: 'skills',
    label: 'KIBI',
    kanji: '希美',
    roleTag: 'SKILLS',
    pos: [-24, 0.25, -16],
  },
  {
    id: 'achievements',
    label: 'RINGO',
    kanji: '鈴後',
    roleTag: 'ACHIEVEMENTS',
    pos: [24, 0.25, -18],
  },
  {
    id: 'experience',
    label: 'KURI',
    kanji: '九里',
    roleTag: 'EXPERIENCE',
    pos: [-22, 0.25, 11],
  },
  {
    id: 'contact',
    label: 'ONIGASHIMA',
    kanji: '鬼ヶ島',
    roleTag: 'CONTACT',
    pos: [2, 0.25, 44],
  },
];

/**
 * Interactive Japanese map labels pinned directly onto the 2D Wano map
 * during Stage 1 (Flat Map Overview), fading smoothly out as the camera dives into 3D.
 */
export const WanoMapPins: React.FC<WanoMapPinsProps> = ({ portalElement }) => {
  const activeRegionId = useScrollStore((s) => s.activeRegionId);
  const hoveredMapRegion = useScrollStore((s) => s.hoveredMapRegion);
  const setHoveredMapRegion = useScrollStore((s) => s.setHoveredMapRegion);
  const navigateToRegion = useScrollStore((s) => s.navigateToRegion);
  const isMobile = useScrollStore((s) => s.isMobile);
  const portalRef = useMemo<React.RefObject<HTMLElement>>(
    () => ({ current: portalElement }),
    [portalElement]
  );

  const wrapperRefs = useRef<Array<HTMLDivElement | null>>([]);
  const beaconRefs = useRef<Array<THREE.Mesh | null>>([]);

  useFrame(({ clock }) => {
    const op = scrollMutable.mapLabelsOpacity;
    const isInteractive = op > 0.2;

    wrapperRefs.current.forEach((el) => {
      if (!el) return;
      el.style.opacity = String(op);
      el.style.pointerEvents = isInteractive ? 'auto' : 'none';
      el.style.visibility = op <= 0.02 ? 'hidden' : 'visible';
    });

    const pulse = 1 + Math.sin(clock.getElapsedTime() * 3.0) * 0.14;
    beaconRefs.current.forEach((mesh) => {
      if (!mesh) return;
      mesh.visible = op > 0.05;
      mesh.scale.setScalar(pulse);
    });
  });

  return (
    <group visible={!isMobile}>
      {MAP_REGION_ITEMS.map((item, idx) => {
        const isHovered = hoveredMapRegion === item.id;
        const isSelected = activeRegionId === item.id;
        const isFlower = item.id === 'about';
        const regionIdx = WANO_REGIONS.findIndex((r) => r.id === item.id);

        return (
          <group key={item.id} position={item.pos}>
            {/* Subtle glowing vermilion cartographic marker on the map */}
            <mesh
              ref={(el) => {
                beaconRefs.current[idx] = el;
              }}
              rotation={[-Math.PI / 2, 0, 0]}
            >
              <ringGeometry args={[isFlower ? 1.2 : 0.75, isFlower ? 1.75 : 1.15, 24]} />
              <meshBasicMaterial
                color={isHovered || isSelected || isFlower ? '#D8232A' : '#141110'}
                transparent
                opacity={0.78}
              />
            </mesh>

            <Html center portal={portalRef} pointerEvents="auto" zIndexRange={[15, 5]}>
              <div
                ref={(el) => {
                  wrapperRefs.current[idx] = el;
                }}
                style={{
                  display: isMobile ? 'none' : undefined,
                  transition: 'transform 140ms ease',
                }}
              >
                <button
                  type="button"
                  onMouseEnter={() => setHoveredMapRegion(item.id)}
                  onMouseLeave={() => setHoveredMapRegion(null)}
                  onClick={() => navigateToRegion(item.id)}
                  style={{
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    padding: isFlower ? '0.36rem 0.6rem' : '0.26rem 0.46rem',
                    backgroundColor:
                      isHovered || isSelected
                        ? '#D8232A'
                        : isFlower
                        ? '#FAF7F0'
                        : 'rgba(250, 247, 240, 0.94)',
                    color: isHovered || isSelected ? '#FFFFFF' : '#141110',
                    border: `2px solid ${isFlower ? '#D8232A' : '#141110'}`,
                    boxShadow:
                      isHovered || isSelected
                        ? '3px 3px 0px #141110'
                        : '2px 2px 0px #141110',
                    whiteSpace: 'nowrap',
                    transform: isHovered ? 'translate(-2px, -2px)' : 'none',
                    transition:
                      'background-color 140ms ease, color 140ms ease, transform 140ms ease',
                  }}
                >
                  <span
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontFamily: 'var(--font-condensed)',
                      fontSize: isFlower ? '0.78rem' : '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.13em',
                      textTransform: 'uppercase',
                    }}
                  >
                    <span
                      style={{
                        color: isHovered || isSelected ? '#FAF7F0' : '#D8232A',
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.64rem',
                      }}
                    >
                      {String(regionIdx + 1).padStart(2, '0')}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.52rem',
                      letterSpacing: '0.08em',
                      opacity: 0.78,
                    }}
                  >
                    {item.roleTag} · {item.kanji}
                  </span>
                </button>
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
};
