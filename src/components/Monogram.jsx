import React from 'react';

export function Monogram({ size = 36, color = 'currentColor', className = '' }) {
  const height = Math.round(size * 1.12);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 40 45"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Marlow Atelier Monogram"
    >
      {/* Intertwined architectural double-line M & A monogram */}
      <path
        d="M5 35V10L16.5 27.5L28 10V35"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 35V15.5L16.5 27.5L24.5 15.5V35"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 36L25.5 9L35.5 36"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.5 27.5H31.5"
        stroke={color}
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <circle cx="16.5" cy="9.5" r="1.4" stroke={color} strokeWidth="1.2" />
    </svg>
  );
}
