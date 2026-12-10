import React, { Suspense, lazy, useCallback, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Compass, ScrollText } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useScrollStore } from '../../store/useScrollStore';
import './bounty-entry.css';

const BountyPosterReveal = lazy(() =>
  import('./BountyPosterReveal').then((module) => ({ default: module.BountyPosterReveal }))
);

/**
 * Compact Straw-Hat Luffy Wano graphic badge for the Hero Map Overview panel.
 */
const LuffyEmblem: React.FC = () => (
  <svg
    viewBox="0 0 64 64"
    width="44"
    height="44"
    aria-label="Monkey D. Luffy Straw Hat emblem"
    style={{
      flexShrink: 0,
      border: '2px solid #141110',
      backgroundColor: '#141110',
    }}
  >
    <rect x="0" y="0" width="64" height="64" fill="#141110" />
    {/* Straw hat dome & brim */}
    <path d="M18 33 C18 20, 46 20, 46 33 Z" fill="#E5BE6D" />
    <rect x="18" y="29" width="28" height="4.5" fill="#D8232A" />
    <ellipse cx="32" cy="34.5" rx="23" ry="5.5" fill="#E5BE6D" stroke="#141110" strokeWidth="1.5" />
    {/* Wano kimono collar */}
    <path d="M20 58 L27 42 L32 49 L37 42 L44 58 Z" fill="#D8232A" />
    {/* Face silhouette */}
    <circle cx="32" cy="40" r="7.5" fill="#EAC0A4" />
    <path d="M27 41.5 Q32 45 37 41.5" fill="none" stroke="#141110" strokeWidth="1.4" />
  </svg>
);

