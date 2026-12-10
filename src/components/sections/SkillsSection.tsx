import React from 'react';
import {
  Code2,
  Container,
  Database,
  GitBranch,
  Layers,
  Layout,
  Server,
  Terminal,
  Workflow,
} from 'lucide-react';
import { SKILLS, type SkillCategory, type SkillIconKey } from '../../data/skills';
import { WANO_REGIONS } from '../../data/regions';
import { useScrollStore } from '../../store/useScrollStore';
import { SectionHeading } from '../ui/SectionHeading';

const ICON_MAP: Record<SkillIconKey, React.ComponentType<{ size?: number }>> = {
  server: Server,
  database: Database,
  code: Code2,
  workflow: Workflow,
  layers: Layers,
  layout: Layout,
  terminal: Terminal,
  container: Container,
  git: GitBranch,
};

const CATEGORIES: SkillCategory[] = ['Development', 'Design', 'Tools'];

export const SkillsSection: React.FC = () => {
  const region = WANO_REGIONS[4];
  const isMobile = useScrollStore((s) => s.isMobile);

  return (
    <section id="region-skills" className="section-shell">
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
            maxWidth: isMobile ? '100%' : 'min(44vw, 580px)',
            borderTop: '5px solid #D8232A',
          }}
        >
          <SectionHeading
            sectionLabel={region.sectionLabel}
            kanji={region.kanji}
            title="Lanterns of Kibi"
            subtitle="Practical capabilities grouped by discipline, with no arbitrary percentage bars."
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {CATEGORIES.map((category) => {
              const items = SKILLS.filter((s) => s.category === category);
              return (
                <div key={category} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.45rem 0.65rem',
                      backgroundColor: '#141110',
                      color: '#FAF7F0',
                    }}
                  >
                    <span className="mono-label" style={{ color: '#FAF7F0' }}>
                      {category}
                    </span>
                    <span className="display-title" style={{ color: '#D8232A', fontSize: '0.95rem' }}>
                      {String(items.length).padStart(2, '0')}
                    </span>
                  </div>

                  {items.map((skill) => {
                    const Icon = ICON_MAP[skill.icon];
                    return (
                      <div
                        key={skill.name}
                        style={{
                          position: 'relative',
                          marginTop: '0.35rem',
                          backgroundColor: '#FFFFFF',
                          border: '2px solid #141110',
                          boxShadow: '4px 4px 0px #141110',
                          padding: '1.1rem 1.15rem',
                        }}
                      >
                        {/* Angular hanging lantern cord & vermilion-gold seal */}
                        <span
                          aria-hidden="true"
                          style={{
                            position: 'absolute',
                            top: '-10px',
                            left: '1.25rem',
                            width: '2px',
                            height: '10px',
                            backgroundColor: '#141110',
                          }}
                        />
                        <span
                          aria-hidden="true"
                          style={{
                            position: 'absolute',
                            top: '-5px',
                            left: 'calc(1.25rem - 4px)',
                            width: '10px',
                            height: '10px',
                            backgroundColor: 'var(--color-gold)',
                            border: '2px solid #141110',
                          }}
                        />

                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.6rem',
                            marginBottom: '0.45rem',
                          }}
                        >
                          <span
                            style={{
                              width: 30,
                              height: 30,
                              backgroundColor: '#D8232A',
                              color: '#FFFFFF',
                              border: '1.5px solid #141110',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                            <Icon size={15} />
                          </span>
                          <h3
                            style={{
                              margin: 0,
                              fontFamily: 'var(--font-display)',
                              fontSize: '0.96rem',
                              fontWeight: 400,
                              textTransform: 'uppercase',
                              color: '#141110',
                            }}
                          >
                            {skill.name}
                          </h3>
                        </div>

                        <p
                          style={{
                            margin: 0,
                            fontSize: '0.88rem',
                            lineHeight: 1.55,
                            color: 'var(--color-ink-soft)',
                          }}
                        >
                          {skill.proof}
                        </p>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
