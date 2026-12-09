import { useState } from 'react';
import { skills } from '../data/content';
import SectionHead from './SectionHead';

const MARQUEE = ['Playwright', 'TypeScript', 'Flutter', 'Postman', 'SQL', 'Python', 'GitHub Actions', 'JavaScript'];

export default function Skills() {
  const all = skills.flatMap((g) => g.skills.map((s) => ({ ...s, group: g.group })));
  const [active, setActive] = useState(all[0]);

  return (
    <section id="skills" data-clip data-theme="light" className="relative overflow-x-clip bg-paper py-24 text-ink md:py-36">
      {/* Marquee band */}
      <div className="mb-20 overflow-hidden border-y border-ink/15 py-4 md:mb-28" aria-hidden>
        <div className="marquee-track flex w-max">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0">
              {MARQUEE.map((w) => (
                <span key={w} className="display flex items-center px-6 text-[clamp(3rem,8vw,7rem)] uppercase">
                  {w}
                  <span className="ml-12 inline-block h-3 w-3 rounded-full bg-signal" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="gutter">
        <SectionHead
          index="03"
          label="Skills"
          title={<>Test<br />matrix.</>}
          aside={<span>{all.length} capabilities</span>}
        />

        <div className="grid gap-16 lg:grid-cols-12">
          <div className="space-y-16 lg:col-span-7">
            {skills.map((g) => (
              <div key={g.group} data-reveal="up">
                <h3 className="label mb-2 flex justify-between text-ink/60">
                  <span>{g.group}</span>
                  <span>{String(g.skills.length).padStart(2, '0')}</span>
                </h3>
                <ul>
                  {g.skills.map((s) => {
                    const on = active.name === s.name;
                    return (
                      <li key={s.name} className="border-t border-ink/15">
                        <button
                          onMouseEnter={() => setActive({ ...s, group: g.group })}
                          onFocus={() => setActive({ ...s, group: g.group })}
                          onClick={() => setActive({ ...s, group: g.group })}
                          aria-pressed={on}
                          className="group flex w-full items-baseline justify-between gap-4 py-4 text-left"
                        >
                          <span
                            className={`text-[clamp(1.5rem,3vw,2.6rem)] font-semibold leading-none tracking-[-0.03em] transition-all duration-500 ease-expo ${
                              on ? 'translate-x-3 text-signal lg:translate-x-6' : 'group-hover:translate-x-2'
                            }`}
                          >
                            {s.name}
                          </span>
                          <span className="font-mono text-xs text-ink/50">{s.notes.length} checks</span>
                        </button>
                        <p className="-mt-1 pb-4 font-mono text-xs leading-relaxed text-ink/60 lg:sr-only">
                          {s.notes.join(' · ')}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          {/* Inspector — desktop only, mirrors the hovered/focused skill */}
          <aside className="hidden lg:col-span-5 lg:block" aria-hidden>
            <div className="theme-reset sticky top-28 rounded-lg border border-paper/10 bg-ink p-8 text-paper">
              <div className="label flex justify-between text-paper/50">
                <span>inspector</span>
                <span>{active.group}</span>
              </div>
              <p className="mt-10 font-mono text-sm text-paper/50">
                describe(<span className="text-pass">'{active.name}'</span>)
              </p>
              <p key={active.name} className="display line-in mt-3 text-[clamp(3rem,5vw,5rem)] uppercase">
                {active.name}
              </p>
              <ul key={`${active.name}-notes`} className="mt-10 space-y-3 border-t border-paper/15 pt-6 font-mono text-sm">
                {active.notes.map((n, i) => (
                  <li key={n} className="line-in flex gap-3" style={{ animationDelay: `${i * 70}ms` }}>
                    <span className="text-pass">✓</span>
                    <span className="text-paper/85">{n}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-10 font-mono text-xs text-pass">
                {active.notes.length} passing
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
