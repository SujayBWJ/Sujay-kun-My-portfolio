import React, { useEffect, useRef } from 'react';
import { scrollMutable } from '../../store/scrollMutable';
import { useScrollStore } from '../../store/useScrollStore';
import { WANO_REGIONS } from '../../data/regions';

export const ScrollProgressBar: React.FC = () => {
  const fillRef = useRef<HTMLDivElement>(null);
  const activeRegionIndex = useScrollStore((s) => s.activeRegionIndex);
  const isDark = WANO_REGIONS[activeRegionIndex]?.isDarkScene ?? false;

  useEffect(() => {
    let rafId = 0;
    const syncBar = () => {
      if (fillRef.current) {
        const pct = Math.max(0, Math.min(1, scrollMutable.progress));
        fillRef.current.style.transform = `scaleY(${pct})`;
      }
      rafId = requestAnimationFrame(syncBar);
    };
    rafId = requestAnimationFrame(syncBar);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0,
        width: '4px',
        zIndex: 'var(--z-progress)',
        backgroundColor: isDark ? 'rgba(244, 239, 230, 0.16)' : 'rgba(20, 17, 16, 0.12)',
        pointerEvents: 'none',
      }}
    >
      <div
        ref={fillRef}
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: 'var(--color-vermilion)',
          transformOrigin: 'top center',
          transform: 'scaleY(0)',
          willChange: 'transform',
        }}
      />
    </div>
  );
};
