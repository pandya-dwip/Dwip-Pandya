import { education, focus, profile, stats } from '../data/content';
import { getDynamicExperienceText } from '../utils/experience';
import SectionHead from './SectionHead';

export default function About() {
  const exp = getDynamicExperienceText(profile.careerStart);

  return (
    <section id="about" data-clip data-theme="light" className="gutter relative bg-paper py-24 text-ink md:py-36">
      <SectionHead index="01" label="About" title={<>The tester<br />who builds.</>} aside={<span>{exp} in QA</span>} />

      <div className="grid gap-12 md:grid-cols-12">
        <p className="label text-ink/60 md:col-span-3">
          Summary
        </p>
        <p
          data-reveal="words"
          className="text-[clamp(1.6rem,3.6vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.02em] md:col-span-9"
        >
          I’m Dwip — a Software QA Engineer who treats quality as an engineering discipline, not a final checkbox. With{' '}
          {exp} of QA engineering experience and a backend development background, I design scalable test automation
          frameworks, self-healing CI/CD pipelines and custom internal tools that eliminate manual bottlenecks and{' '}
          <em className="font-serif font-normal italic">accelerate software delivery.</em>
        </p>
      </div>

      {/* Stats ledger */}
      <dl className="mt-24 grid border-t border-ink/20 sm:grid-cols-3">
        {stats.map((s, i) => (
          <div
            key={s.label}
            data-reveal="up"
            className={`flex flex-col justify-between gap-10 border-b border-ink/20 py-8 sm:border-b-0 sm:py-10 ${
              i > 0 ? 'sm:border-l sm:pl-8' : ''
            } ${i < 2 ? 'sm:pr-8' : ''}`}
          >
            <dt className="label flex justify-between text-ink/60">
              <span>{s.label}</span>
              <span>0{i + 1}</span>
            </dt>
            <dd>
              <span className="display block text-[clamp(5rem,11vw,10rem)] tabular-nums">
                <span data-count={s.value}>{s.value}</span>
                <span className="text-signal">{s.suffix}</span>
              </span>
              <span className="mt-3 block text-sm text-ink/70">{s.note}</span>
            </dd>
          </div>
        ))}
      </dl>

      {/* Focus areas */}
      <div className="mt-24 grid gap-12 md:grid-cols-12">
        <h3 className="label text-ink/60 md:col-span-3">What I focus on</h3>
        <ol className="grid gap-x-10 md:col-span-9 md:grid-cols-2">
          {focus.map((f, i) => (
            <li key={f.title} data-reveal="up" className="border-t border-ink/20 py-6">
              <span className="font-mono text-xs text-signal">0{i + 1}</span>
              <p className="mt-3 text-2xl font-semibold tracking-tight">{f.title}</p>
              <p className="mt-2 max-w-md text-ink/70">{f.body}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Education */}
      <div data-reveal="up" className="mt-20 grid items-baseline gap-4 border-y border-ink/20 py-6 md:grid-cols-12">
        <h3 className="label text-ink/60 md:col-span-3">Education</h3>
        <p className="text-xl font-semibold tracking-tight md:col-span-3">{education.school}</p>
        <p className="text-ink/70 md:col-span-2">{education.degree}</p>
        <p className="font-mono text-sm text-ink/70 md:col-span-2">{education.period}</p>
        <p className="font-mono text-sm font-medium md:col-span-2 md:text-right">{education.score}</p>
      </div>
    </section>
  );
}
