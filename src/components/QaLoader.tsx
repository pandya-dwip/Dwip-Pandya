import { useLayoutEffect, useRef } from 'react';
import { ArrowRight, Bug, CornerDownLeft, Lightbulb } from 'lucide-react';
import { qaRun } from '../data/content';
import { getLenis, gsap } from '../lib/motion';

const STEP_FIRST = 1.2; // the DOM sweep gets a little longer than the rest
const STEP = 1.05;
const TOAST_HOLD = 2.3;

const bugs = qaRun.findings.filter((f) => f.kind === 'bug');
const sum = (key: 'locators' | 'scenarios') => qaRun.steps.reduce((n, s) => n + s[key], 0);
const totals = {
  dom: qaRun.steps[0].dom ?? 0,
  loc: sum('locators'),
  run: sum('scenarios'),
  bug: bugs.length,
  enh: qaRun.findings.length - bugs.length,
};
const METRICS = [
  ['dom', 'DOM elements identified', 'UI elements analyzed'],
  ['loc', 'Locators generated', 'Locators identified'],
  ['run', 'Test scenarios executed', 'Test scenarios executed'],
  ['bug', 'Bugs detected', 'Bugs detected'],
  ['enh', 'Enhancements suggested', 'Enhancement opportunities found'],
] as const;

// Toast positions around the browser window; cycled so a slot is free again before it is reused.
// Scattered toast positions (phones: stacked on the right, clear of the bottom-left panel).
const SLOTS = [
  'right-5 top-24 sm:right-[var(--gutter)]',
  'right-5 top-48 sm:left-[38%] sm:right-auto sm:top-32',
  'right-5 top-72 sm:right-[12%] sm:top-[52%]',
  'right-5 top-[24rem] sm:left-[var(--gutter)] sm:right-auto sm:top-40',
  'right-5 top-[30rem] sm:left-[30%] sm:right-auto sm:top-auto sm:bottom-24',
  'right-5 top-32 sm:right-[var(--gutter)] sm:top-auto sm:bottom-32',
];

/* Simple line glyphs that nod to each assistant (not the official marks). */
function AgentGlyph({ name }: { name: (typeof qaRun.agents)[number] }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'h-7 w-7',
    'aria-hidden': true,
  };
  if (name === 'ChatGPT')
    return (
      <svg {...common}>
        {[0, 60, 120, 180, 240, 300].map((r) => (
          <rect key={r} x="9" y="3" width="6" height="10.5" rx="3" transform={`rotate(${r} 12 12)`} />
        ))}
      </svg>
    );
  if (name === 'Claude')
    return (
      <svg {...common} strokeWidth={1.8}>
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI) / 6;
          const r = i % 2 ? 7.5 : 10;
          return <line key={i} x1={12 + Math.cos(a) * 2.5} y1={12 + Math.sin(a) * 2.5} x2={12 + Math.cos(a) * r} y2={12 + Math.sin(a) * r} />;
        })}
      </svg>
    );
  if (name === 'Gemini')
    return (
      <svg {...common}>
        <path d="M12 2.5c.6 5 3.5 8.6 9.5 9.5-6 .9-8.9 4.5-9.5 9.5-.6-5-3.5-8.6-9.5-9.5 6-.9 8.9-4.5 9.5-9.5Z" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M3.5 10c0-2.6 1.6-4 4.2-4h1.4c1.7 0 2.9 1 2.9 2.6C12 7 13.2 6 14.9 6h1.4c2.6 0 4.2 1.4 4.2 4v4.2c0 2.9-3.8 5.3-8.5 5.3s-8.5-2.4-8.5-5.3Z" />
      <path d="M9.5 12.5v2M14.5 12.5v2" />
    </svg>
  );
}

