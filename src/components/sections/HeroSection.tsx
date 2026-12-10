import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, ScrollText } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../../data/profile';
import { useScrollStore } from '../../store/useScrollStore';
import './hero-section.css';
import './bounty-entry.css';

gsap.registerPlugin(ScrollTrigger);

const BountyPosterReveal = lazy(() =>
  import('./BountyPosterReveal').then((module) => ({ default: module.BountyPosterReveal }))
);

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export const HeroSection: React.FC = () => {
  const navigateToRegion = useScrollStore((state) => state.navigateToRegion);
  const isMobile = useScrollStore((state) => state.isMobile);
  const prefersReducedMotion = useScrollStore((state) => state.prefersReducedMotion);
  const sectionRef = useRef<HTMLElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const cloudsRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const artRef = useRef<HTMLElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const characterRef = useRef<HTMLDivElement>(null);
  const leftEyeRef = useRef<HTMLImageElement>(null);
  const rightEyeRef = useRef<HTMLImageElement>(null);
  const [isBountyOpen, setIsBountyOpen] = useState(false);
  const closeBountyPoster = useCallback(() => setIsBountyOpen(false), []);

  useEffect(() => {
    const character = characterRef.current;
    const leftEye = leftEyeRef.current;
    const rightEye = rightEyeRef.current;
    if (!character || !leftEye || !rightEye) return;

    const coarsePointer = window.matchMedia('(pointer: coarse)').matches || isMobile;
    const targets = { leftX: 0, leftY: 0, rightX: 0, rightY: 0, x: 0, y: 0 };
    const values = { ...targets, leftVx: 0, leftVy: 0, rightVx: 0, rightVy: 0, xVx: 0, yVy: 0 };
    let pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let lastInput = performance.now();
    let lastFrame = 0;
    let frame = 0;
    let wasIdle = false;

    const spring = (value: number, velocity: number, target: number, dt: number) => {
      const nextVelocity = velocity + ((target - value) * 180 - velocity * 14) * dt;
      return [value + nextVelocity * dt, nextVelocity] as const;
    };

    const setTarget = (x: number, y: number) => {
      pointer = { x, y };
      lastInput = performance.now();
      const bounds = character.getBoundingClientRect();
      const eyeTravel = prefersReducedMotion ? 4 : 11;
      const eyeX = (value: number) => clamp(value, -1, 1) * eyeTravel;

      targets.leftX = eyeX((x - (bounds.left + bounds.width * 0.36)) / (window.innerWidth * 0.42));
      targets.leftY = eyeX((y - (bounds.top + bounds.height * 0.52)) / (window.innerHeight * 0.4));
      targets.rightX = eyeX((x - (bounds.left + bounds.width * 0.59)) / (window.innerWidth * 0.42));
      targets.rightY = eyeX((y - (bounds.top + bounds.height * 0.53)) / (window.innerHeight * 0.4));

      if (!prefersReducedMotion) {
        const centerX = bounds.left + bounds.width / 2;
        const centerY = bounds.top + bounds.height / 2;
        targets.x = clamp((x - centerX) / 300, -1, 1) * 10;
        targets.y = clamp((y - centerY) / 300, -1, 1) * 10;
      }

      if (!frame) frame = window.requestAnimationFrame(animate);
    };

    const onPointerMove = (event: PointerEvent) => setTarget(event.clientX, event.clientY);
    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) setTarget(touch.clientX, touch.clientY);
    };

    const animate = (time: number) => {
      const dt = Math.min(0.032, Math.max(0.001, (time - (lastFrame || time - 16)) / 1000));
      lastFrame = time;
      const idle = time - lastInput > 1500;

      if (idle) {
        const scan = coarsePointer && !prefersReducedMotion;
        const phase = time * 0.00055;
        const gazeX = scan ? Math.sin(phase) * 2.4 : 0;
        const gazeY = scan ? Math.cos(phase * 0.72) * 1.6 : 0;
        targets.leftX = gazeX;
        targets.rightX = gazeX;
        targets.leftY = gazeY;
        targets.rightY = gazeY;
        targets.x = 0;
        targets.y = 0;
      }

      if (idle && !wasIdle) {
        values.leftVx += (targets.leftX - values.leftX) * 0.18;
        values.rightVx += (targets.rightX - values.rightX) * 0.18;
      }
      wasIdle = idle;

      let next = spring(values.leftX, values.leftVx, targets.leftX, dt);
      values.leftX = next[0]; values.leftVx = next[1];
      next = spring(values.leftY, values.leftVy, targets.leftY, dt);
      values.leftY = next[0]; values.leftVy = next[1];
      next = spring(values.rightX, values.rightVx, targets.rightX, dt);
      values.rightX = next[0]; values.rightVx = next[1];
      next = spring(values.rightY, values.rightVy, targets.rightY, dt);
      values.rightY = next[0]; values.rightVy = next[1];
      next = spring(values.x, values.xVx, targets.x, dt);
      values.x = next[0]; values.xVx = next[1];
      next = spring(values.y, values.yVy, targets.y, dt);
      values.y = next[0]; values.yVy = next[1];

      leftEye.style.transform = `translate3d(${values.leftX}px, ${values.leftY}px, 0)`;
      rightEye.style.transform = `translate3d(${values.rightX}px, ${values.rightY}px, 0)`;

      const bounds = character.getBoundingClientRect();
      const dx = pointer.x - (bounds.left + bounds.width / 2);
      const dy = pointer.y - (bounds.top + bounds.height / 2);
      const nearCharacter = !prefersReducedMotion && Math.hypot(dx, dy) < 300;
      const scale = nearCharacter ? 1.03 : 1;
      const tilt = clamp(values.x * 0.55 - values.y * 0.35, -8, 8);
      character.style.transform =
        `translate3d(${values.x}px, ${values.y}px, 0) rotate(${tilt}deg) scale(${scale})`;

      const settled =
        Math.abs(targets.leftX - values.leftX) +
        Math.abs(targets.leftY - values.leftY) +
        Math.abs(targets.rightX - values.rightX) +
        Math.abs(targets.rightY - values.rightY) +
        Math.abs(targets.x - values.x) +
        Math.abs(targets.y - values.y);

      if ((coarsePointer && !prefersReducedMotion) || settled > 0.08 || performance.now() - lastInput < 1500) {
        frame = window.requestAnimationFrame(animate);
      } else {
        frame = 0;
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    if (coarsePointer && !prefersReducedMotion) frame = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
      if (frame) window.cancelAnimationFrame(frame);
      leftEye.style.transform = 'translate3d(0, 0, 0)';
      rightEye.style.transform = 'translate3d(0, 0, 0)';
      character.style.transform = '';
    };
  }, [isMobile, prefersReducedMotion]);

  useEffect(() => {
    const section = sectionRef.current;
    const paper = paperRef.current;
    const clouds = cloudsRef.current;
    const card = cardRef.current;
    const art = artRef.current;
    const scrollCue = scrollCueRef.current;
    if (!section || !paper || !clouds || !card || !art || !scrollCue) return;

    const context = gsap.context(() => {
      const transition = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      if (prefersReducedMotion) {
        transition
          .to(clouds, { opacity: 0, duration: 0.42, ease: 'none' }, 0)
          .to(paper, { opacity: 0, duration: 0.42, ease: 'none' }, 0)
          .to([card, art, scrollCue], { opacity: 0, duration: 0.36, ease: 'none' }, 0.02);
      } else {
        transition
          .to(clouds, { yPercent: 14, scale: 1.08, opacity: 0, duration: 0.42, ease: 'none' }, 0)
          .to(paper, { opacity: 0, duration: 0.38, ease: 'none' }, 0)
          .to(card, { y: -64, scale: 0.98, opacity: 0, duration: 0.34, ease: 'none' }, 0.04)
          .to(art, { y: -96, scale: 1.04, opacity: 0, duration: 0.36, ease: 'none' }, 0.02)
          .to(scrollCue, { y: 18, opacity: 0, duration: 0.24, ease: 'none' }, 0);
      }
    }, section);

    let active = true;
    if (document.fonts) {
      void document.fonts.ready.then(() => {
        if (active) ScrollTrigger.refresh();
      });
    }

    return () => {
      active = false;
      context.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <>
      <section
        ref={sectionRef}
        id="region-hero"
        className="section-shell hero-section"
        aria-labelledby="hero-title"
      >
        <div className="hero-section__backdrop" aria-hidden="true">
          <div ref={paperRef} className="hero-section__paper" />
          <div ref={cloudsRef} className="hero-section__clouds" />
        </div>
        <div className="section-inner hero-section__layout">
          <article ref={cardRef} className="manga-panel manga-panel--chamfer hero-card">
            <div className="hero-card__eyebrow">
              <span className="mono-label mono-label--accent">WANO // PORTFOLIO</span>
              <span className="tech-meta">01 / 07</span>
            </div>
            <div className="hero-card__rule" aria-hidden="true">
              <span />
              <i className="halftone-strip" />
            </div>
            <p className="hero-card__intro">I'm</p>
            <h1 id="hero-title" className="display-title hero-card__title">
              {PROFILE.name}
              <span>.</span>
            </h1>
            <p className="hero-card__description">{PROFILE.heroIntroLine2}</p>
            <div className="hero-card__actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => navigateToRegion('about')}
              >
                <span>EXPLORE FLOWER CAPITAL</span>
                <ArrowUpRight size={18} strokeWidth={2.4} />
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => navigateToRegion('projects')}
              >
                SEE MY WORK
              </button>
            </div>
            <button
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
          </article>

          <figure ref={artRef} className="hero-art" aria-label="Chibi character illustration">
            <div className="hero-art__float">
              <div ref={characterRef} className="hero-art__character">
                <img
                  className="hero-art__portrait"
                  src="/luffy-chibi-eyes-base.png"
                  alt="Chibi illustration wearing a straw hat and red clothing"
                  fetchPriority="high"
                  decoding="async"
                />
                <img
                  ref={leftEyeRef}
                  className="hero-art__eye"
                  src="/luffy-chibi-left-eye.png"
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  decoding="async"
                />
                <img
                  ref={rightEyeRef}
                  className="hero-art__eye"
                  src="/luffy-chibi-right-eye.png"
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  decoding="async"
                />
              </div>
            </div>
          </figure>
        </div>

        <div ref={scrollCueRef} className="hero-scroll-cue mono-label" aria-hidden="true">
          <ArrowDown size={16} color="var(--color-vermilion)" strokeWidth={2.5} />
          <span>SCROLL TO EXPLORE</span>
        </div>
      </section>

      {isBountyOpen ? (
        <Suspense fallback={null}>
          <BountyPosterReveal onClose={closeBountyPoster} />
        </Suspense>
      ) : null}
    </>
  );
};