export const HeroSection: React.FC = () => {
  const navigateToRegion = useScrollStore((s) => s.navigateToRegion);
  const isMobile = useScrollStore((s) => s.isMobile);
  const [isBountyOpen, setIsBountyOpen] = useState(false);
  const bountyTriggerRef = useRef<HTMLButtonElement>(null);
  const closeBountyPoster = useCallback(() => setIsBountyOpen(false), []);

  return (
    <section
      id="region-hero"
      className="section-shell"
      style={{
        minHeight: '100vh',
        alignItems: isMobile ? 'flex-end' : 'center',
        paddingTop: isMobile ? '4.75rem' : '4.5rem',
        paddingBottom: isMobile ? '5.5rem' : '5rem',
      }}
    >
      <div className="section-inner">
        {/* ~35% Left Editorial Column leaving ~62% of Viewport Open for the 2D Wano Map */}
        <div
          className="manga-panel manga-panel--chamfer"
          style={{
            width: '100%',
            maxWidth: isMobile ? '100%' : '450px',
            padding: isMobile ? '1.25rem 1.15rem' : '1.75rem 1.85rem',
            backgroundColor: 'rgba(250, 247, 240, 0.96)',
            borderTop: '5px solid #D8232A',
          }}
        >
          {/* Wordmark + Status */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.5rem',
              paddingBottom: '0.75rem',
              borderBottom: '2px solid #141110',
              marginBottom: '1rem',
            }}
          >
            <span className="mono-label" style={{ color: '#141110', fontSize: '0.74rem' }}>
              {PROFILE.wordmark}
            </span>

            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.2rem 0.52rem',
                backgroundColor: '#141110',
                color: '#FAF7F0',
                clipPath: 'polygon(6px 0, 100% 0, 100% 100%, 0 100%)',
              }}
            >
              <span style={{ width: 6, height: 6, backgroundColor: '#35C76A' }} />
              <span
                className="mono-label"
                style={{ fontSize: '0.64rem', color: '#FAF7F0', letterSpacing: '0.14em' }}
              >
                {PROFILE.status}
              </span>
            </span>
          </div>

          {/* Role + Luffy Emblem */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}
          >
            <div style={{ minWidth: 0 }}>
              <p
                className="mono-label mono-label--accent"
                style={{
                  margin: 0,
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.3rem 0.5rem',
                  fontSize: '0.78rem',
                }}
              >
                <span>01 // {PROFILE.role}</span>
                <span
                  className="brush-accent"
                  style={{ color: 'var(--color-muted)', fontSize: '0.84rem', whiteSpace: 'nowrap' }}
                >
                  和の国
                </span>
              </p>

              <h1
                className="display-title"
                style={{
                  margin: '0.4rem 0 0',
                  fontSize: 'clamp(2.9rem, 5.2vw, 4.3rem)',
                  color: '#141110',
                }}
              >
                {PROFILE.name}
                <span style={{ color: '#D8232A' }}>.</span>
              </h1>
            </div>

            <LuffyEmblem />
          </div>

          {/* Diagonal slash + halftone accent */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginTop: '0.65rem',
            }}
          >
            <span
              style={{
                width: '48px',
                height: '4px',
                backgroundColor: '#D8232A',
                transform: 'skewX(-24deg)',
              }}
            />
            <span className="halftone-strip" style={{ flex: 1, height: '7px' }} />
          </div>

          <p
            style={{
              margin: '0.95rem 0 0',
              fontSize: '0.98rem',
              fontWeight: 600,
              lineHeight: 1.44,
              color: '#141110',
            }}
          >
            {PROFILE.heroIntroLine1}
          </p>
          <p
            style={{
              margin: '0.4rem 0 0',
              fontFamily: 'var(--font-condensed)',
              fontSize: '0.98rem',
              fontWeight: 500,
              lineHeight: 1.55,
              color: 'var(--color-ink-soft)',
            }}
          >
            {PROFILE.heroIntroLine2}
          </p>

          {/* Interactive Map Instruction */}
          <div
            style={{
              marginTop: '1rem',
              padding: '0.55rem 0.7rem',
              backgroundColor: '#FFFFFF',
              border: '1.5px solid #141110',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <Compass size={15} color="#D8232A" />
            <span className="tech-meta" style={{ fontSize: '0.66rem', color: '#141110' }}>
              SCROLL OR CLICK A REGION ON THE MAP TO TRANSFORM IT INTO 3D
            </span>
          </div>

          {/* Primary Actions */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginTop: '1.25rem',
            }}
          >
            <button
              type="button"
              className="btn-primary"
              style={{ padding: '0.72rem 1.25rem', fontSize: '0.84rem' }}
              onClick={() => navigateToRegion('about')}
            >
              <span>EXPLORE FLOWER CAPITAL</span>
              <ArrowUpRight size={15} strokeWidth={2.4} />
            </button>

            <button
              type="button"
              className="btn-secondary"
              style={{ padding: '0.72rem 1.15rem', fontSize: '0.84rem' }}
              onClick={() => navigateToRegion('projects')}
            >
              <span>SEE MY WORK</span>
            </button>
          </div>

          <button
            ref={bountyTriggerRef}
            type="button"
            className="bounty-entry"
            aria-haspopup="dialog"
            aria-expanded={isBountyOpen}
            onClick={() => setIsBountyOpen(true)}
          >
            <span className="bounty-entry__seal" aria-hidden="true">
              <ScrollText size={15} strokeWidth={1.8} />
            </span>
            <span>REVEAL MY BOUNTY</span>
            <span className="bounty-entry__mark" aria-hidden="true">W</span>
          </button>

          <button
            type="button"
            onClick={() => navigateToRegion('about')}
            style={{
              marginTop: '1.35rem',
              paddingTop: '0.75rem',
              width: '100%',
              background: 'none',
              border: 'none',
              borderTop: '1px solid rgba(20, 17, 16, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              cursor: 'pointer',
              color: '#141110',
              paddingLeft: 0,
              paddingRight: 0,
            }}
          >
            <span
              className="mono-label"
              style={{
                color: '#141110',
                fontSize: '0.7rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
              }}
            >
              <ArrowDown size={13} color="#D8232A" strokeWidth={2.5} />
              SCROLL // BEGIN WANO ASCENT
            </span>
            <span className="tech-meta" style={{ color: 'var(--color-muted)', fontSize: '0.65rem' }}>
              2D → 3D
            </span>
          </button>
        </div>
      </div>

      {isBountyOpen ? (
        <Suspense fallback={null}>
          <BountyPosterReveal onClose={closeBountyPoster} />
        </Suspense>
      ) : null}
    </section>
  );
};
