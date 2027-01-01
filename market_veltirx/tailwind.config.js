/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        brand: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#6d4aff',
          700: '#5b35f5',
          800: '#4c1d95',
          900: '#2e1065',
        },
      },
      boxShadow: {
        hero: '0 16px 48px -20px rgba(109, 74, 255, 0.25)',
        card: '0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 16px rgba(15, 23, 42, 0.03)',
        'card-hover':
          '0 12px 32px -8px rgba(109, 74, 255, 0.14), 0 4px 12px rgba(15, 23, 42, 0.05)',
      },
    },
  },
  plugins: [],
};
