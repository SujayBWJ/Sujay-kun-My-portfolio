# Sujay Bharadwaj — Wano Country Interactive Developer Portfolio

An interactive 3D developer portfolio for **Sujay Bharadwaj** (Backend-focused Developer & Builder), built with React 19, TypeScript, Three.js / React Three Fiber, GSAP ScrollTrigger, Lenis, Framer Motion, and Zustand.

> **Disclaimer:** Unofficial *One Piece* fan tribute. Not affiliated with or endorsed by Eiichiro Oda, Shueisha, or Toei Animation.

---

## Core Experience

- **2D-to-3D Map Exploration**: Begins with a top-down, Japanese ink-illustrated map of Wano Country showing all 8 canonical regions (`Kibi`, `Flower Capital`, `Ebisu Town`, `Ringo`, `Kuri`, `Udon`, `Hakumai`, and `Onigashima`), transforming smoothly into a cel-shaded 3D world as visitors scroll or select destinations.
- **Persistent Geographical Navigation**: Floating bottom region index bar, left-edge scroll progress indicator, and a live geographical minimap.
- **Modular Portfolio Data**: All personal details, projects, experience milestones, skills, engineering process, achievements, and current focus live in `src/data/`.

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **3D & Shaders**: Three.js, `@react-three/fiber`, `@react-three/drei` (custom GPU terrain morph + cel-shaded procedural textures)
- **Motion & Scroll**: GSAP + ScrollTrigger, Lenis, Framer Motion
- **State & Icons**: Zustand, Lucide React

## Local Development

### Prerequisites

- Node.js 20+ and npm

### Setup & Run

```bash
npm install
npm run dev
```

### Production Build & Type Check

```bash
npx tsc --noEmit
npm run build
npm run preview
```

## Project Structure

```text
src/
├── data/           # Editable portfolio content & Wano region camera keyframes
├── hooks/          # Lenis + GSAP ScrollTrigger sync & viewport listeners
├── store/          # Zustand store & 60fps mutable scroll state
├── styles/         # Design tokens & angular manga-inspired CSS
└── components/
    ├── navigation/ # TopBar, BottomNav, WanoMinimap
    ├── sections/   # Hero, About, Projects, Experience, Skills, Process, Achievements, Currently, Contact
    ├── three/      # 2D Wano map generator, GPU terrain morph, cel-shaded landmarks, Luffy & particles
    └── ui/         # SectionHeading, ScrollProgressBar
```
