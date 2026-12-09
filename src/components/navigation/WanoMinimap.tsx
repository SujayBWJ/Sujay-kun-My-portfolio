import React, { useState } from 'react';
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
  { id: 'process', shortLabel: 'Udon', x: 52, y: 66 },
  { id: 'currently', shortLabel: 'Hakumai', x: 86, y: 68 },
  { id: 'contact', shortLabel: 'Onigashima', x: 62, y: 108 },
];

export const WanoMinimap: React.FC = () => {
  const activeRegionIndex = useScrollStore((s) => s.activeRegionIndex);
  const activeRegionId = useScrollStore((s) => s.activeRegionId);
  const navigateToRegion = useScrollStore((s) => s.navigateToRegion);
  const isMobile = useScrollStore((s) => s.isMobile);
  const hoveredMapRegion = useScrollStore((s) => s.hoveredMapRegion);
  const setHoveredMapRegion = useScrollStore((s) => s.setHoveredMapRegion);
  const [collapsed, setCollapsed] = useState(() => window.innerWidth <= 767);

  const activeRegion = WANO_REGIONS[activeRegionIndex] ?? WANO_REGIONS[0];
  const isDark = Boolean(activeRegion.isDarkScene);
  const compact = collapsed || isMobile;

  return (
    <aside
      aria-label="Wano Geographical Minimap"
      style={{
        position: 'fixed',
        top: '4.15rem',
        right: 'var(--gutter)',
        zIndex: 'var(--z-header)',
      width: compact ? '52px' : 'clamp(176px, 13vw, 214px)',
        backgroundColor: isDark ? 'rgba(20, 16, 16, 0.92)' : 'rgba(250, 247, 240, 0.94)',
        border: `2px solid ${isDark ? 'rgba(244, 239, 230, 0.45)' : '#141110'}`,
        boxShadow: isDark ? '4px 4px 0px #D8232A' : '4px 4px 0px #141110',
        padding: compact ? '0.32rem' : '0.55rem 0.65rem',
        color: isDark ? '#F4EFE6' : '#141110',
        transition: 'width 220ms ease, background-color 220ms ease, color 220ms ease',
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
        {!compact ? <span className="mono-label" style={{ fontSize: '0.66rem', color: 'inherit' }}>WANO MAP</span> : null}
        <button
          type="button"
          aria-label={compact ? 'Expand Wano map navigation' : 'Collapse Wano map navigation'}
          aria-expanded={!compact}
          onClick={() => setCollapsed((value) => !value)}
          style={{
            marginLeft: compact ? 'auto' : 0,
            width: compact ? '42px' : 'auto',
            minHeight: '40px',
            border: 0,
            background: 'transparent',
            color: isDark ? '#F4EFE6' : '#141110',
            cursor: 'pointer',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            fontWeight: 700,
          }}
        >
          {compact ? 'MAP' : `${activeRegion.index}/09`}
        </button>
      </div>

      <svg
        viewBox="0 0 120 124"
        style={{ width: '100%', height: 'auto', display: 'block', cursor: compact ? 'pointer' : 'default' }}
        onClick={compact ? () => setCollapsed(false) : undefined}
        role={compact ? 'button' : undefined}
        aria-label={compact ? 'Expand Wano map navigation' : undefined}
      >
        {/* Simplified Wano Mainland Silhouette */}
        <path
          d="M 24 22 Q 60 12 96 22 Q 112 46 106 76 Q 82 90 58 84 Q 32 90 16 74 Q 10 46 24 22 Z"
          fill={isDark ? 'rgba(244, 239, 230, 0.08)' : '#EAE0CE'}
          stroke={isDark ? 'rgba(244, 239, 230, 0.48)' : '#141110'}
          strokeWidth="1.6"
        />

        {/* Onigashima Southern Island */}
        <circle
          cx="62"
          cy="108"
          r="9"
          fill={isDark ? 'rgba(216, 35, 42, 0.3)' : '#3D3433'}
          stroke={isDark ? '#D8232A' : '#141110'}
          strokeWidth="1.4"
        />

        {/* Route Path Line */}
        <polyline
          points="32,68 60,32 64,50 32,68 30,34 52,66 92,32 86,68 62,108"
          fill="none"
          stroke={isDark ? 'rgba(244, 239, 230, 0.2)' : 'rgba(20, 17, 16, 0.22)'}
          strokeWidth="1"
          strokeDasharray="2 2"
        />

        {/* Clickable Region Nodes */}
        {MINIMAP_NODES.map((node) => {
          const isActive =
            activeRegionId === node.id ||
            (activeRegionId === 'hero' && node.id === 'experience');
          return (
            <g
              key={node.id}
              onClick={() => navigateToRegion(node.id)}
              onMouseEnter={() => setHoveredMapRegion(node.id)}
              onMouseLeave={() => setHoveredMapRegion(null)}
              onFocus={() => setHoveredMapRegion(node.id)}
              onBlur={() => setHoveredMapRegion(null)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  navigateToRegion(node.id);
                }
              }}
              role={compact ? undefined : 'button'}
              tabIndex={compact ? -1 : 0}
              style={{ cursor: 'pointer', outline: 'none' }}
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
              <circle
                cx={node.x}
                cy={node.y}
                r={isActive ? 3.5 : 2.6}
                fill={isActive ? '#D8232A' : isDark ? '#F4EFE6' : '#141110'}
              />
              {!compact && hoveredMapRegion === node.id ? (
                <text x={node.x + 7} y={node.y - 7} fontSize="5.2" fontFamily="var(--font-mono)" fill={isDark ? '#F4EFE6' : '#141110'}>
                  {node.shortLabel.toUpperCase()}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>

      {!compact ? <div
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
      </div> : null}
    </aside>
  );
};
