import React from 'react';
import { Award, BookOpen, CheckCircle2, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, type AchievementItem } from '../../data/achievements';
import { WANO_REGIONS } from '../../data/regions';
import { useScrollStore } from '../../store/useScrollStore';
import { SectionHeading } from '../ui/SectionHeading';

const CATEGORY_ICON: Record<AchievementItem['category'], React.ComponentType<{ size?: number }>> = {
  Certification: CheckCircle2,
  Award: Award,
  Competition: Trophy,
  Technical: CheckCircle2,
  Writing: BookOpen,
};

export const AchievementsSection: React.FC = () => {
  const region = WANO_REGIONS[4];
  const isMobile = useScrollStore((s) => s.isMobile);

  return (
    <section id="region-achievements" className="section-shell">
      <div
        className="section-inner"
        style={{
          display: 'flex',
          justifyContent: 'flex-start',
        }}
      >
        <div
          className="manga-panel--white manga-panel--chamfer"
          style={{
            padding: 'clamp(1.35rem, 2.5vw, 1.95rem)',
            width: '100%',
            maxWidth: isMobile ? '100%' : 'min(42vw, 560px)',
            borderTop: '5px solid #D8232A',
          }}
        >
          <SectionHeading
            sectionLabel={region.sectionLabel}
            plainSectionLabel="05. ACHIEVEMENTS"
            kanji={region.kanji}
            title="Northern Cemetery & Recognition"
            plainTitle="Awards and Achievements"
            subtitle="Competition wins, campus technical awards, leadership milestones, and certifications."
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile
                ? 'minmax(0, 1fr)'
                : 'repeat(auto-fit, minmax(260px, 1fr))',
              minWidth: 0,
              gap: '1.2rem',
            }}
          >
            {ACHIEVEMENTS.map((item, idx) => {
              const Icon = CATEGORY_ICON[item.category];
              return (
                <article
                  key={`${item.title}-${idx}`}
                  style={{
                    backgroundColor: '#FAF7F0',
                    border: '2px solid #141110',
                    boxShadow: '4px 4px 0px #141110',
                    padding: '1.25rem',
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
                      flexWrap: 'wrap',
                      paddingBottom: '0.5rem',
                      borderBottom: '1.5px solid #141110',
                    }}
                  >
                    <span
                      className="mono-label mono-label--accent"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                    >
                      <Icon size={13} />
                      {item.category}
                    </span>
                    <span className="tech-meta" style={{ color: '#141110' }}>
                      {item.year}
                    </span>
                  </div>

                  <h3
                    style={{
                      margin: 0,
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.02rem',
                      fontWeight: 400,
                      textTransform: 'uppercase',
                      color: '#141110',
                    }}
                  >
                    {item.title}
                  </h3>

                  <div className="tech-meta" style={{ fontSize: '0.68rem', color: 'var(--color-muted)' }}>
                    {item.issuerOrContext}
                  </div>

                  {item.detail ? (
                    <p
                      style={{
                        margin: 0,
                        fontSize: '0.89rem',
                        lineHeight: 1.56,
                        color: 'var(--color-ink-soft)',
                      }}
                    >
                      {item.detail}
                    </p>
                  ) : null}

                  {item.isPlaceholder ? (
                    <div style={{ marginTop: 'auto', paddingTop: '0.35rem' }}>
                      <span className="placeholder-tag">Placeholder · Awaiting Real Data</span>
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