// Opening sequence: AI prompt → mock app inspection → findings → QA summary → portfolio unlocked.
export default function QaLoader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);

  // Jump straight to the exit (button or Escape).
  const skip = () => {
    const tl = timeline.current;
    if (tl && tl.time() < tl.labels.exit) tl.seek('exit').play();
  };

  // Layout effect: the hidden stages must be hidden before the first paint, or they flash on load.
  useLayoutEffect(() => {
    let alive = true;
    const el = root.current!;
    const $ = (s: string) => el.querySelector<HTMLElement>(s)!;
    // Element box in the viewport (clamped to it), measured when a tween starts.
    const rect = (sel: string) => {
      const t = document.querySelector(sel)!.getBoundingClientRect();
      const top = Math.max(t.top, 0);
      return { x: t.left, y: top, w: t.width, h: Math.max(Math.min(t.bottom, window.innerHeight) - top, 0) };
    };

    const n = { dom: 0, loc: 0, run: 0, bug: 0, enh: 0, pct: 0 };
    const outs = el.querySelectorAll<HTMLElement>('[data-n]');
    const bar = $('[data-bar]');
    const paint = () => {
      outs.forEach((o) => (o.textContent = String(Math.round(n[o.dataset.n as keyof typeof n]))));
      bar.style.transform = `scaleX(${n.pct / 100})`;
    };

    const ctx = gsap.context(() => {
      gsap.set('[data-summary], [data-toast], [data-box], [data-ai-cursor], [data-ripple]', {
        autoAlpha: 0,
      });

      // Ambient motion: floating agents, pulses travelling down the wires.
      gsap.to('[data-agent-glyph]', { y: -6, duration: 1.8, ease: 'sine.inOut', repeat: -1, yoyo: true, stagger: 0.3 });
      gsap.fromTo(
        '[data-pulse]',
        { strokeDashoffset: 0.12 },
        { strokeDashoffset: -1, duration: 1.6, ease: 'none', repeat: -1, stagger: 0.35 },
      );

      // timeScale: the whole run plays 1.3× faster than the times below.
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } }).timeScale(1.3);
      timeline.current = tl;

      // 1 — AI workspace
      tl.from('[data-ws-head]', { autoAlpha: 0, y: 12, duration: 0.6 }, 0.1)
        .from('[data-agent]', { autoAlpha: 0, y: 24, scale: 0.85, stagger: 0.09, duration: 0.8, ease: 'back.out(1.7)' }, 0.2)
        .from('[data-wire]', { autoAlpha: 0, duration: 0.8 }, 0.6)
        .from('[data-prompt]', { autoAlpha: 0, y: 18, duration: 0.8 }, 0.45);

      // 2 — typing, character by character with a human rhythm
      const typed = $('[data-qa-typed]');
      const prompt = qaRun.prompt;
      let t = 0.75;
      for (let i = 1; i <= prompt.length; i++) {
        t += 0.024 + Math.random() * 0.016 + (/[,—.]/.test(prompt[i - 1]) ? 0.14 : 0);
        tl.call(() => (typed.textContent = prompt.slice(0, i)), [], t);
      }

      // Enter
      const enter = t + 0.25;
      tl.to('[data-key]', { scale: 0.86, backgroundColor: '#FF5A1F', borderColor: '#FF5A1F', color: '#0D0D0B', duration: 0.12, ease: 'power2.in' }, enter)
        .to('[data-key]', { scale: 1, duration: 0.4, ease: 'back.out(3)' }, enter + 0.13)
        .to('[data-prompt-box]', { borderColor: 'rgba(255,90,31,0.7)', boxShadow: '0 0 0 6px rgba(255,90,31,0.1)', duration: 0.3 }, enter)
        .set('[data-caret]', { autoAlpha: 0 }, enter)
        .call(() => ($('[data-ws-status]').textContent = `Agent dispatched → ${qaRun.domain}`), [], enter + 0.1)
        .to('[data-ws]', { autoAlpha: 0, y: -24, scale: 0.97, duration: 0.4, ease: 'power2.in' }, enter + 0.35);

      // 3 — the dark workspace fades away: the agent now inspects the real hero, which starts its intro
      const reveal = enter + 0.35;
      tl.to(el, { backgroundColor: 'rgba(13,13,11,0)', duration: 0.6, ease: 'power2.inOut' }, reveal)
        .to('[data-grid], [data-topbar], [data-skip]', { autoAlpha: 0, duration: 0.5 }, reveal)
        .call(() => { onDone(); getLenis()?.stop(); }, [], reveal)
        .from('[data-qa-panel]', { autoAlpha: 0, x: -24, duration: 0.7 }, reveal + 0.6)
        .to('[data-ai-cursor]', { autoAlpha: 1, duration: 0.4 }, reveal + 1);

      // 4 — scanning + locator detection, 5 — findings, 6 — live metrics
      const scan = reveal + 1.2; // let the hero intro settle first
      const at = (i: number) => scan + (i === 0 ? 0 : STEP_FIRST + (i - 1) * STEP);
      const scanEnd = at(qaRun.steps.length) + 0.6; // the last toasts get time to be read
      const status = $('[data-status-text]');
      const cursorLabel = $('[data-cursor-label]');
      const tag = $('[data-tag]');

      tl.to(n, { pct: 100, duration: scanEnd - scan, ease: 'none', onUpdate: paint }, scan);

      let loc = 0;
      let run = 0;
      qaRun.steps.forEach((s, i) => {
        const p = at(i);
        loc += s.locators;
        run += s.scenarios;
        const r = () => rect(s.target);
        tl.call(
          () => {
            status.textContent = s.status;
            cursorLabel.textContent = s.status;
            tag.textContent = s.locator;
            // Keep the cursor label and locator tag inside the window: flip them left near the right edge.
            const b = r();
            const cx = b.x + Math.min(b.w * 0.6, b.w - 10);
            const flipLabel = cx + 20 + cursorLabel.offsetWidth > window.innerWidth;
            cursorLabel.style.left = flipLabel ? 'auto' : '';
            cursorLabel.style.right = flipLabel ? '100%' : '';
            const flipTag = b.x + tag.offsetWidth > window.innerWidth;
            tag.style.left = flipTag ? 'auto' : '';
            tag.style.right = flipTag ? '0' : '';
            tag.style.top = b.y < 26 ? '4px' : '';
          },
          [],
          p,
        )
          .fromTo(status, { autoAlpha: 0.3 }, { autoAlpha: 1, duration: 0.4, immediateRender: false }, p)
          .to(
            '[data-ai-cursor]',
            {
              x: () => r().x + Math.min(r().w * 0.6, r().w - 10),
              y: () => r().y + r().h * 0.55,
              duration: 0.85,
              ease: 'power2.inOut',
            },
            p,
          )
          .to(
            '[data-box]',
            {
              x: () => r().x - 3,
              y: () => r().y - 3,
              width: () => r().w + 6,
              height: () => r().h + 6,
              autoAlpha: 1,
              duration: 0.75,
              ease: 'power2.inOut',
            },
            p + 0.12,
          )
          .to(n, { loc, run, ...(s.dom ? { dom: s.dom } : {}), duration: i === 0 ? 0.8 : 0.5, ease: 'power1.out', onUpdate: paint }, p + 0.3);
        if (s.click)
          tl.set('[data-ripple]', { x: () => r().x + Math.min(r().w * 0.6, r().w - 10), y: () => r().y + r().h * 0.55 }, p + 0.7)
            .fromTo('[data-ripple]', { scale: 0.3, autoAlpha: 0.9 }, { scale: 2.2, autoAlpha: 0, duration: 0.6, ease: 'power2.out', immediateRender: false }, p + 0.7)
            .to('[data-ai-cursor]', { scale: 0.85, duration: 0.1, yoyo: true, repeat: 1 }, p + 0.68);
      });

      let bugCount = 0;
      let enhCount = 0;
      const perStep: Record<string, number> = {};
      qaRun.findings.forEach((f) => {
        // Toasts in a step are 0.4s apart; the silent findings tick the counters in between.
        const key = `${f.step}-${f.toast ? 't' : 's'}`;
        const j = (perStep[key] = (perStep[key] ?? -1) + 1);
        const p = at(f.step) + (f.toast ? 0.3 + j * 0.45 : 0.45 + j * 0.15);
        tl.set(n, { ...(f.kind === 'bug' ? { bug: ++bugCount } : { enh: ++enhCount }), onComplete: paint }, p);
        if (f.toast) {
          const toast = $(`[data-toast="${f.id}"]`);
          tl.fromTo(toast, { autoAlpha: 0, x: 28 }, { autoAlpha: 1, x: 0, duration: 0.6, ease: 'power2.out', immediateRender: false }, p)
            .to(toast, { autoAlpha: 0, y: -10, duration: 0.5, ease: 'power2.inOut' }, p + TOAST_HOLD);
        }
      });

      // 7 — summary
      const summary = scanEnd + 0.1;
      tl.to('[data-ai-cursor], [data-box], [data-toast]', { autoAlpha: 0, duration: 0.3 }, summary)
        .to('[data-qa-panel]', { autoAlpha: 0, y: 12, duration: 0.4 }, summary)
        .to('[data-summary]', { autoAlpha: 1, duration: 0.4 }, summary + 0.1)
        .from('[data-summary-card]', { autoAlpha: 0, y: 32, scale: 0.96, duration: 0.7, ease: 'expo.out' }, summary + 0.15)
        .fromTo('[data-ring]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut', immediateRender: false }, summary + 0.25)
        .from('[data-sum-row]', { autoAlpha: 0, x: -12, stagger: 0.08, duration: 0.35 }, summary + 0.45)
        .from('[data-verified]', { autoAlpha: 0, y: 8, duration: 0.4 }, summary + 0.95);

      // 8 — the overlay fades out, leaving the portfolio
      const exit = summary + 2.1;
      tl.addLabel('exit', exit - 0.4)
        .to('[data-ring-wrap]', { scale: 1.12, duration: 0.2, ease: 'power2.out', yoyo: true, repeat: 1 }, exit - 0.45)
        .call(onDone, [], exit - 0.39) // also covers Skip before the reveal
        .to(el, { autoAlpha: 0, duration: 0.5, ease: 'power2.inOut', onComplete: () => getLenis()?.start() }, exit - 0.2)
        .set(el, { display: 'none' });

      document.fonts.ready.then(() => {
        if (alive) tl.play();
      });
    }, root);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') skip();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      alive = false;
      window.removeEventListener('keydown', onKey);
      timeline.current = null;
      ctx.revert();
    };
    // onDone is stable for the lifetime of the loader
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={root}
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden bg-ink text-paper"
      role="status"
      aria-label="Loading portfolio"
    >
      <p className="sr-only">Loading portfolio: a simulated AI QA agent is inspecting the page.</p>
      <div data-grid className="qa-grid absolute inset-0" aria-hidden />

      <div data-topbar className="label absolute inset-x-0 top-0 z-10 flex justify-between p-[var(--gutter)] text-paper/60" aria-hidden>
        <span>$ qa-agent run --target {qaRun.domain}</span>
      </div>

      {/* 1 — AI workspace */}
      <div data-ws className="absolute inset-0 flex flex-col items-center justify-center px-[var(--gutter)]" aria-hidden>
        <p data-ws-head className="label flex items-center gap-2 text-paper/60">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal" />
          AI QA agent initializing
        </p>
        <ul className="mt-10 grid w-full max-w-xl grid-cols-4 gap-2">
          {qaRun.agents.map((a) => (
            <li key={a} data-agent className="flex flex-col items-center gap-2.5">
              <span
                data-agent-glyph
                className="grid h-14 w-14 place-items-center rounded-2xl border border-paper/15 bg-paper/[0.04] text-paper/85 shadow-[0_0_40px_-12px_rgba(255,90,31,0.45)] sm:h-16 sm:w-16"
              >
                <AgentGlyph name={a} />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-paper/50">{a}</span>
            </li>
          ))}
        </ul>
        {/* Wires from each agent into the prompt */}
        <svg data-wire viewBox="0 0 400 56" preserveAspectRatio="none" className="h-10 w-full max-w-xl sm:h-14">
          {[50, 150, 250, 350].map((x) => (
            <g key={x} fill="none">
              <path d={`M${x} 0 C${x} 30 200 26 200 56`} stroke="rgb(236 234 227 / 0.14)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <path
                data-pulse
                d={`M${x} 0 C${x} 30 200 26 200 56`}
                pathLength={1}
                strokeDasharray="0.12 1"
                stroke="#FF5A1F"
                strokeWidth="1.5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </g>
          ))}
        </svg>
        <div data-prompt className="w-full max-w-2xl">
          <div
            data-prompt-box
            className="flex items-end gap-3 rounded-2xl border border-paper/15 bg-paper/[0.04] p-4 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] sm:p-5"
          >
            <span className="font-mono text-lg leading-snug text-signal">›</span>
            <p className="min-h-[3.2em] flex-1 text-[15px] leading-snug text-paper sm:min-h-[2.8em] sm:text-lg">
              <span data-qa-typed />
              <span data-caret className="caret ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] bg-signal" />
            </p>
            <span
              data-key
              className="flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-paper/20 px-2.5 font-mono text-[11px] text-paper/70"
            >
              <CornerDownLeft size={13} /> <span className="hidden sm:inline">Enter</span>
            </span>
          </div>
          <p data-ws-status className="label mt-3 text-paper/40">
            Autonomous testing environment · ready
          </p>
        </div>
      </div>

      {/* 2 — agent overlays on the real hero */}
      <div data-box className="absolute left-0 top-0 z-10 rounded-sm border border-signal bg-signal/[0.06]" aria-hidden>
        <span
          data-tag
          className="absolute -top-6 left-0 max-w-[70vw] truncate whitespace-nowrap rounded-sm bg-signal px-1.5 py-0.5 font-mono text-[11px] text-ink"
        />
      </div>
      <span data-ripple className="absolute -left-4 -top-4 z-20 h-8 w-8 rounded-full border-2 border-signal" aria-hidden />
      <div data-ai-cursor className="absolute left-0 top-0 z-30 flex items-start" aria-hidden>
        <svg viewBox="0 0 16 16" className="h-4 w-4 drop-shadow">
          <path d="M1 1l5.5 13 2-5.5L14 6.5Z" fill="#FF5A1F" stroke="#0D0D0B" strokeWidth="1" strokeLinejoin="round" />
        </svg>
        <span
          data-cursor-label
          className="absolute left-4 top-3 whitespace-nowrap rounded-full bg-ink px-2 py-0.5 font-mono text-[10px] text-paper shadow-lg"
        />
      </div>

      <div>
          {/* Agent status panel */}
          <div
            data-qa-panel
            className="absolute bottom-[var(--gutter)] left-[var(--gutter)] z-30 w-[min(16rem,calc(100vw-10rem))] rounded-xl border border-paper/15 bg-ink/90 p-4 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur"
          >
            <div className="label flex items-center justify-between text-paper/60">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal" /> AI QA agent
              </span>
              <span className="flex items-center gap-3">
                <span className="tabular-nums text-paper">
                  <span data-n="pct">0</span>%
                </span>
                {/* Skip lives here once the page shows: the bottom-right corner belongs to the profile launcher */}
                <button onClick={skip} className="pointer-events-auto text-paper/50 transition-colors hover:text-signal">
                  Skip →
                </button>
              </span>
            </div>
            <div className="mt-3 h-1 overflow-hidden rounded-full bg-paper/10">
              <div data-bar className="h-full origin-left scale-x-0 rounded-full bg-signal" />
            </div>
            <p data-status-text className="mt-3 truncate text-sm text-paper">
              Attaching to {qaRun.domain}…
            </p>
            <dl className="mt-3 grid gap-x-4 gap-y-1.5 font-mono text-[11px]">
              {METRICS.map(([key, label]) => (
                <div key={key} className="flex items-baseline justify-between gap-2">
                  <dt className="truncate text-paper/50">{label}</dt>
                  <dd
                    data-n={key}
                    className={`tabular-nums ${key === 'bug' ? 'text-signal' : key === 'enh' ? 'text-pass' : 'text-paper'}`}
                  >
                    0
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Findings */}
          {qaRun.findings.filter((f) => f.toast).map((f, i) => {
            const bug = f.kind === 'bug';
            const Icon = bug ? Bug : Lightbulb;
            return (
              <div
                key={f.id}
                data-toast={f.id}
                className={`absolute z-40 w-[min(19rem,calc(100vw-2.5rem))] rounded-lg border border-ink/10 border-l-4 bg-paper text-ink p-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur ${
                  bug ? 'border-l-signal' : 'border-l-pass'
                } ${SLOTS[i % SLOTS.length]}`}
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md ${bug ? 'bg-signal text-ink' : 'bg-ink text-pass'}`}
                  >
                    <Icon size={13} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider">
                      <span className={bug ? 'text-signal' : 'text-emerald-700'}>{f.id}</span>
                      <span className="rounded-full border border-ink/20 px-1.5 py-px text-ink/60">{f.tag}</span>
                    </div>
                    <p className="mt-1 text-[13px] leading-snug text-ink/90">{f.text}</p>
                  </div>
                </div>
              </div>
            );
          })}
      </div>

      {/* 3 — summary */}
      <div data-summary className="absolute inset-0 grid place-items-center bg-ink/70 px-[var(--gutter)] backdrop-blur-sm" aria-hidden>
        <div
          data-summary-card
          className="w-full max-w-md rounded-2xl border border-paper/15 bg-ink-2/95 p-6 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] backdrop-blur sm:p-8"
        >
          <div className="flex items-center gap-5">
            <div data-ring-wrap className="relative grid h-20 w-20 shrink-0 place-items-center sm:h-24 sm:w-24">
              <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
                <circle cx="50" cy="50" r="44" fill="none" stroke="rgb(236 234 227 / 0.1)" strokeWidth="4" />
                <circle
                  data-ring
                  cx="50"
                  cy="50"
                  r="44"
                  fill="none"
                  stroke="#FF5A1F"
                  strokeWidth="4"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset="1"
                />
              </svg>
              <span className="display text-2xl tabular-nums sm:text-3xl">
                100<span className="text-sm">%</span>
              </span>
            </div>
            <div>
              <p className="label text-pass">✓ Run complete</p>
              <p className="display mt-1 text-[2.1rem] uppercase leading-[0.9] sm:text-5xl">Analysis completed!</p>
            </div>
          </div>
          <ul className="mt-6 divide-y divide-paper/10 border-y border-paper/10 text-sm">
            {METRICS.map(([key, , label]) => (
              <li key={key} data-sum-row className="flex items-baseline justify-between py-2">
                <span className="text-paper/70">{label}</span>
                <span
                  className={`display text-xl tabular-nums ${key === 'bug' ? 'text-signal' : key === 'enh' ? 'text-pass' : ''}`}
                >
                  {totals[key]}
                </span>
              </li>
            ))}
          </ul>
          <p data-verified className="label mt-5 flex items-center gap-2 text-paper/70">
            <span className="h-1.5 w-1.5 rounded-full bg-pass" /> Software quality verified. Initializing portfolio…
          </p>
        </div>
      </div>

      <button
        data-skip
        onClick={skip}
        className="label pointer-events-auto absolute bottom-[var(--gutter)] right-[var(--gutter)] z-40 flex items-center gap-2 rounded-full border border-paper/20 px-4 py-2 text-paper/60 transition-colors duration-300 hover:border-paper/60 hover:text-paper"
      >
        Skip intro <ArrowRight size={12} aria-hidden />
      </button>
    </div>
  );
}
