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

      // ================================================================
      // 2D-to-3D Map Transformation Driver (Hero -> Flower Capital)
      // ================================================================
      if (aboutSpan) {
        const morphStart = heroSpan.top + Math.max(80, heroSpan.height * 0.18);
        const aboutExploreTop =
          aboutSpan.top + Math.max(0, aboutSpan.height - window.innerHeight) * 0.72;
        const morphSpan = Math.max(1, aboutExploreTop - morphStart);
        const morphT = clamp01((scrollY - morphStart) / morphSpan);

        // Stage 1 -> 2: Terrain rises first (0.05..0.55)
        scrollMutable.terrainElevation = clamp01((morphT - 0.04) / 0.48);
        // Stage 3: Flower Capital pagodas & sakura emerge (0.28..0.85)
        scrollMutable.flowerEmergence = clamp01((morphT - 0.28) / 0.56);
        // Remaining regions emerge smoothly once entering 3D exploration
        scrollMutable.worldPropsEmergence = clamp01((morphT - 0.35) / 0.55);
        // Overview 2D map pins fade out smoothly as camera leaves top-down overview
        scrollMutable.mapLabelsOpacity = 1 - clamp01(morphT / 0.25);

        // Show About panel in Stage 5 (once camera & architecture have arrived)
        setAboutStageActive(morphT >= 0.62 || isMobile);
      }

      // Compute continuous segmentFloat across all 9 regions
      let activeIdx = 0;
      let segFloat = 0;

      // Special continuous camera curve between Hero (0) and Flower Capital (1)
      // so the camera begins descending during the Hero -> About runway and settles at About Stage 5
      const aboutSettleY = aboutSpan
        ? aboutSpan.top + Math.max(0, aboutSpan.height - window.innerHeight) * 0.78
        : window.innerHeight;

      if (scrollY < aboutSettleY && aboutSpan) {
        const transitionStart = heroSpan.top + Math.max(60, heroSpan.height * 0.14);
        if (scrollY <= transitionStart) {
          segFloat = 0;
          activeIdx = 0;
        } else {
          const frac = clamp01((scrollY - transitionStart) / Math.max(1, aboutSettleY - transitionStart));
          segFloat = frac;
          activeIdx = frac > 0.45 ? 1 : 0;
        }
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
        duration: isMobile ? 0.95 : 1.18,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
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

    const onModalOpen = () => lenis?.stop();
    const onModalClose = () => lenis?.start();
    const onResize = () => {
      measureSpans();
      ScrollTrigger.refresh();
      syncScrollMetrics(window.scrollY);
    };

    window.addEventListener('scroll', onNativeScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('portfolio:modal-open', onModalOpen);
    window.addEventListener('portfolio:modal-close', onModalClose);

    registerNavigateHandler((id: RegionId) => {
      const targetEl = document.getElementById(`region-${id}`);
      if (!targetEl) return;

      // For About (Flower Capital), scroll directly to Stage 5 exploration landing
      let targetScrollTop = targetEl.offsetTop;
      if (id === 'about' && !isMobile) {
        const extra = Math.max(0, targetEl.offsetHeight - window.innerHeight);
        targetScrollTop = targetEl.offsetTop + extra * 0.85;
      }

      if (lenis) {
        lenis.scrollTo(targetScrollTop, { duration: 1.35 });
      } else {
        window.scrollTo({
          top: targetScrollTop,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
    });

    const settleTimer = window.setTimeout(() => {
      measureSpans();
      ScrollTrigger.refresh();
      syncScrollMetrics(window.scrollY);
    }, 350);

    return () => {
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
  }, [prefersReducedMotion, isMobile, setActiveRegionIndex, setAboutStageActive, registerNavigateHandler]);
}
