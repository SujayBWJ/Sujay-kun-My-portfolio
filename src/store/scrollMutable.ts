/**
 * High-frequency mutable scroll state read directly inside R3F useFrame loops
 * so 60fps camera, terrain morphing, and architectural emergence never trigger React re-renders.
 */
export const scrollMutable = {
  /** Normalized overall scroll progress (0..1) across all 9 Wano regions */
  progress: 0,
  /** Current continuous segment float (0..8) */
  segmentFloat: 0,
  /** 0 = flat 2D illustrated map, 1 = full 3D elevated terrain */
  terrainElevation: 0,
  /** 0..1 staggered architectural emergence for Flower Capital pagodas & sakura */
  flowerEmergence: 0,
  /** 0..1 emergence for remaining regional landmarks & boats */
  worldPropsEmergence: 0,
  /** 1 = 2D map region pins visible, 0 = faded out in 3D exploration */
  mapLabelsOpacity: 1,
  /** Normalized progress within Ebisu Town pinned horizontal showcase (0..1) */
  projectsProgress: 0,
  /** Normalized progress within Kuri Experience path animation (0..1) */
  experienceProgress: 0,
  /** Normalized progress within Udon 4-chamber progression (0..1) */
  processProgress: 0,
  /** Mouse parallax normalized offsets (-1..1) */
  pointerX: 0,
  pointerY: 0,
};
