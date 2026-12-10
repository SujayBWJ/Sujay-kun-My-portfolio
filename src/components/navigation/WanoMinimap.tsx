import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronUp, Maximize2, Minimize2 } from 'lucide-react';
import { WANO_REGIONS, type RegionId } from '../../data/regions';
import { useScrollStore } from '../../store/useScrollStore';

const MINIMAP_NODES: Array<{
  id: RegionId;
  shortLabel: string;
  x: number;
  y: number;
}> = [
  { id: 'skills', shortLabel: 'Kibi', x: 30, y: 34 },
  { id: 'about', shortLabel: 'Flower Capital', x: 60, y: 32 },
  { id: 'achievements', shortLabel: 'Ringo', x: 92, y: 32 },
  { id: 'projects', shortLabel: 'Ebisu', x: 64, y: 50 },
  { id: 'experience', shortLabel: 'Kuri', x: 32, y: 68 },
  { id: 'contact', shortLabel: 'Onigashima', x: 62, y: 108 },
];

interface MapArtworkProps {
  activeRegionId: RegionId;
  dark: boolean;
  interactive: boolean;
  hoveredMapRegion: RegionId | null;
  onNavigate: (id: RegionId) => void;
  onHover: (id: RegionId | null) => void;
  onExpand?: () => void;
  compact?: boolean;
  style?: React.CSSProperties;
}

const MapArtwork: React.FC<MapArtworkProps> = ({
  activeRegionId,
  dark,
  interactive,
  hoveredMapRegion,
  onNavigate,
  onHover,
  onExpand,
  compact = false,
  style,
}) => (
  <svg
    viewBox="0 0 120 124"
    style={{
      width: '100%',
      height: 'auto',
      display: 'block',
      cursor: compact ? 'pointer' : 'default',
      ...style,
    }}
    onClick={compact ? onExpand : undefined}
    role={compact ? 'button' : undefined}
    aria-label={compact ? 'Expand Wano map navigation' : undefined}
    tabIndex={compact ? 0 : undefined}
    onKeyDown={
      compact
        ? (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              onExpand?.();
            }
          }
        : undefined
    }
  >
    <path
      d="M 24 22 Q 60 12 96 22 Q 112 46 106 76 Q 82 90 58 84 Q 32 90 16 74 Q 10 46 24 22 Z"
      fill={dark ? 'rgba(244, 239, 230, 0.08)' : '#EAE0CE'}
      stroke={dark ? 'rgba(244, 239, 230, 0.48)' : '#141110'}
      strokeWidth="1.6"
    />
    <circle
      cx="62"
      cy="108"
      r="9"
      fill={dark ? 'rgba(216, 35, 42, 0.3)' : '#3D3433'}
      stroke={dark ? '#D8232A' : '#141110'}
      strokeWidth="1.4"
    />
    <polyline
      points="30,34 60,32 92,32 64,50 32,68 62,108"
      fill="none"
      stroke={dark ? 'rgba(244, 239, 230, 0.2)' : 'rgba(20, 17, 16, 0.22)'}
      strokeWidth="1"
      strokeDasharray="2 2"
    />

    {MINIMAP_NODES.map((node) => {
      const isActive = activeRegionId === node.id;
      const isHovered = hoveredMapRegion === node.id;
      return (
        <g
          key={node.id}
          onClick={interactive ? () => onNavigate(node.id) : undefined}
          onMouseEnter={interactive ? () => onHover(node.id) : undefined}
          onMouseLeave={interactive ? () => onHover(null) : undefined}
          onFocus={interactive ? () => onHover(node.id) : undefined}
          onBlur={interactive ? () => onHover(null) : undefined}
          onKeyDown={
            interactive
              ? (event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onNavigate(node.id);
                  }
                }
              : undefined
          }
          role={interactive ? 'button' : undefined}
          aria-label={interactive ? `Navigate to ${node.shortLabel}` : undefined}
          aria-pressed={interactive ? isActive : undefined}
          tabIndex={interactive ? 0 : -1}
          style={{ cursor: interactive ? 'pointer' : 'default', outline: 'none' }}
        >
          <title>{node.shortLabel}</title>
          {isActive ? (
            <rect
              x={node.x - 5.5}
              y={node.y - 5.5}
              width="11"
              height="11"
              fill="none"
              stroke="#D8232A"
              strokeWidth="1.4"
            />
          ) : null}
          {isHovered && !isActive ? (
            <circle
              cx={node.x}
              cy={node.y}
              r="6"
              fill="none"
              stroke="#D8232A"
              strokeWidth="1.5"
            />
          ) : null}
          <circle
            cx={node.x}
            cy={node.y}
            r={isActive ? 3.5 : 2.6}
            fill={isActive ? '#D8232A' : dark ? '#F4EFE6' : '#141110'}
          />
          {interactive && isHovered ? (
            <text
              x={node.x + 7}
              y={node.y - 7}
              fontSize="5.2"
              fontFamily="var(--font-mono)"
              fill={dark ? '#F4EFE6' : '#141110'}
            >
              {node.shortLabel.toUpperCase()}
            </text>
          ) : null}
        </g>
      );
    })}
  </svg>
);

