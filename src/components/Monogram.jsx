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
      aria-label="Zelda Monogram"
    >
      {/* Intertwined architectural double-line Zelda Z monogram */}
      <path
        d="M7 10H33L11 35H33"
        stroke={color}
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 13.5H27.5L7 35H29.5"
        stroke={color}
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Architectural diamond & flared serif terminals */}
      <path
        d="M20 4.5L23.2 7.7L20 10.9L16.8 7.7Z"
        stroke={color}
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M15 22.5H25"
        stroke={color}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}
