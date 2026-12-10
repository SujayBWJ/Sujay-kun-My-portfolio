import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { BOUNTY_POSTER } from '../../data/bountyPoster';
import './bounty-poster.css';

interface BountyPosterRevealProps {
  onClose: () => void;
}

export const BountyPosterReveal: React.FC<BountyPosterRevealProps> = ({ onClose }) => {
  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const [isClosing, setIsClosing] = useState(false);

  const requestClose = useCallback(() => {
    if (closeTimerRef.current !== null) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onClose();
      return;
    }

    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      onClose();
    }, 220);
  }, [onClose]);

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const previousScrollLocked = body.dataset.scrollLocked;
    const appRoot = document.getElementById('root');
    const previousAppRootInert = appRoot?.inert;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    root.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    body.dataset.scrollLocked = 'true';
    if (appRoot) appRoot.inert = true;
    window.dispatchEvent(new Event('portfolio:modal-open'));
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        requestClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (focusable.length === 1) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
      if (previousScrollLocked === undefined) {
        delete body.dataset.scrollLocked;
      } else {
        body.dataset.scrollLocked = previousScrollLocked;
      }
      if (appRoot && previousAppRootInert !== undefined) appRoot.inert = previousAppRootInert;
      window.dispatchEvent(new Event('portfolio:modal-close'));
      previousFocus?.focus();
    };
  }, [requestClose]);

  const bountyAmount = new Intl.NumberFormat('en-US').format(BOUNTY_POSTER.amount);

  return createPortal(
    <div
      className={isClosing ? 'bounty-overlay bounty-overlay--closing' : 'bounty-overlay'}
      onClick={(event) => {
        const target = event.target;
        if (
          !(target instanceof Element) ||
          (!target.closest('.bounty-poster') && !target.closest('.bounty-reveal__close'))
        ) {
          requestClose();
        }
      }}
    >
      <section
        ref={dialogRef}
        className="bounty-reveal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bounty-poster-title"
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="bounty-reveal__close"
          aria-label="Close bounty poster"
          onClick={requestClose}
        >
          <X size={20} strokeWidth={2.2} />
        </button>

        <article className="bounty-poster">
          <div className="bounty-poster__sheet">
            <header className="bounty-poster__header">
              <h2 className="bounty-poster__wanted" id="bounty-poster-title">WANTED</h2>
              <p className="bounty-poster__status">DEAD OR ALIVE</p>
            </header>

            <div className="bounty-poster__portrait-frame">
              <img
                className="bounty-poster__portrait"
                src={BOUNTY_POSTER.portraitSrc}
                alt="Illustrated portrait of Sujay in ink and halftone"
                decoding="async"
              />
            </div>

            <p className="bounty-poster__name">{BOUNTY_POSTER.name}</p>
            <p className="bounty-poster__amount">
              <span>{BOUNTY_POSTER.currency}</span>
              <span>{bountyAmount}</span>
            </p>
          </div>
        </article>
      </section>
    </div>,
    document.body
  );
};