interface FullscreenMapProps extends Omit<MapArtworkProps, 'interactive' | 'compact' | 'onExpand' | 'style'> {
  activeRegionName: string;
  activeKanji: string;
  onClose: () => void;
}

const FullscreenMap: React.FC<FullscreenMapProps> = ({
  activeRegionId,
  activeRegionName,
  activeKanji,
  dark,
  hoveredMapRegion,
  onNavigate,
  onHover,
  onClose,
}) => {
  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const selectRegion = useCallback(
    (id: RegionId) => {
      onNavigate(id);
      onClose();
    },
    [onClose, onNavigate]
  );

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const previousScrollLocked = body.dataset.scrollLocked;
    const appRoot = document.getElementById('root');
    const previousAppRootInert = appRoot?.inert;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    root.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    body.dataset.scrollLocked = 'true';
    if (appRoot) appRoot.inert = true;
    window.dispatchEvent(new Event('portfolio:modal-open'));
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
      if (previousScrollLocked === undefined) delete body.dataset.scrollLocked;
      else body.dataset.scrollLocked = previousScrollLocked;
      if (appRoot && previousAppRootInert !== undefined) appRoot.inert = previousAppRootInert;
      window.dispatchEvent(new Event('portfolio:modal-close'));
      previousFocus?.focus();
    };
  }, [onClose]);

  return createPortal(
    <div
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        display: 'grid',
        placeItems: 'center',
        padding: 'clamp(0.65rem, 2.5vw, 2rem)',
        background: 'rgba(12, 10, 10, 0.88)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="wano-map-title"
        style={{
          width: '100%',
          height: '100%',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: 'clamp(1rem, 3vw, 2.25rem)',
          color: dark ? '#F4EFE6' : '#141110',
          background: dark ? '#201A19' : '#FAF7F0',
          border: `2px solid ${dark ? '#D8232A' : '#141110'}`,
          boxShadow: '8px 8px 0 #D8232A',
        }}
      >
        <header
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            paddingBottom: '0.8rem',
            borderBottom: `1px solid ${dark ? 'rgba(244,239,230,.25)' : 'rgba(20,17,16,.22)'}`,
          }}
        >
          <div>
            <h2 id="wano-map-title" className="display-title" style={{ margin: 0, fontSize: 'clamp(1.3rem, 3vw, 2rem)' }}>
              WANO MAP
            </h2>
            <p className="tech-meta" style={{ margin: '0.35rem 0 0', color: '#D8232A' }}>
              {activeRegionName} · {activeKanji}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close full-screen Wano map"
            onClick={onClose}
            style={{
              width: 44,
              height: 44,
              flexShrink: 0,
              display: 'grid',
              placeItems: 'center',
              border: `1.5px solid ${dark ? '#F4EFE6' : '#141110'}`,
              background: 'transparent',
              color: 'inherit',
              cursor: 'pointer',
            }}
          >
            <Minimize2 size={19} />
          </button>
        </header>

        <MapArtwork
          activeRegionId={activeRegionId}
          dark={dark}
          interactive
          hoveredMapRegion={hoveredMapRegion}
          onNavigate={selectRegion}
          onHover={onHover}
          style={{ width: 'min(74vw, 74vh, 680px)', maxHeight: '72vh', margin: 'auto' }}
        />

        <nav
          aria-label="Wano regions"
          style={{
            width: '100%',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.45rem',
            paddingTop: '0.75rem',
            borderTop: `1px solid ${dark ? 'rgba(244,239,230,.25)' : 'rgba(20,17,16,.22)'}`,
          }}
        >
          {MINIMAP_NODES.map((node) => (
            <button
              key={node.id}
              type="button"
              aria-current={activeRegionId === node.id ? 'location' : undefined}
              onClick={() => selectRegion(node.id)}
              onMouseEnter={() => onHover(node.id)}
              onMouseLeave={() => onHover(null)}
              style={{
                minHeight: 40,
                padding: '0.45rem 0.65rem',
                border: `1px solid ${activeRegionId === node.id ? '#D8232A' : dark ? 'rgba(244,239,230,.35)' : 'rgba(20,17,16,.3)'}`,
                background: activeRegionId === node.id || hoveredMapRegion === node.id ? '#D8232A' : 'transparent',
                color: activeRegionId === node.id || hoveredMapRegion === node.id ? '#fff' : 'inherit',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                cursor: 'pointer',
              }}
            >
              {node.shortLabel.toUpperCase()}
            </button>
          ))}
        </nav>
      </section>
    </div>,
    document.body
  );
};

