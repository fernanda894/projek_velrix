import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'system-ui', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        canvas: {
          DEFAULT: '#0B0B0A',
          raised: '#121210',
          elevated: '#1A1917',
        },
        bone: {
          DEFAULT: '#F2EFE9',
          muted: '#9B968D',
          dim: '#635F57',
        },
        titanium: {
          DEFAULT: '#D6C7B2',
          soft: '#A79B8A',
        },
        signal: {
          DEFAULT: '#E0522D',
          hover: '#F0643E',
        },
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
        editorial: 'cubic-bezier(0.76, 0, 0.24, 1)',
      },
      transitionDuration: {
        400: '400ms',
      },
    },
  },
  plugins: [typography],
};
