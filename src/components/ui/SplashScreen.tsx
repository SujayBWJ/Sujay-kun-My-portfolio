import React, { useEffect, useState } from 'react';

import loadingVideoUrl from '../../../resources/loading animation.mp4';

const VIDEO_SRC = loadingVideoUrl;

export const SplashScreen: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timeout = window.setTimeout(() => setVisible(false), reducedMotion ? 250 : 4200);
    return () => window.clearTimeout(timeout);
  }, []);

  if (!visible) return null;

  return (
    <div className="splash-screen" role="status" aria-live="polite">
      {!videoFailed ? (
        <video
          className="splash-screen__video"
          src={VIDEO_SRC}
          autoPlay
          muted
          playsInline
          onEnded={() => setVisible(false)}
          onError={() => setVideoFailed(true)}
          aria-hidden="true"
        />
      ) : (
        <div className="splash-screen__mark" aria-hidden="true">和</div>
      )}
      <div className="splash-screen__label">ENTERING WANO // {videoFailed ? 'READY' : 'LOADING'}</div>
      <button type="button" className="splash-screen__skip" onClick={() => setVisible(false)}>
        SKIP
      </button>
    </div>
  );
};
