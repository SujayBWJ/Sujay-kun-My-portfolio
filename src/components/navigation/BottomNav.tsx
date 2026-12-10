import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  Landmark,
  Store,
  Route,
  Snowflake,
  Skull,
} from 'lucide-react';
import { WANO_REGIONS, type RegionId } from '../../data/regions';
import { useScrollStore } from '../../store/useScrollStore';

const REGION_ICONS: Record<RegionId, React.ComponentType<{ size?: number; strokeWidth?: number }>> = {
  hero: Compass,
  about: Landmark,
  projects: Store,
  experience: Route,
  achievements: Snowflake,
  contact: Skull,
};

export const BottomNav: React.FC = () => {
  const activeRegionIndex = useScrollStore((s) => s.activeRegionIndex);
  const navigateToRegion = useScrollStore((s) => s.navigateToRegion);
  const isMobile = useScrollStore((s) => s.isMobile);
  const isOpeningActive = useScrollStore((s) => s.isOpeningActive);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (!isMobile) return;
    const activeBtn = buttonRefs.current[activeRegionIndex];
    activeBtn?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [activeRegionIndex, isMobile]);

  return (
    <nav
      aria-label="Wano Country Regions"
      aria-hidden={isOpeningActive}
      inert={isOpeningActive}
      style={{
        position: 'fixed',
        bottom: isMobile ? 'calc(0.65rem + env(safe-area-inset-bottom))' : '1rem',
        left: '50%',
        zIndex: 'var(--z-nav)',
        maxWidth: isMobile ? 'calc(100vw - 1.2rem)' : 'min(95vw, 1020px)',
        width: isMobile ? 'calc(100vw - 1.2rem)' : 'auto',
        opacity: isOpeningActive ? 0 : 1,
        visibility: isOpeningActive ? 'hidden' : 'visible',
        transform: isOpeningActive ? 'translate(-50%, 10px)' : 'translate(-50%, 0)',
        pointerEvents: isOpeningActive ? 'none' : 'auto',
        transition: `opacity 280ms ease, transform 280ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s linear ${isOpeningActive ? '280ms' : '0ms'}`,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: isMobile ? '0.15rem' : '0.2rem',
          padding: isMobile ? '0.24rem' : '0.28rem',
          backgroundColor: '#FAF7F0',
          border: '2px solid #141110',
          borderRadius: 0,
          boxShadow: '4px 4px 0px #141110',
          overflowX: isMobile ? 'auto' : 'visible',
          scrollbarWidth: 'none',
        }}
      >
        {WANO_REGIONS.map((region, index) => {
          const Icon = REGION_ICONS[region.id];
          const isActive = index === activeRegionIndex;

          return (
            <button
              key={region.id}
              ref={(el) => {
                buttonRefs.current[index] = el;
              }}
              type="button"
              onClick={() => navigateToRegion(region.id)}
              aria-current={isActive ? 'step' : undefined}
              title={region.sectionLabel}
              style={{
                position: 'relative',
                border: 'none',
                borderRadius: 0,
                background: 'transparent',
                cursor: 'pointer',
                padding: isMobile ? '0.42rem 0.62rem' : '0.45rem 0.72rem',
                minHeight: isMobile ? 44 : undefined,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.38rem',
                whiteSpace: 'nowrap',
                flexShrink: 0,
                color: isActive ? '#FFFFFF' : '#141110',
                transition: 'color 150ms ease',
              }}
            >
              {isActive ? (
                <motion.span
                  layoutId="wano-nav-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 0,
                    backgroundColor: 'var(--color-vermilion)',
                    clipPath: 'polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%)',
                    zIndex: 0,
                  }}
                />
              ) : null}

              <span
                style={{
                  position: 'relative',
                  zIndex: 1,
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                <Icon size={13} strokeWidth={2.2} />
              </span>

              <span
                style={{
                  position: 'relative',
                  zIndex: 1,
                  fontFamily: 'var(--font-condensed)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                }}
              >
                {region.navLabel}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
