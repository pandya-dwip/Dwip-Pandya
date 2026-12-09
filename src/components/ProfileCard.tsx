import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ArrowUpRight, IdCard, Mail, RectangleHorizontal, RectangleVertical, RefreshCw, X } from 'lucide-react';
import { profileCard as card } from '../data/content';
import { Flip, finePointer, getLenis, gsap, reducedMotion } from '../lib/motion';
import { getDynamicExperienceText } from '../utils/experience';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

type Orientation = 'portrait' | 'landscape';

const preferredOrientation = (): Orientation =>
  window.innerWidth >= 768 && window.innerWidth > window.innerHeight * 1.15 ? 'landscape' : 'portrait';

const [expValue, expUnit] = getDynamicExperienceText(card.experienceSince).split(' ');
const stats = [
  { value: expValue, label: `${expUnit} in QA` },
  { value: String(card.projectCount), label: 'Projects' },
  ...(card.automatedTests ? [{ value: card.automatedTests, label: 'Automated tests' }] : []),
];

const socials = [
  { label: 'GitHub', href: card.github, Icon: GitHubIcon },
  { label: 'LinkedIn', href: card.linkedin, Icon: LinkedInIcon },
];

function Photo({ className = '' }: { className?: string }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-2xl bg-signal ${className}`}>
      {card.photo ? (
        <img src={card.photo} alt={card.name} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      ) : (
        <span aria-hidden className="display flex h-full w-full items-center justify-center text-[2.6em] text-ink">
          DP
        </span>
      )}
    </span>
  );
}

function SocialLinks() {
  const btn =
    'flex h-9 w-9 items-center justify-center rounded-full border border-paper/25 transition-colors duration-300 hover:border-signal hover:bg-signal hover:text-ink';
  return (
    <div className="flex gap-2">
      {socials.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} (opens in a new tab)`}
          className={btn}
        >
          <Icon size={16} />
        </a>
      ))}
    </div>
  );
}

