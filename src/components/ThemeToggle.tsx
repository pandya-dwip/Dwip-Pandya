import { useState } from 'react';
import { flushSync } from 'react-dom';
import { reducedMotion } from '../lib/motion';

// Default theme alternates dark/light sections; "dark" makes every section dark.
export default function ThemeToggle({ className = '' }: { className?: string }) {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = !dark;
    const apply = () => {
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem('theme', next ? 'dark' : 'default');
      } catch {
        /* storage blocked: theme still applies for this visit */
      }
      flushSync(() => setDark(next));
    };

    if (!document.startViewTransition || reducedMotion()) {
      apply();
      return;
    }
    // Grow a circle from the toggle (or its centre when activated by keyboard).
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || r.left + r.width / 2;
    const y = e.clientY || r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 750, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    });
  };

  return (
    <button
      onClick={toggle}
      aria-pressed={dark}
      aria-label="Dark mode"
      className={`label flex items-center gap-2 py-2 ${className}`}
    >
      <span className="relative h-4 w-7 rounded-full border border-current" aria-hidden>
        <span
          className={`absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-current transition-[left] duration-500 ease-expo ${
            dark ? 'left-[15px]' : 'left-[3px]'
          }`}
        />
      </span>
      Dark
    </button>
  );
}
