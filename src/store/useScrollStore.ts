import { create } from 'zustand';
import { WANO_REGIONS, type RegionId } from '../data/regions';

interface ScrollStoreState {
  activeRegionIndex: number;
  activeRegionId: RegionId;
  hoveredMapRegion: RegionId | null;
  aboutStageActive: boolean;
  activeProcessChamber: number;
  isMobile: boolean;
  prefersReducedMotion: boolean;
  isTabVisible: boolean;
  navigateHandler: ((id: RegionId) => void) | null;
  setActiveRegionIndex: (index: number) => void;
  setHoveredMapRegion: (id: RegionId | null) => void;
  setAboutStageActive: (active: boolean) => void;
  setActiveProcessChamber: (chamber: number) => void;
  setViewportFlags: (isMobile: boolean, prefersReducedMotion: boolean) => void;
  setTabVisible: (visible: boolean) => void;
  registerNavigateHandler: (fn: ((id: RegionId) => void) | null) => void;
  navigateToRegion: (id: RegionId) => void;
}

export const useScrollStore = create<ScrollStoreState>((set, get) => ({
  activeRegionIndex: 0,
  activeRegionId: 'hero',
  hoveredMapRegion: null,
  aboutStageActive: false,
  activeProcessChamber: 0,
  isMobile: false,
  prefersReducedMotion: false,
  isTabVisible: true,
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

  setActiveProcessChamber: (chamber) => {
    const clamped = Math.max(0, Math.min(3, chamber));
    if (get().activeProcessChamber === clamped) return;
    set({ activeProcessChamber: clamped });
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
