'use client';

import React, {useEffect, useState} from 'react';
import {SratoLogo} from './SratoLogo';

interface BrandPreloaderProps {
  onComplete?: () => void;
}

/**
 * Full-screen kinetic preloader powered by our exact hand-coded animated SratoLogo SVG.
 * Draws the S-path upward, plants & waves the crimson flag, stamps in RATO [me],
 * fills the tri-color progress bar, and lifts smoothly offscreen (~2.1s, skippable via click/Esc).
 */
export function BrandPreloader({onComplete}: BrandPreloaderProps) {
  const [phase, setPhase] = useState<'loading' | 'exiting' | 'done'>('loading');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPhase('done');
      onComplete?.();
      return;
    }

    const exitTimer = window.setTimeout(() => {
      setPhase('exiting');
    }, 1850);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 2380);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        window.clearTimeout(exitTimer);
        window.clearTimeout(doneTimer);
        setPhase('exiting');
        window.setTimeout(() => {
          setPhase('done');
          onComplete?.();
        }, 420);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onComplete]);

  if (phase === 'done') {
    return null;
  }

  const handleSkip = () => {
    if (phase === 'loading') {
      setPhase('exiting');
      window.setTimeout(() => {
        setPhase('done');
        onComplete?.();
      }, 420);
    }
  };

  return (
    <div
      role="status"
      aria-label="Loading SRATO me"
      onClick={handleSkip}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FEF4E4] cursor-pointer overflow-hidden ${
        phase === 'exiting' ? 'loader-exit pointer-events-none' : ''
      }`}
    >
      {/* Subtle warm radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[420px] h-[420px] rounded-full bg-[#F4B938]/22 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-[360px] h-[360px] rounded-full bg-[#F95A2C]/14 blur-3xl"
      />

      {/* Same exact hand-coded animated SratoLogo */}
      <div className="relative z-10 flex flex-col items-center px-6">
        <SratoLogo
          variant="full"
          tone="light"
          showTagline
          drawOnMount
          waveFlag
          className="w-[min(88vw,460px)] h-auto"
        />

        {/* Synced tri-color loading bar */}
        <div className="mt-7 w-[220px] sm:w-[280px] h-[3px] bg-[#0E1324]/10 overflow-hidden rounded-full">
          <div className="loader-bar-fill w-full h-full bg-gradient-to-r from-[#0E1324] via-[#D9232E] to-[#F4B938]" />
        </div>
      </div>

      {/* Bottom brand accent stripe */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F95A2C] via-[#D9232E] to-[#F4B938]"
      />
    </div>
  );
}
