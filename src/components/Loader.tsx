import { useEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../lib/motion';

const SUITES = ['about.spec', 'experience.spec', 'skills.spec', 'work.spec', 'contact.spec'];

// Opening "test run": counts to 100 while fonts load, then lifts away.
export default function Loader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let alive = true;
    if (reducedMotion()) {
      document.fonts.ready.then(() => {
        if (!alive) return;
        root.current!.style.display = 'none';
        onDone();
      });
      return () => {
        alive = false;
      };
    }

    const ctx = gsap.context(() => {
      const state = { n: 0 };
      const tl = gsap.timeline({ paused: true });
      tl.to(state, {
        n: 100,
        duration: 1.5,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (count.current) count.current.textContent = String(Math.round(state.n)).padStart(3, '0');
        },
      })
        .from('[data-suite]', { autoAlpha: 0, x: -12, stagger: 0.22, duration: 0.5, ease: 'power2.out' }, 0.1)
        .fromTo('[data-status]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, '-=0.2')
        .to(root.current, { yPercent: -100, duration: 1, ease: 'expo.inOut', onStart: onDone }, '+=0.15')
        .set(root.current, { display: 'none' });

      document.fonts.ready.then(() => {
        if (alive) tl.play();
      });
    }, root);

    return () => {
      alive = false;
      ctx.revert();
    };
    // onDone is stable for the lifetime of the loader
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-[var(--gutter)] text-paper"
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="label flex justify-between text-paper/60">
        <span>$ npx playwright test portfolio</span>
        <span className="hidden sm:inline">Ahmedabad, IN</span>
      </div>
      <ul className="label space-y-2 text-paper/70" aria-hidden>
        {SUITES.map((s) => (
          <li key={s} data-suite>
            <span className="text-pass">✓</span> {s}
          </li>
        ))}
        <li data-status className="text-pass">
          5 passed
        </li>
      </ul>
      <div className="flex items-end justify-between">
        <span className="label text-paper/60">Running suite</span>
        <span ref={count} className="display text-[26vw] leading-none tabular-nums sm:text-[14vw]" aria-hidden>
          000
        </span>
      </div>
    </div>
  );
}
