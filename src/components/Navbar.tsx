import { useEffect, useRef, useState } from 'react';
import { nav, profile } from '../data/content';
import { gsap, getLenis, reducedMotion, scrollToId } from '../lib/motion';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Highlight the section in the middle of the viewport.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ['home', ...nav.map((n) => n.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Switch to dark text while a light section sits under the header.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setLight((e.target as HTMLElement).dataset.theme === 'light')),
      { rootMargin: '0px 0px -95% 0px' },
    );
    document.querySelectorAll('main > section, footer').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Menu open/close: animate, lock scroll, manage focus, close on Escape.
  useEffect(() => {
    const menu = menuRef.current!;
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      document.body.style.overflow = 'hidden';
      gsap.set(menu, { display: 'flex' });
      const tl = gsap.timeline();
      if (!reducedMotion()) {
        tl.fromTo(menu, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: 'expo.inOut' })
          .from(menu.querySelectorAll('[data-item]'), { yPercent: 110, stagger: 0.05, duration: 0.9 }, '-=0.35');
      }
      menu.querySelector<HTMLElement>('a')?.focus();
      const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
      window.addEventListener('keydown', onKey);
      return () => {
        window.removeEventListener('keydown', onKey);
        tl.kill();
      };
    }
    lenis?.start();
    document.body.style.overflow = '';
    if (menu.style.display === 'flex') {
      gsap.to(menu, {
        clipPath: 'inset(0 0 100% 0)',
        duration: reducedMotion() ? 0 : 0.6,
        ease: 'expo.inOut',
        onComplete: () => gsap.set(menu, { display: 'none' }),
      });
      toggleRef.current?.focus();
    }
  }, [open]);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (open) {
      setOpen(false);
      setTimeout(() => scrollToId(id), 350);
    } else scrollToId(id);
  };

  return (
    <>
      <a
        href="#main"
        className="label fixed left-4 top-4 z-[95] -translate-y-20 rounded bg-signal px-4 py-2 text-ink focus:translate-y-0"
      >
        Skip to content
      </a>

      <header className={`pointer-events-none fixed inset-x-0 top-0 z-50 transition-colors duration-500 [html.dark_&]:text-paper ${light ? 'text-ink' : 'text-paper'}`}>
        <div className="gutter flex items-start justify-between py-5">
          <a
            href="#home"
            onClick={(e) => go(e, 'top')}
            className="pointer-events-auto flex flex-col leading-none"
            aria-label="Dwip Pandya — back to top"
          >
            <span className="text-lg font-bold tracking-tight">Dwip Pandya</span>
            <span className="label mt-1 opacity-70">Software QA · Automation</span>
          </a>

          <div className="pointer-events-auto flex items-center gap-6 lg:gap-9">
            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex gap-7">
                {nav.map((n, i) => (
                  <li key={n.id}>
                    <a
                      href={`#${n.id}`}
                      onClick={(e) => go(e, n.id)}
                      aria-current={active === n.id ? 'true' : undefined}
                      className="group flex items-baseline gap-1.5 text-sm font-medium"
                    >
                      <span className="font-mono text-[10px] opacity-50">0{i + 1}</span>
                      <span className="relative">
                        {n.label}
                        <span
                          className={`absolute -bottom-1 left-0 h-px w-full origin-left bg-current transition-transform duration-500 ease-expo ${
                            active === n.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                          }`}
                        />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <ThemeToggle className="lg:-my-2" />

            <button
              ref={toggleRef}
              onClick={() => setOpen(true)}
              className="label flex items-center gap-2 py-2 lg:hidden"
              aria-expanded={open}
              aria-controls="menu"
            >
              Menu
              <span className="flex flex-col gap-1" aria-hidden>
                <span className="h-px w-5 bg-current" />
                <span className="h-px w-5 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menuRef}
        id="menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="fixed inset-0 z-[70] hidden flex-col justify-between bg-signal p-[var(--gutter)] text-ink"
        data-lenis-prevent
      >
        <div className="flex items-center justify-between pt-1">
          <span className="label">Index</span>
          <button onClick={() => setOpen(false)} className="label flex items-center gap-2 py-2">
            Close <span aria-hidden className="text-lg leading-none">×</span>
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul>
            {nav.map((n, i) => (
              <li key={n.id} className="overflow-hidden border-b border-ink/20">
                <a
                  href={`#${n.id}`}
                  onClick={(e) => go(e, n.id)}
                  data-item
                  className="display flex items-baseline justify-between py-2 text-[15vw] sm:text-[11vw]"
                >
                  {n.label}
                  <span className="font-mono text-xs font-normal tracking-normal">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center justify-between gap-4">
          <a href={`mailto:${profile.email}`} className="link-draw truncate text-sm font-medium">
            {profile.email}
          </a>
          <div className="flex gap-4">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GitHubIcon size={20} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon size={20} />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
