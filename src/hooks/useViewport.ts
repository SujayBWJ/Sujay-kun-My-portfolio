import { useEffect } from 'react';
import { useScrollStore } from '../store/useScrollStore';

export function useEnvironmentListeners() {
  const setViewportFlags = useScrollStore((s) => s.setViewportFlags);
  const setTabVisible = useScrollStore((s) => s.setTabVisible);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateFlags = () => {
      setViewportFlags(window.innerWidth < 768, motionQuery.matches);
    };

    const handleVisibility = () => {
      setTabVisible(document.visibilityState === 'visible');
    };

    updateFlags();
    handleVisibility();

    window.addEventListener('resize', updateFlags, { passive: true });
    motionQuery.addEventListener('change', updateFlags);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('resize', updateFlags);
      motionQuery.removeEventListener('change', updateFlags);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [setViewportFlags, setTabVisible]);
}
