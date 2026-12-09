import React from 'react';
import { BookOpen, Compass, Hammer } from 'lucide-react';
import { CURRENTLY_ITEMS, type CurrentlyItem } from '../../data/currently';
import { WANO_REGIONS } from '../../data/regions';
import { useScrollStore } from '../../store/useScrollStore';
import { SectionHeading } from '../ui/SectionHeading';

const LANE_ICONS: Record<CurrentlyItem['lane'], React.ComponentType<{ size?: number }>> = {
  Learning: Compass,
  Building: Hammer,
  Reading: BookOpen,
};

export const CurrentlySection: React.FC = () => {
  const region = WANO_REGIONS[7];
  const isMobile = useScrollStore((s) => s.isMobile);

  return (
    <section id="region-currently" className="section-shell">
      <div
        className="section-inner"
        style={{
          display: 'flex',
          justifyContent: 'flex-start',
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
            kanji={region.kanji}
            title="Across Hakumai Terraces"
            subtitle="What Sujay is currently exploring, engineering, and studying."
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1.2rem',
            }}
          >
            {CURRENTLY_ITEMS.map((item) => {
              const Icon = LANE_ICONS[item.lane];
              return (
                <article
                  key={item.lane}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '2px solid #141110',
                    boxShadow: '4px 4px 0px #141110',
                    padding: '1.3rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.65rem',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      paddingBottom: '0.55rem',
                      borderBottom: '1.5px solid #141110',
                    }}
                  >
                    <span
                      className="mono-label"
                      style={{
                        color: 'var(--color-forest)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                      }}
                    >
                      <Icon size={14} />
                      {item.lane}
                    </span>

                    <span
                      style={{
                        padding: '0.14rem 0.45rem',
                        backgroundColor: '#141110',
                        color: '#FAF7F0',
                        fontFamily: 'var(--font-condensed)',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        letterSpacing: '0.14em',
                      }}
                    >
                      {item.statusTag}
                    </span>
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
                    {item.title}
                  </h3>

                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.89rem',
                      lineHeight: 1.58,
                      color: 'var(--color-ink-soft)',
                    }}
                  >
                    {item.detail}
                  </p>

                  {item.isPlaceholder ? (
                    <div style={{ marginTop: 'auto', paddingTop: '0.35rem' }}>
                      <span className="placeholder-tag">Editable in src/data/currently.ts</span>
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
