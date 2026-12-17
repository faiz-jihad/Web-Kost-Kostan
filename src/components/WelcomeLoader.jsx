import React, { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/useMotion';
import { BrandMark } from './BrandMark';

const LETTERS = 'KOST H ROYANI'.split('');

/**
 * Editorial welcome curtain with letter-by-letter typographic animation
 * for both the wordmark and tagline, then signals hero reveal on exit.
 */
export function WelcomeLoader({ t, onStartExit }) {
  const reducedMotion = usePrefersReducedMotion();
  const [phase, setPhase] = useState(() => (reducedMotion ? 'done' : 'entering'));

  useEffect(() => {
    if (reducedMotion) {
      setPhase('done');
      if (onStartExit) onStartExit();
      return;
    }

    const exitTimer = window.setTimeout(() => {
      setPhase('exiting');
      if (onStartExit) onStartExit();
    }, 1350);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 2050);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [reducedMotion, onStartExit]);

  if (phase === 'done') return null;

  const taglineChars = Array.from(t.welcome.tagline);

  return (
    <div
      className={`welcome-loader${phase === 'exiting' ? ' is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={t.welcome.ariaLabel}
    >
      <div className="welcome-inner">
        <div className="welcome-mark">
          <BrandMark size={54} tone="auto" />
        </div>

        <div className="welcome-wordmark" aria-hidden="true">
          {LETTERS.map((char, index) => (
            <span
              key={index}
              className="welcome-char"
              style={{ '--char-i': index }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </div>

        <div className="welcome-rule" aria-hidden="true" />

        <p className="welcome-tagline" aria-hidden="true">
          {taglineChars.map((char, index) => (
            <span
              key={index}
              className="welcome-sub-char"
              style={{ '--sub-i': index }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </p>
      </div>

      <div className="welcome-progress-line" aria-hidden="true" />
    </div>
  );
}
