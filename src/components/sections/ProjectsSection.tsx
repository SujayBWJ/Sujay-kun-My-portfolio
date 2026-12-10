import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../../data/projects';
import { WANO_REGIONS } from '../../data/regions';
import { scrollMutable } from '../../store/scrollMutable';
import { useScrollStore } from '../../store/useScrollStore';
import { SectionHeading } from '../ui/SectionHeading';
import './projects-section.css';

gsap.registerPlugin(ScrollTrigger);

const ProjectStallCard: React.FC<{ project: ProjectItem; compact?: boolean }> = ({
  project,
  compact = false,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch' || !cardRef.current) return;
    const bounds = cardRef.current.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    cardRef.current.style.setProperty('--pointer-x', `${x.toFixed(3)}`);
    cardRef.current.style.setProperty('--pointer-y', `${y.toFixed(3)}`);
  };

  const resetPointer = () => {
    cardRef.current?.style.setProperty('--pointer-x', '0');
    cardRef.current?.style.setProperty('--pointer-y', '0');
  };

  return (
    <div
      ref={cardRef}
      className="project-stall"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      style={{
        width: compact ? '100%' : 'min(72vw, 390px)',
        flexShrink: 0,
      }}
    >
    <div className="project-stall__preview" aria-hidden="true">
      <div className="project-stall__preview-heading">
        <span className="project-stall__preview-label">PROJECT PREVIEW</span>
        <strong>{project.title}</strong>
      </div>
      <p>{project.highlight}</p>
    </div>
    <article
      className="manga-panel--white project-stall__card"
      style={{
        width: '100%',
        padding: '1.35rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        borderTop: '6px solid #D8232A',
        position: 'relative',
      }}
    >
      <a
        className="project-stall__repo-hit"
        href={project.githubUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${project.title} repository on GitHub`}
      />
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

        <div className="project-stall__signal">
          <span className="project-stall__signal-label">BUILD NOTE</span>
          <span>{project.problem}</span>
        </div>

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
        className="project-stall__actions"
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
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  const region = WANO_REGIONS[2];
  const isMobile = useScrollStore((s) => s.isMobile);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isMobile || !sectionRef.current || !stageRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = sectionRef.current;
      const stage = stageRef.current;
      if (!track || !section || !stage) return;

      const getMaxShift = () => Math.max(0, track.scrollWidth - track.clientWidth);
      const getScrollDistance = () =>
        Math.max(window.innerHeight, getMaxShift() * 1.35);

      gsap.to(track, {
        x: () => -getMaxShift(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollDistance()}`,
          pin: stage,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.9,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollMutable.projectsProgress = self.progress;
          },
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile]);

  if (isMobile) {
    return (
      <section key="mobile-projects" id="region-projects" className="section-shell">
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
              plainSectionLabel="03. PROJECTS"
              kanji={region.kanji}
              title="Selected Engineering Builds"
              plainTitle="My Projects"
              subtitle="A closer look at the systems, interfaces, and engineering decisions behind my strongest builds."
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
      key="desktop-projects"
      ref={sectionRef}
      id="region-projects"
      style={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
      }}
    >
      <div
        ref={stageRef}
        style={{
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
              plainSectionLabel="03. PROJECTS"
              kanji={region.kanji}
              title="Selected Engineering Builds"
              plainTitle="My Projects"
              subtitle="Four focused builds. Hover for a layered read on the problem and the build."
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
