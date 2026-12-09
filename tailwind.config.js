/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      screens: {
        // Pinned horizontal case studies; keep in sync with HSCROLL in src/components/Projects.tsx
        hscroll: { raw: '(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)' },
      },
      fontFamily: {
        sans: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        // ink/paper are CSS variables so dark mode can swap them per section (see index.css)
        ink: { DEFAULT: 'rgb(var(--ink) / <alpha-value>)', 2: '#171714' },
        paper: 'rgb(var(--paper) / <alpha-value>)',
        signal: '#FF5A1F',
        pass: '#C6F24E',
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
