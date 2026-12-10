import { create } from 'zustand';
import { WANO_REGIONS, type RegionId } from '../data/regions';

const initialViewportFlags =
  typeof window === 'undefined'
    ? { isMobile: false, prefersReducedMotion: false }
    : {
        isMobile: window.innerWidth < 768,
        prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      };

interface ScrollStoreState {
  activeRegionIndex: number;
  activeRegionId: RegionId;
  hoveredMapRegion: RegionId | null;
  aboutStageActive: boolean;
  isMobile: boolean;
  prefersReducedMotion: boolean;
  isTabVisible: boolean;
  isOpeningActive: boolean;
  navigateHandler: ((id: RegionId) => void) | null;
  setActiveRegionIndex: (index: number) => void;
  setHoveredMapRegion: (id: RegionId | null) => void;
  setAboutStageActive: (active: boolean) => void;
  setViewportFlags: (isMobile: boolean, prefersReducedMotion: boolean) => void;
  setTabVisible: (visible: boolean) => void;
  setOpeningActive: (active: boolean) => void;
  registerNavigateHandler: (fn: ((id: RegionId) => void) | null) => void;
  navigateToRegion: (id: RegionId) => void;
}

export const useScrollStore = create<ScrollStoreState>((set, get) => ({
  activeRegionIndex: 0,
  activeRegionId: 'hero',
  hoveredMapRegion: null,
  aboutStageActive: false,
  isMobile: initialViewportFlags.isMobile,
  prefersReducedMotion: initialViewportFlags.prefersReducedMotion,
  isTabVisible: true,
  isOpeningActive: true,
  navigateHandler: null,

  setActiveRegionIndex: (index) => {
    const clamped = Math.max(0, Math.min(WANO_REGIONS.length - 1, index));
    if (get().activeRegionIndex === clamped) return;
    set({
      activeRegionIndex: clamped,
      activeRegionId: WANO_REGIONS[clamped].id,
    });
  },

  setHoveredMapRegion: (id) => {
    if (get().hoveredMapRegion === id) return;
    set({ hoveredMapRegion: id });
  },

  setAboutStageActive: (active) => {
    if (get().aboutStageActive === active) return;
    set({ aboutStageActive: active });
  },

  setViewportFlags: (isMobile, prefersReducedMotion) => {
    const current = get();
    if (
      current.isMobile === isMobile &&
      current.prefersReducedMotion === prefersReducedMotion
    ) {
      return;
    }
    set({ isMobile, prefersReducedMotion });
  },

  setTabVisible: (visible) => {
    if (get().isTabVisible === visible) return;
    set({ isTabVisible: visible });
  },

  setOpeningActive: (active) => {
    if (get().isOpeningActive === active) return;
    set({ isOpeningActive: active });
  },

  registerNavigateHandler: (fn) => set({ navigateHandler: fn }),

  navigateToRegion: (id) => {
    const handler = get().navigateHandler;
    if (handler) {
      handler(id);
      return;
    }
    const el = document.getElementById(`region-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  },
}));
