import { useState } from 'react';
import { Plus } from 'lucide-react';
import { experience } from '../data/content';
import { ScrollTrigger } from '../lib/motion';
import SectionHead from './SectionHead';

export default function Experience() {
  const [open, setOpen] = useState(0);

  return (
    <section id="experience" className="gutter relative bg-ink py-24 text-paper md:py-36">
      <SectionHead
        index="02"
        label="Experience"
        title={<>Release<br />history.</>}
        aside={<span>{experience.length} releases · 2024 — now</span>}
      />

      <div className="relative">
        {/* Scroll-drawn rail */}
        <div className="absolute bottom-0 left-0 top-0 hidden w-px bg-paper/10 md:block" aria-hidden>
          <div data-rail className="h-full w-px origin-top bg-signal" />
        </div>

        <ol className="md:pl-10">
          {experience.map((job, i) => {
            const isOpen = open === i;
            const version = `v${experience.length - i}.0`;
            const panelId = `release-${i}`;
            return (
              <li key={job.period} data-reveal="up" className="border-t border-paper/15 last:border-b">
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group grid w-full grid-cols-[auto_1fr_auto] items-baseline gap-x-4 gap-y-2 py-7 text-left md:grid-cols-12 md:gap-x-6"
                  >
                    <span className="label normal-case text-signal md:col-span-1">{version}</span>
                    <span className="label order-last col-span-3 text-paper/50 md:order-none md:col-span-2">
                      {job.period}
                    </span>
                    <span className="text-[clamp(1.5rem,3.2vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.025em] transition-transform duration-500 ease-expo group-hover:translate-x-2 md:col-span-5">
                      {job.role}
                    </span>
                    <span className="hidden text-paper/70 md:col-span-3 md:block">{job.company}</span>
                    <span
                      className={`flex h-9 w-9 items-center justify-center justify-self-end rounded-full border border-paper/25 transition-all duration-500 ease-expo group-hover:border-signal group-hover:bg-signal group-hover:text-ink md:col-span-1 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                      aria-hidden
                    >
                      <Plus size={16} />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows] duration-700 ease-expo ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                  inert={!isOpen}
                  onTransitionEnd={(e) => e.target === e.currentTarget && ScrollTrigger.refresh()}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-8 pb-10 md:grid-cols-12 md:gap-x-6">
                      <p className="text-paper/60 md:col-span-3 md:col-start-2">
                        {job.company}
                        <br />
                        <span className="label">{job.location}</span>
                      </p>
                      <ul className="space-y-3 md:col-span-6">
                        {job.points.map((p) => (
                          <li key={p} className="flex gap-3 text-paper/85">
                            <span className="mt-1 font-mono text-xs text-pass" aria-hidden>
                              +
                            </span>
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                      <ul className="flex flex-wrap content-start gap-2 md:col-span-2" aria-label="Stack">
                        {job.stack.map((t) => (
                          <li key={t} className="rounded-full border border-paper/20 px-3 py-1 font-mono text-[11px] text-paper/70">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
