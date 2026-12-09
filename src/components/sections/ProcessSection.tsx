import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_CHAMBERS } from '../../data/process';
import { WANO_REGIONS } from '../../data/regions';
import { scrollMutable } from '../../store/scrollMutable';
import { useScrollStore } from '../../store/useScrollStore';
import { SectionHeading } from '../ui/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export const ProcessSection: React.FC = () => {
  const region = WANO_REGIONS[5];
  const activeChamber = useScrollStore((s) => s.activeProcessChamber);
  const setActiveProcessChamber = useScrollStore((s) => s.setActiveProcessChamber);
  const prefersReducedMotion = useScrollStore((s) => s.prefersReducedMotion);
  const isMobile = useScrollStore((s) => s.isMobile);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) {
      setActiveProcessChamber(3);
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 60%',
        end: 'bottom 70%',
        scrub: true,
        onUpdate: (self) => {
          scrollMutable.processProgress = self.progress;
          const idx = Math.min(3, Math.floor(self.progress * 4));
          setActiveProcessChamber(idx);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, setActiveProcessChamber]);

  return (
    <section ref={sectionRef} id="region-process" className="section-shell">
      <div
        className="section-inner"
        style={{
          display: 'flex',
          justifyContent: 'flex-start',
        }}
      >
        <div
          className="manga-panel--white"
          style={{
            padding: 'clamp(1.35rem, 2.5vw, 1.95rem)',
            width: '100%',
            maxWidth: isMobile ? '100%' : 'min(44vw, 580px)',
            borderTop: '5px solid #D8232A',
          }}
        >
          <SectionHeading
            sectionLabel={region.sectionLabel}
            kanji={region.kanji}
            title="The Four Chambers of Udon"
            subtitle="How every backend service, tool, or system moves from raw constraint to shipped production code."
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
              gap: '1.15rem',
            }}
          >
            {PROCESS_CHAMBERS.map((chamber, idx) => {
              const isRevealed = idx <= activeChamber || prefersReducedMotion;
              const isCurrent = idx === activeChamber;

              return (
                <article
                  key={chamber.step}
                  onClick={() => setActiveProcessChamber(idx)}
                  style={{
                    cursor: 'pointer',
                    padding: '1.3rem',
                    border: `2px solid ${isCurrent ? '#D8232A' : '#141110'}`,
                    boxShadow: isCurrent ? '5px 5px 0px #D8232A' : '4px 4px 0px #141110',
                    backgroundColor: isCurrent ? '#FFFFFF' : '#FAF7F0',
                    opacity: isRevealed ? 1 : 0.45,
                    transform: isRevealed ? 'translateY(0)' : 'translateY(8px)',
                    transition:
                      'opacity 260ms ease, transform 260ms ease, border-color 200ms ease, box-shadow 200ms ease',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.8rem',
                      paddingBottom: '0.5rem',
                      borderBottom: '1.5px solid #141110',
                    }}
                  >
                    <span className="mono-label mono-label--accent">
                      {chamber.chamberName}
                    </span>
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        backgroundColor: isCurrent
                          ? '#D8232A'
                          : isRevealed
                          ? '#141110'
                          : 'rgba(20, 17, 16, 0.25)',
                      }}
                    />
                  </div>

                  <h3
                    style={{
                      margin: 0,
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.05rem',
                      fontWeight: 400,
                      textTransform: 'uppercase',
                      color: '#141110',
                    }}
                  >
                    {chamber.step}. {chamber.title}
                  </h3>

                  <p
                    style={{
                      margin: '0.65rem 0 0',
                      fontSize: '0.89rem',
                      lineHeight: 1.58,
                      color: 'var(--color-ink-soft)',
                    }}
                  >
                    {chamber.description}
                  </p>

                  <div
                    className="tech-meta"
                    style={{
                      marginTop: '1rem',
                      paddingTop: '0.7rem',
                      borderTop: '1.5px dashed rgba(20, 17, 16, 0.28)',
                      fontSize: '0.66rem',
                      color: 'var(--color-muted)',
                    }}
                  >
                    OUTPUT // {chamber.deliverable}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
