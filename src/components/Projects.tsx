import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { caseStudies, sideProjects, type CaseStudy } from '../data/content';
import { gsap, finePointer } from '../lib/motion';
import useGsap from '../hooks/useGsap';
import { GitHubIcon } from './BrandIcons';
import SectionHead from './SectionHead';

// Same query as the `hscroll` screen in tailwind.config.js
const HSCROLL = '(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)';
const pad = (n: number) => String(n).padStart(2, '0');

// Pipeline diagram: stages tick green in sequence once the panel is in view.
function Flow({ stages }: { stages: string[] }) {
  return (
    <ol className="flow space-y-0" aria-label="Flow">
      {stages.map((s, i) => (
        <li key={s} className="flow-step relative flex items-center gap-4 py-2.5" style={{ '--i': i } as React.CSSProperties}>
          {i < stages.length - 1 && <span className="flow-line absolute left-[13px] top-[38px] h-[calc(100%-24px)] w-px bg-ink/25" aria-hidden />}
          <span className="flow-dot relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink/40 font-mono text-[11px]">
            <span className="flow-num">{i + 1}</span>
            <span className="flow-tick absolute">✓</span>
          </span>
          <span className="font-mono text-sm font-medium">{s}</span>
        </li>
      ))}
    </ol>
  );
}

