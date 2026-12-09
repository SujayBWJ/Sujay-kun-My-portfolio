import React, { Component, Suspense, lazy, type ReactNode } from 'react';
import { SplashScreen } from './components/ui/SplashScreen';
import { useEnvironmentListeners } from './hooks/useViewport';
import { useLenisScrollTrigger } from './hooks/useLenisScrollTrigger';
import { ScrollProgressBar } from './components/ui/ScrollProgressBar';
import { TopBar } from './components/navigation/TopBar';
import { BottomNav } from './components/navigation/BottomNav';
import { WanoMinimap } from './components/navigation/WanoMinimap';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { CurrentlySection } from './components/sections/CurrentlySection';
import { ContactSection } from './components/sections/ContactSection';

const WanoCanvas = lazy(() =>
  import('./components/three/WanoCanvas').then((m) => ({ default: m.WanoCanvas }))
);

interface CanvasBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<{ children: ReactNode }, CanvasBoundaryState> {
  state: CanvasBoundaryState = { hasError: false };

  static getDerivedStateFromError(): CanvasBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="wano-canvas-layer"
          aria-hidden="true"
          style={{ backgroundColor: 'var(--color-bg)' }}
        />
      );
    }
    return this.props.children;
  }
}

export const App: React.FC = () => {
  useEnvironmentListeners();
  useLenisScrollTrigger();

  return (
    <>
      <SplashScreen />
      <CanvasErrorBoundary>
        <Suspense
          fallback={
            <div
              className="wano-canvas-layer"
              aria-hidden="true"
              style={{ backgroundColor: '#E9E4DB' }}
            />
          }
        >
          <WanoCanvas />
        </Suspense>
      </CanvasErrorBoundary>

      <ScrollProgressBar />
      <TopBar />
      <WanoMinimap />

      <main className="portfolio-scroll-root">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <ProcessSection />
        <AchievementsSection />
        <CurrentlySection />
        <ContactSection />
      </main>

      <BottomNav />
    </>
  );
};

export default App;