// Dark identity panel shared by both faces: top on portrait, left on landscape.
// The first row holds the face's label and the card controls.
function IdPanel({
  landscape,
  label,
  controls,
  children,
}: {
  landscape: boolean;
  label: string;
  controls: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`theme-reset flex flex-col justify-between gap-5 bg-ink p-6 text-paper ${landscape ? 'md:w-[42%] md:shrink-0' : ''}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="label text-paper/60">{label}</span>
        {controls}
      </div>
      {children}
    </div>
  );
}

type FaceProps = { landscape: boolean; controls: React.ReactNode };

function Front({ landscape, controls }: FaceProps) {
  return (
    <div className={`flex h-full flex-col ${landscape ? 'md:flex-row' : ''}`} data-face-content>
      <IdPanel landscape={landscape} label="Profile" controls={controls}>
        <div className={`flex items-end gap-4 ${landscape ? 'md:block md:space-y-5' : ''}`}>
          <Photo className={`h-[4.5rem] w-[4.5rem] text-[11px] ${landscape ? 'md:h-28 md:w-28 md:text-[17px]' : ''}`} />
          <div className="min-w-0 flex-1">
            <h2 id="profile-card-name" className="display text-[2.2rem] uppercase sm:text-[2.5rem]">
              {card.name.split(' ').map((w) => (
                <span key={w} className="block">
                  {w}
                </span>
              ))}
            </h2>
            <p className="label mt-2 text-signal">{card.designation}</p>
          </div>
          {!landscape && <SocialLinks />}
        </div>
        {landscape && <SocialLinks />}
      </IdPanel>

      <div className="flex flex-1 flex-col justify-between gap-5 p-6">
        <p className="text-sm leading-relaxed text-ink/75">{card.intro}</p>
        <dl className="grid grid-cols-3 border-y border-ink/15">
          {stats.map((s, i) => (
            <div key={s.label} className={`flex flex-col-reverse py-2.5 ${i > 0 ? 'border-l border-ink/15 pl-3' : ''}`}>
              <dt className="mt-1 font-mono text-[10px] uppercase tracking-wider text-ink/60">{s.label}</dt>
              <dd className="display text-[1.8rem] tabular-nums">{s.value}</dd>
            </div>
          ))}
        </dl>
        <ul className="flex flex-wrap gap-1.5" aria-label="Key skills">
          {card.skills.map((s) => (
            <li
              key={s}
              className="rounded-full border border-ink/20 px-2.5 py-1 font-mono text-[11px] text-ink/80 transition-colors duration-300 hover:border-signal hover:text-signal"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Back({ landscape, controls }: FaceProps) {
  return (
    <div className={`flex h-full flex-col ${landscape ? 'md:flex-row' : ''}`} data-face-content>
      <IdPanel landscape={landscape} label="Highlights" controls={controls}>
        <ul className="space-y-2.5 text-sm leading-snug">
          {card.highlights.map((h) => (
            <li key={h} className="flex gap-2 text-paper/85">
              <span className="text-signal" aria-hidden>
                ✓
              </span>
              {h}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <a href={`mailto:${card.email}`} className="group flex min-w-0 items-center gap-2 text-sm font-medium">
            <Mail size={14} aria-hidden className="shrink-0 text-signal" />
            <span className="link-draw truncate">{card.email}</span>
            <ArrowUpRight
              size={14}
              aria-hidden
              className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
          <SocialLinks />
        </div>
      </IdPanel>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="label mb-2 text-ink/60">Technical expertise</h3>
        <dl className="divide-y divide-ink/10 border-y border-ink/15">
          {card.expertise.map((e) => (
            <div key={e.group} className="grid grid-cols-[5.5rem_1fr] gap-3 py-2 text-[13px]">
              <dt className="pt-px font-mono text-[10px] uppercase tracking-wider text-ink/60">{e.group}</dt>
              <dd className="text-ink/85">{e.items.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export default function ProfileCard({ ready }: { ready: boolean }) {
  const [open, setOpen] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [orientation, setOrientation] = useState<Orientation>('portrait');
  const chosen = useRef(false); // true once the visitor picks an orientation themselves

  const launcher = useRef<HTMLButtonElement>(null);
  const launcherWrap = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);

  const landscape = orientation === 'landscape';

  const toggleOpen = () => {
    if (!open && !chosen.current) setOrientation(preferredOrientation());
    setOpen(!open);
  };

  // Launcher pops in once the loader has finished.
  useEffect(() => {
    if (!ready || reducedMotion()) return;
    const tween = gsap.from(launcherWrap.current, {
      scale: 0,
      rotate: -90,
      duration: 1,
      delay: 1.4,
      ease: 'back.out(1.8)',
    });
    return () => {
      tween.revert();
    };
  }, [ready]);

  // Open / close: overlay animation, scroll lock, inert background, focus, keyboard.
  useEffect(() => {
    const el = overlay.current!;
    const background = document.querySelectorAll<HTMLElement>('header, main, footer');
    const lenis = getLenis();
    const motion = !reducedMotion();

    if (open) {
      lenis?.stop();
      document.body.style.overflow = 'hidden';
      background.forEach((b) => (b.inert = true));
      gsap.killTweensOf([el, backdrop.current, dialog.current]);
      gsap.set(el, { display: 'flex' });
      if (motion) {
        gsap.fromTo(backdrop.current, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power2.out' });
        gsap.fromTo(
          dialog.current,
          { opacity: 0, scale: 0.9, y: 40 },
          { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: 'expo.out' },
        );
      } else {
        gsap.set([backdrop.current, dialog.current], { opacity: 1, scale: 1, y: 0 });
      }
      dialog.current!.focus({ preventScroll: true });

      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setOpen(false);
        else if (e.key.toLowerCase() === 'f' && !e.metaKey && !e.ctrlKey && !e.altKey) setFlipped((f) => !f);
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }

    if (el.style.display !== 'flex') return;
    const finish = () => {
      gsap.set(el, { display: 'none' });
      setFlipped(false);
    };
    if (motion) {
      gsap.to(dialog.current, { opacity: 0, scale: 0.94, y: 24, duration: 0.35, ease: 'power2.in' });
      gsap.to(backdrop.current, { opacity: 0, duration: 0.4, delay: 0.05, onComplete: finish });
    } else finish();
    background.forEach((b) => (b.inert = false));
    document.body.style.overflow = '';
    lenis?.start();
    launcher.current?.focus({ preventScroll: true });
  }, [open]);

  // Restore the page if the component ever unmounts while open.
  useEffect(
    () => () => {
      document.querySelectorAll<HTMLElement>('header, main, footer').forEach((b) => (b.inert = false));
      document.body.style.overflow = '';
    },
    [],
  );

  // Subtle 3D tilt toward the pointer (desktop only).
  useEffect(() => {
    const el = tilt.current!;
    if (!open || !finePointer() || reducedMotion()) return;
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3.out' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3.out' });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      rx(-((e.clientY - r.top) / r.height - 0.5) * 6);
      ry(((e.clientX - r.left) / r.width - 0.5) * 8);
    };
    const leave = () => {
      rx(0);
      ry(0);
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      gsap.set(el, { rotationX: 0, rotationY: 0 });
    };
  }, [open]);

  // Flipping makes the focused face inert: hand focus to the flip button on the side now showing.
  useEffect(() => {
    const a = document.activeElement;
    if (open && (a === document.body || a?.closest('[inert]')))
      dialog.current!.querySelector<HTMLElement>('section:not([inert]) [data-flip]')?.focus({ preventScroll: true });
  }, [flipped, open]);

  // Orientation change animates the card's size; the current side is kept.
  const changeOrientation = (next: Orientation) => {
    chosen.current = true;
    if (next === orientation) return;
    if (reducedMotion()) {
      setOrientation(next);
      return;
    }
    const state = Flip.getState(frame.current!);
    flushSync(() => setOrientation(next));
    Flip.from(state, { duration: 0.6, ease: 'expo.inOut' });
    gsap.from(frame.current!.querySelectorAll('[data-face-content] > *'), {
      opacity: 0,
      duration: 0.4,
      delay: 0.25,
      stagger: 0.04,
      ease: 'power2.out',
      clearProps: 'opacity',
    });
  };

  const ctrl =
    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-paper/20 text-paper/80 transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-ink';
  const controls = (
    <div className="flex gap-1.5">
      <button
        data-flip
        onClick={() => setFlipped((f) => !f)}
        className={ctrl}
        aria-label={flipped ? 'Show front side' : 'Show back side'}
        title="Flip card (F)"
      >
        <RefreshCw size={14} aria-hidden />
      </button>
      {/* Side-by-side landscape needs room: offered from md up */}
      <button
        onClick={() => changeOrientation(landscape ? 'portrait' : 'landscape')}
        className={`${ctrl} hidden md:flex`}
        aria-label={landscape ? 'Switch to portrait' : 'Switch to landscape'}
        title={landscape ? 'Portrait' : 'Landscape'}
      >
        {landscape ? <RectangleVertical size={14} aria-hidden /> : <RectangleHorizontal size={14} aria-hidden />}
      </button>
      <button onClick={() => setOpen(false)} className={ctrl} aria-label="Close profile card" title="Close (Esc)">
        <X size={14} aria-hidden />
      </button>
    </div>
  );

  return (
    <>
      <div
        ref={overlay}
        className="fixed inset-0 z-[75] hidden overflow-y-auto p-4"
        data-lenis-prevent
        onClick={(e) => {
          if (e.target === e.currentTarget || e.target === backdrop.current) setOpen(false);
        }}
      >
        <div ref={backdrop} className="fixed inset-0 bg-ink/60 backdrop-blur-md" aria-hidden />

        <div
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-labelledby="profile-card-name"
          tabIndex={-1}
          className="relative m-auto py-8 outline-none"
        >
          {/* Card with selection-box handles, echoing the hero's locator picker */}
          <div
            ref={frame}
            className={`relative [perspective:1800px] ${
              landscape ? 'w-[min(760px,calc(100vw-2rem))]' : 'w-[min(400px,calc(100vw-2rem))]'
            }`}
          >
            <span
              className="absolute -top-7 left-0 rounded-sm bg-signal px-1.5 py-0.5 font-mono text-[11px] text-ink"
              aria-hidden
            >
              getByTestId('profile-card')
            </span>
            {['-left-1 -top-1', '-right-1 -top-1', '-bottom-1 -left-1', '-bottom-1 -right-1'].map((pos) => (
              <span key={pos} className={`absolute z-10 h-2 w-2 bg-signal ${pos}`} aria-hidden />
            ))}

            <div ref={tilt} className="[transform-style:preserve-3d]">
              <div className={`card-flip ${flipped ? 'is-flipped' : ''}`} data-testid="profile-card">
                <section
                  className="card-face overflow-hidden rounded-[20px] bg-paper text-ink shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"
                  data-theme="light"
                  aria-label="Profile card, front"
                  aria-hidden={flipped}
                  inert={flipped}
                >
                  <Front landscape={landscape} controls={controls} />
                </section>
                <section
                  className="card-face card-face--back overflow-hidden rounded-[20px] bg-paper text-ink shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"
                  data-theme="light"
                  aria-label="Profile card, back"
                  aria-hidden={!flipped}
                  inert={!flipped}
                >
                  <Back landscape={landscape} controls={controls} />
                </section>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Launcher */}
      <div
        ref={launcherWrap}
        className={`fixed bottom-5 right-5 md:bottom-8 md:right-8 ${open ? 'z-[80] hidden sm:block' : 'z-[65]'}`}
      >
        <button
          ref={launcher}
          onClick={toggleOpen}
          aria-label={open ? 'Close profile card' : 'View my profile'}
          aria-expanded={open}
          aria-haspopup="dialog"
          className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-signal text-ink shadow-[0_12px_30px_-10px_rgba(255,90,31,0.7)] transition-transform duration-300 ease-expo hover:scale-110 active:scale-95"
        >
          <IdCard
            size={22}
            aria-hidden
            className={`absolute transition-all duration-500 ease-expo group-hover:-rotate-6 ${open ? 'rotate-90 scale-50 opacity-0' : ''}`}
          />
          <X
            size={22}
            aria-hidden
            className={`absolute transition-all duration-500 ease-expo ${open ? '' : '-rotate-90 scale-50 opacity-0'}`}
          />
          <span
            className={`label pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-ink px-3 py-2 text-paper opacity-0 transition-all duration-300 ease-expo [translate:8px_0] group-hover:opacity-100 group-hover:[translate:0_0] group-focus-visible:opacity-100 group-focus-visible:[translate:0_0] ${
              open ? 'hidden' : ''
            }`}
            aria-hidden
          >
            View my profile
          </span>
        </button>
      </div>
    </>
  );
}
