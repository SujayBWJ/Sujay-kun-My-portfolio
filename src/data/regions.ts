export type RegionId =
  | 'hero'
  | 'about'
  | 'projects'
  | 'experience'
  | 'skills'
  | 'achievements'
  | 'contact';

export interface RegionConfig {
  id: RegionId;
  index: string;
  regionName: string;
  kanji: string;
  sectionLabel: string;
  navLabel: string;
  /** Canonical world XZ coordinates of the region center */
  worldCenter: [number, number];
  /** Which side the ~35% content panel occupies on desktop so ~60% shows the 3D world */
  panelSide: 'left' | 'right';
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  fov: number;
  skyColor: string;
  fogColor: string;
  fogNear: number;
  fogFar: number;
  sunColor: string;
  sunIntensity: number;
  ambientIntensity: number;
  isDarkScene?: boolean;
}

/**
 * Shared geographical coordinate bounds for both the 2D illustrated map
 * and the 3D morphing Wano landmass:
 * - X: [-48, +48] (width 96)
 * - Z: [-46, +60] (height 106)
 */
export const WANO_MAP_BOUNDS = {
  minX: -48,
  maxX: 48,
  width: 96,
  minZ: -46,
  maxZ: 60,
  height: 106,
  centerX: 0,
  centerZ: 7,
} as const;

export const WANO_SEA_COLOR = '#86AEC1';

export const WANO_REGIONS: RegionConfig[] = [
  {
    id: 'hero',
    index: '01',
    regionName: 'WANO MAP',
    kanji: '和の国',
    sectionLabel: '01. KURI / HERO',
    navLabel: 'Map',
    worldCenter: [-21, 16],
    panelSide: 'left',
    // Stage 1: Complete 2D illustrated Wano map centered in the right ~62% open viewport,
    // leaving left ~35% for Hero panel and top-right for persistent minimap
    cameraPosition: [-16, 118, 12],
    cameraTarget: [-16, 0, 4],
    fov: 46,
    skyColor: '#86AEC1',
    fogColor: '#86AEC1',
    fogNear: 145,
    fogFar: 280,
    sunColor: '#FFF0D6',
    sunIntensity: 1.9,
    ambientIntensity: 0.92,
  },
  {
    id: 'about',
    index: '02',
    regionName: 'FLOWER CAPITAL',
    kanji: '花の都',
    sectionLabel: '02. FLOWER CAPITAL / ABOUT',
    navLabel: 'About',
    worldCenter: [0, -18],
    panelSide: 'left',
    // Stage 5: Aerial cinematic perspective framed to keep Flower Capital + Sacred Mountain on the right ~60%
    cameraPosition: [-14, 11.4, -4.5],
    cameraTarget: [-3.2, 4.8, -19.5],
    fov: 42,
    skyColor: '#EFE4DF',
    fogColor: '#EFE4DF',
    fogNear: 36,
    fogFar: 125,
    sunColor: '#FFE8D4',
    sunIntensity: 1.95,
    ambientIntensity: 0.85,
  },
  {
    id: 'projects',
    index: '03',
    regionName: 'EBISU TOWN',
    kanji: 'えびす町',
    sectionLabel: '03. EBISU TOWN / PROJECTS',
    navLabel: 'Projects',
    worldCenter: [2, -6],
    panelSide: 'left',
    cameraPosition: [10, 7.2, 4.5],
    cameraTarget: [-1.5, 2.4, -6.5],
    fov: 42,
    skyColor: '#ECE5DA',
    fogColor: '#ECE5DA',
    fogNear: 32,
    fogFar: 115,
    sunColor: '#FFF0D6',
    sunIntensity: 1.85,
    ambientIntensity: 0.82,
  },
  {
    id: 'experience',
    index: '04',
    regionName: 'KURI',
    kanji: '九里',
    sectionLabel: '04. KURI / EXPERIENCE',
    navLabel: 'Experience',
    worldCenter: [-22, 10],
    panelSide: 'right',
    cameraPosition: [-12, 11.2, 20],
    cameraTarget: [-24, 2.8, 10],
    fov: 44,
    skyColor: '#E8E4D8',
    fogColor: '#E8E4D8',
    fogNear: 34,
    fogFar: 118,
    sunColor: '#F8ECD5',
    sunIntensity: 1.8,
    ambientIntensity: 0.8,
  },
  {
    id: 'skills',
    index: '05',
    regionName: 'KIBI',
    kanji: '希美',
    sectionLabel: '05. KIBI / SKILLS',
    navLabel: 'Skills',
    worldCenter: [-24, -16],
    panelSide: 'right',
    cameraPosition: [-14, 10.2, -6],
    cameraTarget: [-26, 4.5, -16],
    fov: 43,
    skyColor: '#E5DDD3',
    fogColor: '#E5DDD3',
    fogNear: 30,
    fogFar: 108,
    sunColor: '#FFE6CD',
    sunIntensity: 1.75,
    ambientIntensity: 0.76,
  },
  {
    id: 'achievements',
    index: '06',
    regionName: 'RINGO',
    kanji: '鈴後',
    sectionLabel: '06. RINGO / ACHIEVEMENTS',
    navLabel: 'Achievements',
    worldCenter: [24, -18],
    panelSide: 'left',
    cameraPosition: [14, 9.6, -8],
    cameraTarget: [26, 3.6, -18],
    fov: 42,
    skyColor: '#DDE6EC',
    fogColor: '#DDE6EC',
    fogNear: 30,
    fogFar: 108,
    sunColor: '#F0F6FA',
    sunIntensity: 1.65,
    ambientIntensity: 0.88,
  },
  {
    id: 'contact',
    index: '07',
    regionName: 'ONIGASHIMA',
    kanji: '鬼ヶ島',
    sectionLabel: '07. ONIGASHIMA / CONTACT',
    navLabel: 'Contact',
    worldCenter: [2, 44],
    panelSide: 'left',
    cameraPosition: [-7, 9.5, 62],
    cameraTarget: [4, 3.8, 44],
    fov: 39,
    skyColor: '#1E1717',
    fogColor: '#221918',
    fogNear: 18,
    fogFar: 42,
    sunColor: '#FF7048',
    sunIntensity: 1.6,
    ambientIntensity: 0.48,
    isDarkScene: true,
  },
];
