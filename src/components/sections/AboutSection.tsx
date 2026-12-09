import React from 'react';
import { PROFILE } from '../../data/profile';
import { WANO_REGIONS } from '../../data/regions';
import { useScrollStore } from '../../store/useScrollStore';
import { SectionHeading } from '../ui/SectionHeading';

export const AboutSection: React.FC = () => {
  const region = WANO_REGIONS[1];
  const isMobile = useScrollStore((s) => s.isMobile);
  const aboutStageActive = useScrollStore((s) => s.aboutStageActive);

  const panelContent = (
    <div
      className="manga-panel--white manga-panel--chamfer"
      style={{
        width: '100%',
        maxWidth: isMobile ? '100%' : 'min(37vw, 480px)',
        padding: isMobile ? '1.25rem' : '1.45rem 1.6rem',
        borderTop: '5px solid #D8232A',
        opacity: isMobile || aboutStageActive ? 1 : 0,
        transform:
          isMobile || aboutStageActive ? 'translateX(0)' : 'translateX(-28px)',
        pointerEvents: isMobile || aboutStageActive ? 'auto' : 'none',
        transition: 'opacity 360ms ease, transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <SectionHeading
        sectionLabel={region.sectionLabel}
        kanji={region.kanji}
        title={PROFILE.aboutHeading}
      />

      <div
        style={{
          display: 'grid',
          gap: '0.6rem',
          color: 'var(--color-ink-soft)',
          fontSize: '0.89rem',
          lineHeight: 1.54,
        }}
      >
        {PROFILE.aboutParagraphs.map((paragraph, idx) => (
          <p key={idx} style={{ margin: 0 }}>
            {paragraph}
          </p>
        ))}
        <div
          className="tech-meta"
          style={{
            padding: '0.45rem 0.65rem',
            backgroundColor: '#FAF7F0',
            borderLeft: '3px solid #D8232A',
            fontSize: '0.67rem',
            color: '#141110',
          }}
        >
          {PROFILE.education}
        </div>
      </div>

      {/* What I enjoy building */}
      <div
        style={{
          marginTop: '1rem',
          paddingTop: '0.85rem',
          borderTop: '2px solid #141110',
        }}
      >
        <div className="mono-label mono-label--accent" style={{ marginBottom: '0.5rem' }}>
          FOCUS // WHAT I ENJOY BUILDING
        </div>
        <ul
          style={{
            margin: 0,
            padding: 0,
            listStyle: 'none',
            display: 'grid',
            gap: '0.4rem',
          }}
        >
          {PROFILE.enjoyBuilding.map((item) => (
            <li
              key={item}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.5rem',
                fontSize: '0.84rem',
                fontWeight: 500,
                color: '#141110',
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  marginTop: '0.4rem',
                  backgroundColor: '#D8232A',
                  transform: 'skewX(-18deg)',
                  flexShrink: 0,
                }}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Stats Strip */}
      <div
        style={{
          marginTop: '1.05rem',
          border: '2px solid #141110',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          backgroundColor: '#FAF7F0',
        }}
      >
        {PROFILE.stats.map((stat, idx) => (
          <div
            key={stat.label}
            style={{
              padding: '0.55rem 0.6rem',
              borderRight: idx < PROFILE.stats.length - 1 ? '2px solid #141110' : 'none',
            }}
          >
            <div
              className="display-title"
              style={{
                fontSize: 'clamp(0.9rem, 1.3vw, 1.08rem)',
                color: '#141110',
              }}
            >
              {stat.value}
            </div>
            <div
              className="mono-label"
              style={{
                fontSize: '0.6rem',
                marginTop: '0.2rem',
                letterSpacing: '0.08em',
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <section id="region-about" className="section-shell">
        <div className="section-inner">{panelContent}</div>
      </section>
    );
  }

  return (
    <section
      id="region-about"
      style={{
        position: 'relative',
        height: '240vh',
        width: '100%',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          padding: '4.85rem var(--gutter) 5.5rem',
        }}
      >
        <div
          className="section-inner"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
          }}
        >
          {panelContent}

          {/* Subtle Stage Indicator visible only while Pagodas & Terrain are rising before Stage 5 */}
          {!aboutStageActive ? (
            <div
              className="manga-panel"
              style={{
                position: 'absolute',
                left: 0,
                bottom: '1rem',
                padding: '0.55rem 0.85rem',
                pointerEvents: 'none',
              }}
            >
              <span className="mono-label mono-label--accent" style={{ fontSize: '0.72rem' }}>
                FLOWER CAPITAL // TERRAIN &amp; PAGODAS EMERGING — KEEP SCROLLING
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};
