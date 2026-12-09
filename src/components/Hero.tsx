import { useEffect, useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { profile } from '../data/content';
import { gsap, finePointer, reducedMotion, scrollToId } from '../lib/motion';
import useGsap from '../hooks/useGsap';
import useMagnetic from '../hooks/useMagnetic';
import LocalTime from './LocalTime';

const ASSERTION = "await expect(release).toBeReliable();";

const chars = (word: string) =>
  word.split('').map((c, i) => (
    <span key={i} className="hero-char" data-char>
      {c}
    </span>
  ));

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLSpanElement>(null);
  const intro = useRef<gsap.core.Timeline | null>(null);
  const workBtn = useMagnetic<HTMLAnchorElement>();
  const contactBtn = useMagnetic<HTMLAnchorElement>();

  // Intro: letters start "failing" (scattered), the assertion types, then everything snaps into place.
  useGsap(
    root,
    () => {
      if (reducedMotion()) return;
      const letters = gsap.utils.toArray<HTMLElement>('[data-char]');
      const typed = gsap.utils.toArray<HTMLElement>('[data-typed]');
      const tl = gsap.timeline({ paused: true });

      gsap.set(letters, {
        yPercent: () => gsap.utils.random(-45, 45),
        rotate: () => gsap.utils.random(-14, 14),
        color: (i: number) => (i % 3 === 1 ? '#FF5A1F' : '#ECEAE3'),
        autoAlpha: 0,
      });
      gsap.set(typed, { autoAlpha: 0 });
      gsap.set('[data-pass]', { autoAlpha: 0, x: -10 });
      gsap.set('[data-hero-fade]', { autoAlpha: 0, y: 24 });

      tl.to(letters, { autoAlpha: 1, duration: 0.25, stagger: { each: 0.03, from: 'random' } })
        .to(typed, { autoAlpha: 1, duration: 0.01, stagger: 0.028 }, 0.2)
        .to(letters, { yPercent: 0, rotate: 0, color: '#ECEAE3', duration: 1.1, stagger: 0.035, ease: 'expo.out' })
        .to('[data-pass]', { autoAlpha: 1, x: 0, duration: 0.6 }, '-=0.7')
        .to('[data-hero-fade]', { autoAlpha: 1, y: 0, stagger: 0.08, duration: 1 }, '-=0.8')
        .add(() => {
          gsap.set(letters, { clearProps: 'color' });
        });

      // Scroll-out: name lines drift apart and fade as About slides over.
      gsap.to('[data-line="1"]', { xPercent: -8, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('[data-line="2"]', { xPercent: 6, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('[data-hero-inner]', { yPercent: 18, opacity: 0.25, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });

      intro.current = tl;
    },
    [],
  );

  useEffect(() => {
    if (!ready) return;
    intro.current?.play();
  }, [ready]);

  // Playwright-style element picker over anything marked data-locator.
  useEffect(() => {
    const section = root.current!;
    if (!finePointer() || reducedMotion()) return;
    const b = box.current!;
    let current: Element | null = null;

    const move = (e: PointerEvent) => {
      const target = (e.target as Element).closest<HTMLElement>('[data-locator]');
      if (target === current) return;
      current = target;
      if (!target) {
        gsap.to(b, { autoAlpha: 0, duration: 0.25 });
        return;
      }
      const s = section.getBoundingClientRect();
      const r = target.getBoundingClientRect();
      if (tag.current) tag.current.textContent = target.dataset.locator!;
      gsap.to(b, {
        autoAlpha: 1,
        x: r.left - s.left - 6,
        y: r.top - s.top - 6,
        width: r.width + 12,
        height: r.height + 12,
        duration: 0.45,
        ease: 'expo.out',
      });
    };
    const leave = () => {
      current = null;
      gsap.to(b, { autoAlpha: 0, duration: 0.25 });
    };
    section.addEventListener('pointermove', move);
    section.addEventListener('pointerleave', leave);
    return () => {
      section.removeEventListener('pointermove', move);
      section.removeEventListener('pointerleave', leave);
    };
  }, []);

  const jump = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <section ref={root} id="home" aria-label="Introduction" className="relative overflow-hidden bg-ink">
      <div data-hero-inner className="gutter relative flex min-h-[100svh] flex-col pt-28 sm:pt-32">
        {/* Meta row */}
        <div className="order-1 grid grid-cols-2 gap-y-6 border-t border-paper/15 pt-4 text-paper/70 md:grid-cols-12 lg:order-none">
          <p data-hero-fade className="label hidden md:col-span-3 md:block">
            Portfolio <span className="text-paper/40">/ {new Date().getFullYear()}</span>
          </p>
          <ul data-hero-fade className="label col-span-2 space-y-1 md:col-span-4" data-locator="getByRole('list', { name: 'Roles' })" aria-label="Roles">
            {profile.roles.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <p data-hero-fade className="label col-span-1 md:col-span-3">
            {profile.location}
            <br />
            <span className="text-paper/40">
              <LocalTime />
            </span>
          </p>
          <p data-hero-fade className="label col-span-1 flex items-start justify-end gap-2 md:col-span-2" data-locator="getByTestId('availability')">
            <span className="relative mt-[3px] flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-pass opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-pass" />
            </span>
            Available
          </p>
        </div>

        {/* Statement + actions */}
        <div className="order-3 mt-10 grid grid-cols-1 items-end gap-8 pb-12 md:grid-cols-12 md:gap-10 lg:order-none lg:mt-auto lg:pb-0 lg:pt-12">
          <div className="md:col-span-8">
            <p className="font-mono text-xs text-paper/60 sm:text-sm" aria-hidden>
              <span className="text-signal">›</span>{' '}
              {ASSERTION.split('').map((c, i) => (
                <span key={i} data-typed>
                  {c}
                </span>
              ))}
              <span data-pass className="ml-3 inline-block text-pass">
                ✓ 1 passed
              </span>
            </p>
            <p
              data-hero-fade
              className="mt-5 max-w-[22ch] text-[clamp(2rem,min(4.6vw,6.6svh),4.75rem)] font-medium leading-[0.98] tracking-[-0.035em]"
              data-locator="getByText('I break software on purpose')"
            >
              I break software <em className="font-serif font-normal italic text-signal">on purpose</em> — so it doesn’t
              break for the people using it.
            </p>
          </div>
          <div data-hero-fade className="md:col-span-4">
            <p className="max-w-sm text-paper/70">
              <em className="font-serif text-lg italic text-paper">Engineering quality</em> — breaking assumptions,
              validating systems. Playwright, Flutter and API automation, wired into CI/CD quality gates.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                ref={workBtn}
                href="#work"
                onClick={(e) => jump(e, 'work')}
                className="btn border-paper bg-paper text-ink hover:text-ink"
                data-locator="getByRole('link', { name: 'See the work' })"
              >
                See the work <ArrowDownRight size={16} aria-hidden />
              </a>
              <a
                ref={contactBtn}
                href="#contact"
                onClick={(e) => jump(e, 'contact')}
                className="btn border-paper/30 text-paper hover:text-ink"
                data-locator="getByRole('link', { name: 'Get in touch' })"
              >
                Get in touch
              </a>
            </div>
          </div>
        </div>

        {/* Name: stacked on mobile, one full-bleed line from md up */}
        <h1
          className="display order-2 mt-10 select-none whitespace-nowrap text-[34vw] uppercase md:mt-14 lg:order-none lg:-mb-[1.4vw] lg:mt-12 lg:flex lg:gap-[0.18em] lg:text-[21.6vw]"
          aria-label={profile.name}
        >
          <span data-line="1" className="block" aria-hidden data-locator="getByRole('heading').getByText('Dwip')">
            {chars('Dwip')}
          </span>
          <span data-line="2" className="block" aria-hidden data-locator="getByRole('heading').getByText('Pandya')">
            {chars('Pandya')}
          </span>
        </h1>
      </div>

      {/* Element picker overlay */}
      <div
        ref={box}
        aria-hidden
        className="pointer-events-none invisible absolute left-0 top-0 z-10 rounded-sm border border-signal bg-signal/10"
      >
        <span
          ref={tag}
          className="absolute -top-6 left-0 whitespace-nowrap rounded-sm bg-signal px-1.5 py-0.5 font-mono text-[11px] text-ink"
        />
      </div>
    </section>
  );
}