function CasePanel({ p, i }: { p: CaseStudy; i: number }) {
  return (
    <article
      data-panel
      className="grid shrink-0 gap-px overflow-hidden rounded-md bg-paper/10 lg:grid-cols-2 hscroll:h-[calc(100svh-12rem)] hscroll:w-[min(82vw,1400px)]"
      aria-labelledby={`case-${i}`}
    >
      {/* Colour field */}
      <div className="flex flex-col justify-between gap-10 p-6 text-ink md:p-10" style={{ background: p.color }}>
        <div className="label flex justify-between gap-6">
          <span className="shrink-0">Case {pad(i + 1)}</span>
          <span className="text-right">{p.kind}</span>
        </div>
        <h3 id={`case-${i}`} className="display text-[clamp(3rem,min(7vw,10svh),7.5rem)] uppercase">
          {p.title}
        </h3>
        <Flow stages={p.flow} />
      </div>

      {/* Story */}
      <div className="flex flex-col gap-8 bg-ink-2 p-6 md:p-10">
        <p className="text-[clamp(1.25rem,1.9vw,1.75rem)] font-medium leading-[1.2] tracking-[-0.015em]">{p.summary}</p>
        <div>
          <p className="label mb-3 text-paper/50">What I built</p>
          <ul className="space-y-3">
            {p.points.map((pt) => (
              <li key={pt} className="flex gap-3 text-paper/80">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: p.color }} aria-hidden />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-6 border-t border-paper/15 pt-6">
          <ul className="flex flex-wrap gap-2" aria-label="Stack">
            {p.stack.map((t) => (
              <li key={t} className="rounded-full border border-paper/20 px-3 py-1 font-mono text-[11px] text-paper/70">
                {t}
              </li>
            ))}
          </ul>
          {p.github ? (
            <div className="flex flex-wrap gap-2">
              {p.npm && (
                <a
                  href={p.npm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn border-paper/30 text-paper hover:text-ink"
                  data-cursor="npm"
                  aria-label={`${p.title} on npm`}
                >
                  npm <ArrowUpRight size={16} />
                </a>
              )}
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn border-paper/30 text-paper hover:text-ink"
                data-cursor="Code"
                aria-label={`${p.title} source on GitHub`}
              >
                <GitHubIcon size={16} /> Source
              </a>
            </div>
          ) : (
            <span className="label text-paper/40">Private · company work</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(-1);

  useGsap(root, () => {
    const mm = gsap.matchMedia();
    mm.add(HSCROLL, () => {
      const track = root.current!.querySelector<HTMLElement>('[data-track]')!;
      const counter = root.current!.querySelector<HTMLElement>('[data-counter]')!;
      const distance = () => track.scrollWidth - window.innerWidth;
      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: '[data-pin]',
          pin: true,
          scrub: 0.8,
          end: () => `+=${distance()}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const n = Math.round(self.progress * (caseStudies.length - 1)) + 1;
            counter.textContent = pad(n);
          },
        },
      });
      gsap.fromTo('[data-progress]', { scaleX: 0 }, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: '[data-pin]', start: 'top top', end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true },
      });
    });
    return () => mm.revert();
  });

  // Mark panels "live" when mostly visible so their flow diagrams run.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('is-live')),
      { rootMargin: '0px -25% -35% 0px' },
    );
    root.current!.querySelectorAll('[data-panel]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Floating preview that trails the pointer over the index list.
  useEffect(() => {
    if (!finePointer()) return;
    const el = preview.current!;
    gsap.set(el, { xPercent: -50, yPercent: -50 });
    const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
    const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });
    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  useEffect(() => {
    if (!finePointer()) return;
    gsap.to(preview.current, { autoAlpha: hovered >= 0 ? 1 : 0, scale: hovered >= 0 ? 1 : 0.85, duration: 0.4 });
  }, [hovered]);

  const current = sideProjects[hovered];

  return (
    <section ref={root} id="work" className="relative bg-ink py-24 text-paper md:py-36">
      <div className="gutter">
        <SectionHead
          index="04"
          label="Selected work"
          title={<>Case<br />studies.</>}
          aside={<span>{caseStudies.length} quality engineering projects</span>}
        />
      </div>

      {/* Horizontal case studies (vertical stack on small screens / reduced motion) */}
      <div data-pin className="relative hscroll:flex hscroll:h-[100svh] hscroll:flex-col hscroll:justify-center hscroll:pt-16">
        <div data-track className="gutter flex flex-col gap-6 lg:gap-8 hscroll:w-max hscroll:flex-row">
          {caseStudies.map((p, i) => (
            <CasePanel key={p.title} p={p} i={i} />
          ))}
        </div>
        <div className="gutter mt-6 hidden items-center gap-6 hscroll:flex" aria-hidden>
          <span className="label tabular-nums text-paper/60">
            <span data-counter>01</span> / {pad(caseStudies.length)}
          </span>
          <span className="h-px flex-1 bg-paper/15">
            <span data-progress className="block h-px origin-left bg-signal" />
          </span>
          <span className="label text-paper/60">Scroll</span>
        </div>
      </div>

      {/* Index of products */}
      <div className="gutter mt-32 md:mt-44">
        <div className="mb-10 grid gap-6 md:grid-cols-12">
          <h3 data-reveal="lines" className="display text-[clamp(3rem,8vw,7.5rem)] uppercase md:col-span-8">
            Also built.
          </h3>
          <p data-reveal="up" className="self-end text-paper/70 md:col-span-4">
            Products I designed and built end to end in my own time — mostly offline-first Flutter apps and Chrome
            extensions.
          </p>
        </div>

        <ul onMouseLeave={() => setHovered(-1)} className="border-b border-paper/15">
          {sideProjects.map((p, i) => {
            const Row = p.github ? 'a' : 'div';
            return (
              <li key={p.title} data-reveal="up" className="border-t border-paper/15">
                <Row
                  {...(p.github ? { href: p.github, target: '_blank', rel: 'noopener noreferrer', 'data-cursor': 'Open' } : {})}
                  onMouseEnter={() => setHovered(i)}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 gap-y-1 py-5 md:grid-cols-12 md:py-6"
                >
                  <span className="font-mono text-xs text-paper/40">{pad(i + 1)}</span>
                  <span className="text-[clamp(1.6rem,3.4vw,3rem)] font-semibold leading-none tracking-[-0.03em] transition-[transform,color] duration-500 ease-expo group-hover:translate-x-3 group-hover:text-signal md:col-span-4">
                    {p.title}
                  </span>
                  <span className="label text-paper/50 md:order-none md:col-span-2">{p.kind}</span>
                  <span className="col-span-2 col-start-2 text-sm text-paper/60 md:sr-only">{p.summary}</span>
                  <span className="hidden font-mono text-xs text-paper/50 md:col-span-4 md:block">{p.stack.join(' · ')}</span>
                  <span className="hidden justify-self-end md:col-span-1 md:block" aria-hidden>
                    {p.github ? <ArrowUpRight size={20} className="transition-transform duration-500 ease-expo group-hover:-translate-y-1 group-hover:translate-x-1" /> : <span className="label text-paper/30">Private</span>}
                  </span>
                </Row>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Hover preview (decorative; same content is in the row for assistive tech) */}
      <div
        ref={preview}
        aria-hidden
        className="pointer-events-none invisible fixed left-0 top-0 z-40 hidden w-[340px] rounded-md p-6 text-ink md:block"
        style={{ background: current?.color ?? '#ECEAE3' }}
      >
        {current && (
          <>
            <p className="label flex justify-between">
              <span>{current.kind}</span>
              <span>{pad(hovered + 1)}</span>
            </p>
            <p className="display mt-6 text-6xl uppercase">{current.title}</p>
            <p className="mt-4 text-sm leading-snug">{current.summary}</p>
          </>
        )}
      </div>
    </section>
  );
}
