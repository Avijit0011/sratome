import React from 'react';

export interface SratoLogoProps {
  /** 'full' = S-flag + RATO [me] + optional tagline; 'symbol' = standalone winding S-path & waving crimson flag */
  variant?: 'full' | 'symbol';
  /** 'light' for cream/white backgrounds, 'dark' for deep ink backgrounds, 'gold' for marigold backgrounds */
  tone?: 'light' | 'dark' | 'gold';
  /** Show the spaced tagline "WEBSITES, APPS, AI AND GROWTH" underneath (only for variant='full') */
  showTagline?: boolean;
  /** Play the full draw-in entrance choreography on mount (used in Preloader, Hero, and Header intro) */
  drawOnMount?: boolean;
  /** Keep the crimson flag continuously waving smoothly */
  waveFlag?: boolean;
  className?: string;
}

/**
 * Hand-coded, infinitely scalable animated SVG logo for SRATO me.
 * Single unified logo mark used identically across the Preloader, Header, Hero,
 * Inner Pages, Footer, 404 Page, and downloadable brochure.
 */
export function SratoLogo({
  variant = 'full',
  tone = 'light',
  showTagline = false,
  drawOnMount = false,
  waveFlag = true,
  className = '',
}: SratoLogoProps) {
  const pathColor = tone === 'dark' ? '#FEF4E4' : '#14171F';
  const inkColor = tone === 'dark' ? '#FEF4E4' : '#0E1324';
  const redMain = tone === 'gold' ? '#B91C1C' : '#D9232E';
  const flagRed = tone === 'gold' ? '#B8291C' : '#C92A22';
  const meBoxBg = tone === 'gold' ? '#0E1324' : '#DC303B';
  const meTextColor = '#FEF4E4';
  const taglineColor =
    tone === 'dark' ? 'rgba(254,244,228,0.72)' : tone === 'gold' ? 'rgba(14,19,36,0.78)' : '#4F5666';

  const waveClass = waveFlag
    ? drawOnMount
      ? 'srato-flag-wave-delayed'
      : 'srato-flag-wave'
    : '';

  // Standalone S-path & waving crimson flag symbol
  if (variant === 'symbol') {
    return (
      <svg
        viewBox="0 0 84 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="SRATO me S-path and waving crimson flag logo"
        className={`srato-logo-mark ${className}`}
      >
        {/* Subtle textured grain filter giving organic print warmth */}
        <path
          d="M17 85C28 84 36 80 42 74C49 67 48 58 37 52C26 46 18 42 20 35C22 29 31 27 38 25"
          stroke={pathColor}
          strokeWidth="9.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={drawOnMount ? 'srato-path-draw' : ''}
        />
        {/* Tapered accent inner highlight matching the organic winding road */}
        <path
          d="M18 84.5C28.5 83.2 35.8 79.5 41.2 74C47.5 67.5 46.5 59 36.8 53.5"
          stroke={tone === 'dark' ? '#F4B938' : '#3C3526'}
          strokeOpacity={tone === 'dark' ? 0.35 : 0.45}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="1 5"
          className={drawOnMount ? 'srato-path-draw' : ''}
        />
        {/* Flagpole rising cleanly from summit of S path */}
        <line
          x1="38"
          y1="27"
          x2="38"
          y2="6"
          stroke={pathColor}
          strokeWidth="3.6"
          strokeLinecap="round"
          className={drawOnMount ? 'srato-pole-rise' : ''}
        />
        {/* Waving crimson flag */}
        <g className={drawOnMount ? 'srato-flag-pop' : ''}>
          <path
            d="M39.5 7.5C47 5.2 52.5 8.5 59 8.8C63.5 9 67.5 8 71.5 6.4C68.5 13 65 17.5 59 19.6C52.5 22 47 20.5 39.5 18.8V7.5Z"
            fill={flagRed}
            className={waveClass}
          />
        </g>
      </svg>
    );
  }

  // Unified full horizontal SRATO me logo with S-flag directly forming the "S"
  return (
    <svg
      viewBox={showTagline ? '0 0 382 146' : '0 0 382 110'}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="SRATO me — Websites, Apps, AI and Growth"
      className={`srato-logo-mark ${className}`}
    >
      {/* Left S-path & waving crimson flag forming the iconic "S" */}
      <g transform="translate(8, 2)">
        <path
          d="M17 94C31 92 43 87 49 80C57 71 54 61 41 55C28 49 20 44 22 36C24 30 33 28 40 26"
          stroke={pathColor}
          strokeWidth="10.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={drawOnMount ? 'srato-path-draw' : ''}
        />
        {/* Subtle textured speckles along the road */}
        <path
          d="M18 93.2C30.5 91.5 41.8 86.8 47.6 80.2C54.2 72.2 52.4 63.2 41 57"
          stroke={tone === 'dark' ? '#F4B938' : '#574B30'}
          strokeOpacity={tone === 'dark' ? 0.35 : 0.45}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="1 5.5"
          className={drawOnMount ? 'srato-path-draw' : ''}
        />
        {/* Flagpole */}
        <line
          x1="40"
          y1="28"
          x2="40"
          y2="7"
          stroke={pathColor}
          strokeWidth="3.8"
          strokeLinecap="round"
          className={drawOnMount ? 'srato-pole-rise' : ''}
        />
        {/* Waving crimson flag */}
        <g className={drawOnMount ? 'srato-flag-pop' : ''}>
          <path
            d="M41.5 8.5C49.5 6 55.5 9.5 62.5 9.8C67 10 71 9 75.5 7.2C72.2 14.2 68.5 18.8 62.2 21.2C55.5 23.6 49.5 22 41.5 20V8.5Z"
            fill={flagRed}
            className={waveClass}
          />
        </g>
      </g>

      {/* Geometric connected "RA" in signature crimson red */}
      <g className={drawOnMount ? 'srato-word-enter' : ''}>
        {/* R */}
        <path
          d="M78 52H112C119 52 123 56 123 62.5C123 68 119.5 71.8 114 72.8L127 89H110L98.5 74H91.5V89H78V52ZM91.5 60.5V65.8H106.5C108.6 65.8 109.8 64.7 109.8 63.1C109.8 61.5 108.6 60.5 106.5 60.5H91.5Z"
          fill={redMain}
        />
        {/* Connected A chevron */}
        <path
          d="M119 89L143.5 52H158.5L183 89H167.2L151 64.5L134.8 89H119Z"
          fill={redMain}
        />
        {/* Crisp "T" in deep ink navy */}
        <path d="M180 52H223V62.5H208.5V89H194.5V62.5H180V52Z" fill={inkColor} />
        {/* Hollow geometric square "O" in deep ink navy */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M230 52H272V89H230V52ZM243.5 62.2V78.8H258.5V62.2H243.5Z"
          fill={inkColor}
        />
      </g>

      {/* Bold crimson stamp box holding lowercase "me" */}
      <g className={drawOnMount ? 'srato-me-stamp' : ''}>
        <rect x="282" y="34" width="90" height="72" rx="3" fill={meBoxBg} />
        <text
          x="327"
          y="80"
          textAnchor="middle"
          fill={meTextColor}
          fontFamily="Space Grotesk, sans-serif"
          fontSize="41"
          fontWeight="700"
          letterSpacing="-0.06em"
        >
          me
        </text>
      </g>

      {/* Optional spaced tagline beneath */}
      {showTagline && (
        <text
          x="191"
          y="134"
          textAnchor="middle"
          fill={taglineColor}
          fontFamily="DM Sans, sans-serif"
          fontSize="14"
          fontWeight="500"
          letterSpacing="0.22em"
          className={drawOnMount ? 'srato-tagline-enter' : ''}
        >
          WEBSITES, APPS, AI AND GROWTH
        </text>
      )}
    </svg>
  );
}
