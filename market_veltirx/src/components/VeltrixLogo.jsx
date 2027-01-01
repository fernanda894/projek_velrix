import React from 'react';

export function VeltrixMark({ className = 'w-7 h-7' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="vMarketGrad" x1="4" y1="6" x2="36" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6D4AFF" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <path d="M5 8.5H13.4L20 25.8L26.6 8.5H35L23.4 34H16.6L5 8.5Z" fill="url(#vMarketGrad)" />
      <path d="M16.6 34L20 25.8L23.4 34H16.6Z" fill="#C4B5FD" />
    </svg>
  );
}

export default function VeltrixLogo({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <VeltrixMark className="w-7 h-7 shrink-0" />
      <span className="font-display text-[17px] font-bold tracking-[-0.02em] text-slate-900">
        Veltrix{!compact && <span className="font-semibold text-slate-900"> Market</span>}
      </span>
    </span>
  );
}
