import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { WANO_REGIONS, type RegionId } from '../data/regions';
import { scrollMutable } from '../store/scrollMutable';
import { useScrollStore } from '../store/useScrollStore';

gsap.registerPlugin(ScrollTrigger);

interface SectionSpan {
  id: RegionId;
  top: number;
  height: number;
  dwellEnd: number;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function useLenisScrollTrigger() {
  const prefersReducedMotion = useScrollStore((s) => s.prefersReducedMotion);
  const isMobile = useScrollStore((s) => s.isMobile);
  const setActiveRegionIndex = useScrollStore((s) => s.setActiveRegionIndex);
  const setAboutStageActive = useScrollStore((s) => s.setAboutStageActive);
  const setOpeningActive = useScrollStore((s) => s.setOpeningActive);
  const registerNavigateHandler = useScrollStore((s) => s.registerNavigateHandler);

  useEffect(() => {
    let spans: SectionSpan[] = [];

    const measureSpans = () => {
      spans = WANO_REGIONS.map((region) => {
        const el = document.getElementById(`region-${region.id}`);
        if (!el) {
          return { id: region.id, top: 0, height: window.innerHeight, dwellEnd: 0 };
        }
        const top = el.offsetTop;
        const height = el.offsetHeight;
        const scrollableInside = Math.max(0, height - window.innerHeight);
        const dwellEnd = top + scrollableInside * 0.85;
        return { id: region.id, top, height, dwellEnd };
      });
    };

    const syncScrollMetrics = (scrollY: number) => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollMutable.progress = clamp01(scrollY / maxScroll);

      if (spans.length === 0) return;

      const heroSpan = spans[0];
      const aboutSpan = spans[1];
      const aboutSettleY = aboutSpan
        ? aboutSpan.top + Math.max(0, aboutSpan.height - window.innerHeight) * 0.78
        : window.innerHeight;
      const mapFlyStart = heroSpan.top + heroSpan.height * 0.42;
      const mapFlyProgress = aboutSpan
        ? clamp01((scrollY - mapFlyStart) / Math.max(1, aboutSettleY - mapFlyStart))
        : 0;
      setOpeningActive(mapFlyProgress < 0.45);
      const easedRange = (value: number, start: number, end: number) => {
        const progress = clamp01((value - start) / (end - start));
        return progress * progress * (3 - 2 * progress);
      };

      // ================================================================
      // 2D-to-3D Map Transformation Driver (Hero -> Flower Capital)
      // ================================================================
      if (aboutSpan) {
        scrollMutable.terrainElevation = easedRange(mapFlyProgress, 0, 0.66);
        scrollMutable.flowerEmergence = easedRange(mapFlyProgress, 0.24, 0.76);
        scrollMutable.worldPropsEmergence = easedRange(mapFlyProgress, 0.36, 0.88);
        scrollMutable.mapLabelsOpacity = 1 - easedRange(mapFlyProgress, 0.4, 0.76);

        // Show About panel in Stage 5 (once camera & architecture have arrived)
        setAboutStageActive(mapFlyProgress >= 0.66 || isMobile);
      }

      // Compute continuous segmentFloat across all 9 regions
      let activeIdx = 0;
      let segFloat = 0;

      if (scrollY < aboutSettleY && aboutSpan) {
        segFloat = mapFlyProgress;
        activeIdx = mapFlyProgress > 0.45 ? 1 : 0;
      } else {
        for (let i = 1; i < spans.length; i++) {
          const curr = spans[i];
          const next = spans[i + 1];

          if (!next) {
            if (scrollY >= curr.top) {
              activeIdx = i;
              segFloat = i;
            }
            break;
          }

          if (scrollY >= curr.top && scrollY < next.top) {
            const transitionStart = Math.max(curr.top, curr.dwellEnd);
            const spanLen = Math.max(1, next.top - transitionStart);

            if (scrollY <= transitionStart) {
              segFloat = i;
              activeIdx = i;
            } else {
              const frac = clamp01((scrollY - transitionStart) / spanLen);
              segFloat = i + frac;
              activeIdx = frac > 0.5 ? i + 1 : i;
            }
            break;
          }
        }

        if (scrollY >= spans[spans.length - 1].top - window.innerHeight * 0.35) {
          activeIdx = spans.length - 1;
          if (scrollY >= spans[spans.length - 1].top) {
            segFloat = spans.length - 1;
          }
        }
      }

      scrollMutable.segmentFloat = segFloat;
      setActiveRegionIndex(activeIdx);
    };

    measureSpans();
    ScrollTrigger.refresh();
    syncScrollMetrics(window.scrollY);

    let lenis: Lenis | null = null;
    let tickFn: ((time: number) => void) | null = null;

    if (!prefersReducedMotion) {
      lenis = new Lenis({
        duration: isMobile ? 1.1 : 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.88,
        touchMultiplier: 1.15,
      });

      if (document.body.dataset.scrollLocked === 'true') {
        lenis.stop();
      }

      lenis.on('scroll', (e: { scroll: number }) => {
        ScrollTrigger.update();
        syncScrollMetrics(e.scroll);
      });

      tickFn = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickFn);
      gsap.ticker.lagSmoothing(0);
    }

    const onNativeScroll = () => {
      if (!lenis) {
        ScrollTrigger.update();
        syncScrollMetrics(window.scrollY);
      }
    };

    let pendingRegion: RegionId | null = null;
    const scrollToRegion = (id: RegionId) => {
      const targetEl = document.getElementById(`region-${id}`);
      if (!targetEl) return;

      let targetScrollTop = targetEl.offsetTop;
      if (id === 'about' && !isMobile) {
        const extra = Math.max(0, targetEl.offsetHeight - window.innerHeight);
        targetScrollTop += extra * 0.85;
      }

      if (lenis) {
        lenis.scrollTo(targetScrollTop, { duration: 1.6 });
      } else {
        window.scrollTo({
          top: targetScrollTop,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
    };

    const onModalOpen = () => lenis?.stop();
    const onModalClose = () => {
      lenis?.start();
      if (pendingRegion) {
        const region = pendingRegion;
        pendingRegion = null;
        scrollToRegion(region);
      }
    };
    const onResize = () => {
      measureSpans();
      ScrollTrigger.refresh();
      syncScrollMetrics(window.scrollY);
    };

    window.addEventListener('scroll', onNativeScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('portfolio:modal-open', onModalOpen);
    window.addEventListener('portfolio:modal-close', onModalClose);

    let active = true;
    if (document.fonts) {
      void document.fonts.ready.then(() => {
        if (!active) return;
        measureSpans();
        ScrollTrigger.refresh();
        syncScrollMetrics(lenis?.scroll ?? window.scrollY);
      });
    }

    registerNavigateHandler((id: RegionId) => {
      if (document.body.dataset.scrollLocked === 'true') {
        pendingRegion = id;
        return;
      }
      scrollToRegion(id);
    });

    const settleTimer = window.setTimeout(() => {
      measureSpans();
      ScrollTrigger.refresh();
      syncScrollMetrics(window.scrollY);
    }, 350);

    return () => {
      active = false;
      window.clearTimeout(settleTimer);
      window.removeEventListener('scroll', onNativeScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('portfolio:modal-open', onModalOpen);
      window.removeEventListener('portfolio:modal-close', onModalClose);
      registerNavigateHandler(null);
      if (tickFn) {
        gsap.ticker.remove(tickFn);
      }
      lenis?.destroy();
    };
  }, [prefersReducedMotion, isMobile, setActiveRegionIndex, setAboutStageActive, setOpeningActive, registerNavigateHandler]);
}
