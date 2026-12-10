import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin } from 'lucide-react';
import { EXPERIENCE_MILESTONES } from '../../data/experience';
import { WANO_REGIONS } from '../../data/regions';
import { scrollMutable } from '../../store/scrollMutable';
import { useScrollStore } from '../../store/useScrollStore';
import { SectionHeading } from '../ui/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceSection: React.FC = () => {
  const region = WANO_REGIONS[3];
  const prefersReducedMotion = useScrollStore((s) => s.prefersReducedMotion);
  const isMobile = useScrollStore((s) => s.isMobile);
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const markerRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pathEl = pathRef.current;
    const markerEl = markerRef.current;
    if (!section || !pathEl) return;

    const totalLen = pathEl.getTotalLength();
    pathEl.style.strokeDasharray = `${totalLen}`;

    if (prefersReducedMotion) {
      pathEl.style.strokeDashoffset = '0';
      if (markerEl) {
        const endPt = pathEl.getPointAtLength(totalLen);
        markerEl.setAttribute('transform', `translate(${endPt.x}, ${endPt.y})`);
      }
      return;
    }

    pathEl.style.strokeDashoffset = `${totalLen}`;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 65%',
        end: 'bottom 75%',
        scrub: 0.35,
        onUpdate: (self) => {
          const p = Math.max(0, Math.min(1, self.progress));
          scrollMutable.experienceProgress = p;
          pathEl.style.strokeDashoffset = `${totalLen * (1 - p)}`;
          if (markerEl) {
            const pt = pathEl.getPointAtLength(totalLen * p);
            markerEl.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section ref={sectionRef} id="region-experience" className="section-shell">
      <div
        className="section-inner"
        style={{
          display: 'flex',
          justifyContent: isMobile ? 'stretch' : 'flex-end',
        }}
      >
        <div
          className="manga-panel"
          style={{
            padding: 'clamp(1.35rem, 2.5vw, 1.95rem)',
            width: '100%',
            maxWidth: isMobile ? '100%' : 'min(42vw, 560px)',
            borderTop: '5px solid #D8232A',
          }}
        >
          <SectionHeading
            sectionLabel={region.sectionLabel}
            plainSectionLabel="04. EXPERIENCE"
            kanji={region.kanji}
            title="Journey Through Kuri"
            plainTitle="Work and Leadership Experience"
            subtitle="Verified engineering leadership, internships, and campus initiatives across PESCE, GDG, IEEE, and E-Cell IIT Bombay."
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile
                ? 'minmax(36px, 48px) minmax(0, 1fr)'
                : 'minmax(48px, 80px) minmax(0, 1fr)',
              gap: 'clamp(0.75rem, 2.5vw, 1.75rem)',
              alignItems: 'stretch',
            }}
          >
            {/* Winding SVG Path + Luffy Straw-Hat Marker */}
            <div style={{ position: 'relative', minHeight: '320px' }}>
              <svg
                viewBox="0 0 80 420"
                preserveAspectRatio="none"
                style={{ width: '100%', height: '100%', overflow: 'visible' }}
                aria-hidden="true"
              >
                <path
                  d="M40 16 C 68 85, 14 140, 40 210 C 66 280, 16 340, 40 404"
                  fill="none"
                  stroke="rgba(20, 17, 16, 0.18)"
                  strokeWidth="3"
                  strokeDasharray="5 6"
                />
                <path
                  ref={pathRef}
                  d="M40 16 C 68 85, 14 140, 40 210 C 66 280, 16 340, 40 404"
                  fill="none"
                  stroke="#D8232A"
                  strokeWidth="4"
                  strokeLinecap="square"
                />
                <g ref={markerRef} transform="translate(40, 16)" aria-label="Straw hat journey marker">
                  <ellipse cx="0" cy="3" rx="18" ry="5.5" fill="#E5BE6D" stroke="#141110" strokeWidth="1.8" />
                  <path d="M-10 1 C-9 -12, 9 -12, 10 1 Z" fill="#F0C96F" stroke="#141110" strokeWidth="1.8" />
                  <path d="M-9 -1.5 Q0 1.5 9 -1.5" fill="none" stroke="#B8843B" strokeWidth="1" />
                  <path d="M-8 -5 Q0 -1.5 8 -5" fill="none" stroke="#B8843B" strokeWidth="1" />
                  <rect x="-10" y="-1.5" width="20" height="4" fill="#D8232A" stroke="#141110" strokeWidth="1.2" />
                  <path d="M-2 7 L0 10 L2 7" fill="#D8232A" stroke="#141110" strokeWidth="1" />
                </g>
              </svg>
            </div>

            {/* Milestones */}
            <div style={{ display: 'grid', minWidth: 0, gap: '1.15rem' }}>
              {EXPERIENCE_MILESTONES.map((item) => (
                <article
                  key={item.id}
                  style={{
                    minWidth: 0,
                    backgroundColor: '#FFFFFF',
                    border: '2px solid #141110',
                    boxShadow: '4px 4px 0px #141110',
                    padding: '1.2rem 1.3rem',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '0.5rem',
                    }}
                  >
                    <span className="mono-label mono-label--accent">{item.year}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span
                        className="tech-meta"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.28rem',
                          color: 'var(--color-muted)',
                        }}
                      >
                        <MapPin size={12} />
                        {item.location}
                      </span>
                      {item.isPlaceholder ? (
                        <span className="placeholder-tag">Placeholder</span>
                      ) : null}
                    </div>
                  </div>

                  <h3
                    style={{
                      margin: '0.5rem 0 0.2rem',
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.08rem',
                      fontWeight: 400,
                      textTransform: 'uppercase',
                      color: '#141110',
                    }}
                  >
                    {item.role}
                  </h3>

                  <div
                    className="mono-label"
                    style={{
                      fontSize: '0.78rem',
                      color: 'var(--color-muted)',
                    }}
                  >
                    {item.organization}
                  </div>

                  <p
                    style={{
                      margin: '0.65rem 0 0',
                      fontSize: '0.91rem',
                      lineHeight: 1.58,
                      color: 'var(--color-ink-soft)',
                    }}
                  >
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
