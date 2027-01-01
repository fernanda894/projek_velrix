import React from 'react';

/**
 * Custom Geometric V Monogram SVG — terinspirasi dari potongan tajam logam logo VELTRIX STUDIO.
 */
export function VMonogram({ className = 'w-7 h-7', showFrame = false }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {showFrame && (
        <rect
          x="1"
          y="1"
          width="46"
          height="46"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />
      )}
      <defs>
        <linearGradient id="veltrixVGrad" x1="6" y1="8" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#D4D4D8" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <path d="M7 11H15.8L24 31.8L32.2 11H41L27.4 40H20.6L7 11Z" fill="url(#veltrixVGrad)" />
      <path d="M20.6 40L24 31.8L27.4 40H20.6Z" fill="#C4B5FD" fillOpacity="0.65" />
    </svg>
  );
}

/**
 * Geometric 4-point Star / V divider untuk Marquee & elemen editorial.
 */
export function GeometricDivider({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z"
        fill="currentColor"
      />
    </svg>
  );
}
