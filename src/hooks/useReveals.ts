import { useEffect } from 'react';
import { gsap, ScrollTrigger, SplitText, reducedMotion } from '../lib/motion';

/*
 * Declarative scroll animations, set up once the loader has finished:
 *   data-reveal="lines"  masked line-by-line rise
 *   data-reveal="words"  words brighten as you read (scrubbed)
 *   data-reveal="up"     fade + rise
 *   data-count           number counts up
 *   data-draw            rule draws in from the left
 *   data-clip            section opens from an inset card to full bleed
 *   data-rail            vertical progress line (scrubbed)
 */
export default function useReveals(ready: boolean) {
  useEffect(() => {
    if (!ready) return;
    if (reducedMotion()) {
      ScrollTrigger.refresh();
      return;
    }

    const ctx = gsap.context(() => {
      const each = (sel: string, fn: (el: HTMLElement) => void) => gsap.utils.toArray<HTMLElement>(sel).forEach(fn);

      each('[data-reveal="lines"]', (el) => {
        SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, { yPercent: 110, stagger: 0.09, duration: 1.3, scrollTrigger: { trigger: el, start: 'top 88%' } }),
        });
      });

      each('[data-reveal="words"]', (el) => {
        SplitText.create(el, {
          type: 'words',
          autoSplit: true,
          onSplit: (self) =>
            gsap.fromTo(
              self.words,
              { opacity: 0.18 },
              { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 55%', scrub: true } },
            ),
        });
      });

      each('[data-reveal="up"]', (el) =>
        gsap.from(el, { y: 48, opacity: 0, duration: 1.2, scrollTrigger: { trigger: el, start: 'top 92%' } }),
      );

      each('[data-count]', (el) =>
        gsap.from(el, { textContent: 0, snap: { textContent: 1 }, duration: 2.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }),
      );

      each('[data-draw]', (el) =>
        gsap.from(el, { scaleX: 0, duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 94%' } }),
      );

      each('[data-clip]', (el) =>
        gsap.fromTo(
          el,
          { clipPath: 'inset(0% 4% 0% 4% round 32px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 25%', scrub: true } },
        ),
      );

      each('[data-rail]', (el) =>
        gsap.from(el, { scaleY: 0, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top 65%', end: 'bottom 65%', scrub: true } }),
      );
    });

    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [ready]);
}
