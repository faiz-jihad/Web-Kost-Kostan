import React from 'react';

/**
 * Vector emblem faithful to the official Kost H Royani logo:
 * House gable integrated with the letter "H", right-side chimney,
 * 2x2 window panes, and curved ground arc underneath.
 */
export function BrandMark({ className = '', tone = 'auto', size = 38 }) {
  const isColor = tone === 'brand';
  const mainColor = isColor ? '#0f2544' : 'currentColor';
  const accentColor = isColor ? '#e48426' : '#baa184';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Chimney */}
      <rect x="76" y="18" width="11" height="22" rx="2" fill={accentColor} />

      {/* Roof & H-frame house */}
      <path
        d="M16 52L60 18L104 52V62L88 50V84H76V69H44V84H32V50L16 62V52ZM44 41V58H76V41L60 29L44 41Z"
        fill={mainColor}
      />

      {/* 2x2 Window panes */}
      <rect x="52.5" y="38.5" width="6.5" height="6.5" rx="1" fill={accentColor} />
      <rect x="61" y="38.5" width="6.5" height="6.5" rx="1" fill={accentColor} />
      <rect x="52.5" y="47" width="6.5" height="6.5" rx="1" fill={accentColor} />
      <rect x="61" y="47" width="6.5" height="6.5" rx="1" fill={accentColor} />

      {/* Curved ground arc */}
      <path
        d="M14 97C39 81 81 81 106 97C81 88.5 39 88.5 14 97Z"
        fill={accentColor}
      />
    </svg>
  );
}

