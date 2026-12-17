import React, { useId } from 'react';

export function FlagID({ size = 20 }) {
  const clipId = useId();
  const height = Math.round((size * 14) / 20);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 20 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="flag-svg"
      aria-hidden="true"
    >
      <clipPath id={clipId}>
        <rect width="20" height="14" rx="2.5" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <rect width="20" height="7" fill="#CE1126" />
        <rect y="7" width="20" height="7" fill="#FFFFFF" />
      </g>
      <rect
        x="0.35"
        y="0.35"
        width="19.3"
        height="13.3"
        rx="2.2"
        stroke="rgba(0,0,0,0.18)"
        strokeWidth="0.7"
      />
    </svg>
  );
}

export function FlagEN({ size = 20 }) {
  const clipId = useId();
  const height = Math.round((size * 14) / 20);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 20 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="flag-svg"
      aria-hidden="true"
    >
      <clipPath id={clipId}>
        <rect width="20" height="14" rx="2.5" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <rect width="20" height="14" fill="#012169" />
        <path d="M0 0L20 14M20 0L0 14" stroke="#FFFFFF" strokeWidth="2.6" />
        <path d="M0 0L20 14M20 0L0 14" stroke="#C8102E" strokeWidth="1.3" />
        <path d="M10 0V14M0 7H20" stroke="#FFFFFF" strokeWidth="4" />
        <path d="M10 0V14M0 7H20" stroke="#C8102E" strokeWidth="2.2" />
      </g>
      <rect
        x="0.35"
        y="0.35"
        width="19.3"
        height="13.3"
        rx="2.2"
        stroke="rgba(0,0,0,0.18)"
        strokeWidth="0.7"
      />
    </svg>
  );
}