export const WanoMinimap: React.FC = () => {
  const activeRegionIndex = useScrollStore((s) => s.activeRegionIndex);
  const activeRegionId = useScrollStore((s) => s.activeRegionId);
  const navigateToRegion = useScrollStore((s) => s.navigateToRegion);
  const isMobile = useScrollStore((s) => s.isMobile);
  const isOpeningActive = useScrollStore((s) => s.isOpeningActive);
  const hoveredMapRegion = useScrollStore((s) => s.hoveredMapRegion);
  const setHoveredMapRegion = useScrollStore((s) => s.setHoveredMapRegion);
  const [collapsed, setCollapsed] = useState(() => window.innerWidth <= 767);
  const [fullscreen, setFullscreen] = useState(false);

  const activeRegion = WANO_REGIONS[activeRegionIndex] ?? WANO_REGIONS[0];
  const isDark = Boolean(activeRegion.isDarkScene);
  const compact = collapsed;
  const closeFullscreen = useCallback(() => setFullscreen(false), []);
  const expandMap = useCallback(() => {
    if (isMobile) setFullscreen(true);
    else setCollapsed(false);
  }, [isMobile]);

  useEffect(() => {
    if (isMobile) setCollapsed(true);
  }, [isMobile]);

  useEffect(() => {
    const handleOpenMap = () => {
      if (!isOpeningActive) setFullscreen(true);
    };
    window.addEventListener('portfolio:map-open', handleOpenMap);
    return () => window.removeEventListener('portfolio:map-open', handleOpenMap);
  }, [isOpeningActive]);

  return (
    <>
      <aside
        aria-label="Wano Geographical Minimap"
        inert={isOpeningActive}
        style={{
          display: isMobile ? 'none' : undefined,
          position: 'fixed',
          top: '4.15rem',
          left: activeRegion.panelSide === 'right' ? 'var(--gutter)' : 'auto',
          right: activeRegion.panelSide === 'right' ? 'auto' : 'var(--gutter)',
          zIndex: 'var(--z-header)',
          opacity: isOpeningActive ? 0 : 1,
          visibility: isOpeningActive ? 'hidden' : 'visible',
          transform: isOpeningActive ? 'translateY(-10px)' : 'translateY(0)',
          pointerEvents: isOpeningActive ? 'none' : 'auto',
          width: compact ? '52px' : 'clamp(176px, 13vw, 214px)',
          backgroundColor: isDark ? 'rgba(20, 16, 16, 0.92)' : 'rgba(250, 247, 240, 0.94)',
          border: `2px solid ${isDark ? 'rgba(244, 239, 230, 0.45)' : '#141110'}`,
          boxShadow: isDark ? '4px 4px 0px #D8232A' : '4px 4px 0px #141110',
          padding: compact ? '0.32rem' : '0.55rem 0.65rem',
          color: isDark ? '#F4EFE6' : '#141110',
          transition: `opacity 280ms ease, transform 280ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s linear ${isOpeningActive ? '280ms' : '0ms'}, left 220ms ease, right 220ms ease, width 220ms ease, background-color 220ms ease, color 220ms ease`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: compact ? 0 : '0.35rem',
            borderBottom: compact ? 'none' : `1.5px solid ${isDark ? 'rgba(244, 239, 230, 0.25)' : '#141110'}`,
            marginBottom: compact ? 0 : '0.4rem',
          }}
        >
          {!compact ? (
            <span className="mono-label" style={{ fontSize: '0.66rem', color: 'inherit' }}>WANO MAP</span>
          ) : null}
          <div style={{ display: 'flex', alignItems: 'center', marginLeft: compact ? 'auto' : 0 }}>
            {!compact ? (
              <button
                type="button"
                aria-label="Open full-screen Wano map"
                onClick={() => setFullscreen(true)}
                style={{
                  width: 36,
                  height: 36,
                  display: 'grid',
                  placeItems: 'center',
                  border: 0,
                  background: 'transparent',
                  color: 'inherit',
                  cursor: 'pointer',
                }}
              >
                <Maximize2 size={15} />
              </button>
            ) : null}
            <button
              type="button"
              aria-label={compact ? 'Expand Wano map navigation' : 'Collapse Wano map navigation'}
              aria-expanded={!compact}
              onClick={() => (compact ? expandMap() : setCollapsed(true))}
              style={{
                minWidth: compact ? '42px' : 36,
                minHeight: 40,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.2rem',
                border: 0,
                background: 'transparent',
                color: 'inherit',
                cursor: 'pointer',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                fontWeight: 700,
              }}
            >
              {compact ? 'MAP' : <><span>{activeRegion.index}/07</span><ChevronUp size={14} /></>}
            </button>
          </div>
        </div>

        {compact ? (
          <MapArtwork
            activeRegionId={activeRegionId}
            dark={isDark}
            interactive={false}
            hoveredMapRegion={hoveredMapRegion}
            onNavigate={navigateToRegion}
            onHover={setHoveredMapRegion}
            onExpand={expandMap}
          />
        ) : (
          <MapArtwork
            activeRegionId={activeRegionId}
            dark={isDark}
            interactive
            hoveredMapRegion={hoveredMapRegion}
            onNavigate={navigateToRegion}
            onHover={setHoveredMapRegion}
          />
        )}

        {!compact ? (
          <div
            style={{
              marginTop: '0.35rem',
              paddingTop: '0.35rem',
              borderTop: `1px solid ${isDark ? 'rgba(244, 239, 230, 0.18)' : 'rgba(20, 17, 16, 0.18)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.35rem',
            }}
          >
            <span
              className="mono-label"
              style={{
                fontSize: '0.64rem',
                color: '#D8232A',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {activeRegion.regionName}
            </span>
            <span className="tech-meta" style={{ fontSize: '0.56rem', opacity: 0.7 }}>
              {activeRegion.kanji}
            </span>
          </div>
        ) : null}
      </aside>

      {fullscreen && !isOpeningActive ? (
        <FullscreenMap
          activeRegionId={activeRegionId}
          activeRegionName={activeRegion.regionName}
          activeKanji={activeRegion.kanji}
          dark={isDark}
          hoveredMapRegion={hoveredMapRegion}
          onNavigate={navigateToRegion}
          onHover={setHoveredMapRegion}
          onClose={closeFullscreen}
        />
      ) : null}
    </>
  );
};
