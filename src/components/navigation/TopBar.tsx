import React from 'react';
import { Maximize2 } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { WANO_REGIONS } from '../../data/regions';
import { useScrollStore } from '../../store/useScrollStore';

export const TopBar: React.FC = () => {
  const activeRegionIndex = useScrollStore((s) => s.activeRegionIndex);
  const navigateToRegion = useScrollStore((s) => s.navigateToRegion);
  const isMobile = useScrollStore((s) => s.isMobile);
  const isOpeningActive = useScrollStore((s) => s.isOpeningActive);
  const activeRegion = WANO_REGIONS[activeRegionIndex] ?? WANO_REGIONS[0];
  const isDark = Boolean(activeRegion.isDarkScene);

  const frameBorder = isDark ? 'rgba(244, 239, 230, 0.45)' : '#141110';
  const frameBg = isDark ? 'rgba(20, 16, 16, 0.92)' : '#FAF7F0';
  const frameText = isDark ? '#F4EFE6' : '#141110';
  const shadowColor = isDark ? '#D8232A' : '#141110';
  const openMap = () => {
    if (isOpeningActive) {
      navigateToRegion('hero');
      return;
    }
    window.dispatchEvent(new Event('portfolio:map-open'));
  };

  return (
    <header className="top-wordmark-bar">
      <button
        type="button"
        onClick={() => navigateToRegion('hero')}
        style={{
          background: frameBg,
          border: `2px solid ${frameBorder}`,
          borderRadius: 0,
          boxShadow: `3px 3px 0px ${shadowColor}`,
          padding: isMobile ? '0.36rem 0.65rem' : '0.42rem 0.9rem',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          cursor: 'pointer',
          color: frameText,
          whiteSpace: 'nowrap',
          flexShrink: 0,
          transition: 'transform 140ms ease, background-color 220ms ease, color 220ms ease',
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            backgroundColor: 'var(--color-vermilion)',
            flexShrink: 0,
          }}
        />
        <span
          className="mono-label"
          style={{
            color: 'inherit',
            fontSize: isMobile ? '0.72rem' : '0.82rem',
            letterSpacing: '0.16em',
          }}
        >
          {PROFILE.name.toUpperCase()}
        </span>
      </button>

      <button
        type="button"
        aria-label={isOpeningActive ? 'Enter the Wano map' : 'Open full-screen Wano map'}
        aria-haspopup={isOpeningActive ? undefined : 'dialog'}
        onClick={openMap}
        style={{
          background: frameBg,
          border: `2px solid ${frameBorder}`,
          borderRadius: 0,
          boxShadow: `3px 3px 0px ${shadowColor}`,
          padding: isMobile ? '0.36rem 0.65rem' : '0.42rem 0.85rem',
          display: 'inline-flex',
          alignItems: 'center',
          gap: isMobile ? '0.45rem' : '0.6rem',
          color: frameText,
          whiteSpace: 'nowrap',
          maxWidth: isMobile ? 'calc(100vw - 7.5rem)' : 'none',
          overflow: 'hidden',
          cursor: 'pointer',
          transition: 'background-color 220ms ease, color 220ms ease',
        }}
      >
        <span
          className="display-title"
          style={{
            color: 'var(--color-vermilion)',
            fontSize: isMobile ? '0.75rem' : '0.85rem',
          }}
        >
          {activeRegion.index}
        </span>
        <span
          className="mono-label"
          style={{
            color: 'inherit',
            fontSize: isMobile ? '0.72rem' : '0.8rem',
            letterSpacing: '0.16em',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {activeRegion.regionName}
        </span>
        {!isMobile ? (
          <span
            className="brush-accent"
            style={{
              fontSize: '0.78rem',
              opacity: 0.72,
            }}
          >
            {activeRegion.kanji}
          </span>
        ) : (
          <Maximize2 size={13} aria-hidden="true" />
        )}
      </button>
    </header>
  );
};
