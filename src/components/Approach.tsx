import { useRef } from 'react';
import { approach } from '../data/content';
import { ScrollTrigger } from '../lib/motion';
import useGsap from '../hooks/useGsap';
import SectionHead from './SectionHead';

export default function Approach() {
  const root = useRef<HTMLElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  // Each spec "passes" as it crosses the reading line; the sticky summary keeps score.
  useGsap(root, () => {
    const specs = root.current!.querySelectorAll<HTMLElement>('[data-spec]');
    const update = () => {
      const n = root.current!.querySelectorAll('[data-spec].is-pass').length;
      count.current!.textContent = String(n);
      bar.current!.style.transform = `scaleX(${n / specs.length})`;
    };
    specs.forEach((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: 'top 62%',
        toggleClass: 'is-pass',
        onToggle: update,
        end: 'max',
      }),
    );
  });

  return (
    <section ref={root} id="approach" data-clip data-theme="light" className="gutter relative bg-paper py-24 text-ink md:py-36">
      <SectionHead index="05" label="Approach" title={<>How I<br />test.</>} aside={<span>approach.spec.ts</span>} />

      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="sticky top-28 font-mono text-sm">
            <p className="text-ink/60">
              describe(<span className="text-ink">'Quality, end to end'</span>)
            </p>
            <p className="display mt-6 text-[clamp(5rem,10vw,9rem)] tabular-nums" aria-hidden>
              <span ref={count}>0</span>
              <span className="text-ink/25">/{approach.length}</span>
            </p>
            <p className="mt-2 text-ink/60" aria-hidden>
              passing
            </p>
            <span className="mt-6 block h-1 w-full bg-ink/10" aria-hidden>
              <span ref={bar} className="block h-1 origin-left scale-x-0 bg-signal transition-transform duration-700 ease-expo" />
            </span>
          </div>
        </div>

        <ol className="lg:col-span-8">
          {approach.map((a, i) => (
            <li key={a.title} data-spec className="spec grid grid-cols-[2.25rem_1fr] gap-x-4 border-t border-ink/15 py-8 md:grid-cols-[3rem_1fr] md:py-10">
              <span
                className="spec-dot mt-1 flex h-8 w-8 items-center justify-center rounded-full border border-ink/30 font-mono text-xs transition-colors duration-500 md:h-10 md:w-10"
                aria-hidden
              >
                <span className="spec-idx">{i + 1}</span>
                <span className="spec-tick hidden">✓</span>
              </span>
              <div>
                <p className="font-mono text-xs text-ink/60">
                  it(<span className="text-ink/80">'{a.title.toLowerCase()}'</span>)
                </p>
                <h3 className="spec-title mt-3 text-[clamp(1.75rem,3.4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.03em] transition-colors duration-500">
                  {a.title}
                </h3>
                <p className="mt-3 max-w-2xl text-lg text-ink/70">{a.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
