import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../../data/projects';
import { WANO_REGIONS } from '../../data/regions';
import { scrollMutable } from '../../store/scrollMutable';
import { useScrollStore } from '../../store/useScrollStore';
import { SectionHeading } from '../ui/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

const ProjectStallCard: React.FC<{ project: ProjectItem; compact?: boolean }> = ({
  project,
  compact = false,
}) => (
  <article
    className="manga-panel--white"
    style={{
      width: compact ? '100%' : 'min(72vw, 390px)',
      flexShrink: 0,
      padding: '1.35rem',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      borderTop: '6px solid #D8232A',
    }}
  >
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          paddingBottom: '0.75rem',
          borderBottom: '2px solid #141110',
          marginBottom: '1rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
          <span
            className="display-title"
            style={{
              color: '#D8232A',
              fontSize: '1.55rem',
            }}
          >
            {project.number}
          </span>
          <span className="mono-label" style={{ color: '#141110', fontSize: '0.74rem' }}>
            // EBISU STALL
          </span>
        </div>

        {project.isPlaceholder ? (
          <span className="placeholder-tag" style={{ whiteSpace: 'nowrap' }}>
            Placeholder
          </span>
        ) : null}
      </div>

      <h3
        style={{
          margin: 0,
          fontFamily: 'var(--font-display)',
          fontSize: '1.2rem',
          fontWeight: 400,
          lineHeight: 1.18,
          letterSpacing: '-0.015em',
          textTransform: 'uppercase',
          color: '#141110',
        }}
      >
        {project.title}
      </h3>

      <p
        style={{
          margin: '0.65rem 0 0',
          fontSize: '0.88rem',
          lineHeight: 1.54,
          color: 'var(--color-ink-soft)',
        }}
      >
        {project.description}
      </p>

      {project.highlight ? (
        <div
          style={{
            marginTop: '0.75rem',
            padding: '0.55rem 0.7rem',
            backgroundColor: '#FAF7F0',
            borderLeft: '3px solid #D8232A',
            fontSize: '0.8rem',
            lineHeight: 1.48,
            color: '#141110',
          }}
        >
          <span className="mono-label mono-label--accent" style={{ fontSize: '0.66rem', display: 'block', marginBottom: '0.18rem' }}>
            ENGINEERING // KEY IMPLEMENTATION
          </span>
          {project.highlight}
        </div>
      ) : null}

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.4rem',
          marginTop: '0.95rem',
        }}
      >
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="tech-meta"
            style={{
              fontSize: '0.68rem',
              padding: '0.24rem 0.55rem',
              backgroundColor: '#FAF7F0',
              border: '1.5px solid #141110',
              color: '#141110',
            }}
          >
            {tech}
          </span>
        ))}
      </div>
    </div>

    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        marginTop: '1.45rem',
        paddingTop: '1rem',
        borderTop: '2px solid #141110',
      }}
    >
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noreferrer"
        className="btn-secondary"
        style={{ padding: '0.52rem 0.95rem', fontSize: '0.78rem' }}
      >
        <Github size={14} />
        <span>GITHUB</span>
      </a>

      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-primary"
          style={{ padding: '0.52rem 0.95rem', fontSize: '0.78rem' }}
        >
          <span>LIVE</span>
          <ExternalLink size={13} />
        </a>
      ) : null}
    </div>
  </article>
);

export const ProjectsSection: React.FC = () => {
  const region = WANO_REGIONS[2];
  const isMobile = useScrollStore((s) => s.isMobile);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isMobile || !sectionRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
        onUpdate: (self) => {
          const maxShift = Math.max(0, track.scrollWidth - window.innerWidth + 140);
          const travelFrac = Math.min(1, self.progress / 0.85);
          scrollMutable.projectsProgress = travelFrac;
          gsap.set(track, {
            x: -maxShift * travelFrac,
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile]);

  if (isMobile) {
    return (
      <section id="region-projects" className="section-shell">
        <div className="section-inner">
          <div
            className="manga-panel"
            style={{
              padding: '1.25rem',
              marginBottom: '1.25rem',
              borderTop: '5px solid #D8232A',
            }}
          >
            <SectionHeading
              sectionLabel={region.sectionLabel}
              kanji={region.kanji}
              title="Selected Engineering Builds"
              subtitle="Five verified repositories from github.com/SujayBWJ — systems, APIs, ML research, and hackathon winners."
            />
          </div>

          <div style={{ display: 'grid', gap: '1.15rem' }}>
            {PROJECTS.map((project) => (
              <ProjectStallCard key={project.number} project={project} compact />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="region-projects"
      style={{
        position: 'relative',
        height: '250vh',
        width: '100%',
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '4.5rem var(--gutter) 5.5rem',
        }}
      >
        <div style={{ maxWidth: 'var(--container-max)', width: '100%', margin: '0 auto' }}>
          <div
            className="manga-panel"
            style={{
              display: 'inline-block',
              padding: '1.2rem 1.75rem',
              marginBottom: '1.65rem',
              borderLeft: '6px solid #D8232A',
            }}
          >
            <SectionHeading
              sectionLabel={region.sectionLabel}
              kanji={region.kanji}
              title="Selected Engineering Builds"
              subtitle="Five verified repositories from github.com/SujayBWJ — scroll horizontally through Ebisu Town stalls."
            />
          </div>
        </div>

        <div
          ref={trackRef}
          style={{
            display: 'flex',
            gap: '1.5rem',
            paddingLeft: 'max(var(--gutter), calc((100vw - var(--container-max)) / 2))',
            paddingRight: '8vw',
            willChange: 'transform',
          }}
        >
          {PROJECTS.map((project) => (
            <ProjectStallCard key={project.number} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};
