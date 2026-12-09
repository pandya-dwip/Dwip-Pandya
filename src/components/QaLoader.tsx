import { useLayoutEffect, useRef } from 'react';
import {
  ArrowRight,
  Bug,
  ChartColumn,
  ChevronDown,
  CornerDownLeft,
  Download,
  EyeOff,
  FolderKanban,
  LayoutDashboard,
  Lightbulb,
  Lock,
  Search,
  Settings,
} from 'lucide-react';
import { qaRun } from '../data/content';
import { gsap } from '../lib/motion';

const STEP_FIRST = 0.9; // the DOM sweep gets a little longer than the rest
const STEP = 0.8;
const TOAST_HOLD = 1.9;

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
const SLOTS = [
  'right-2 top-[3%] lg:-right-14',
  'left-2 top-[27%] lg:-left-16',
  'right-2 top-[51%] lg:-right-20',
  'right-2 top-[75%] lg:-right-10',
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

function MockApp() {
  const nav = [
    [LayoutDashboard, 'Dashboard'],
    [FolderKanban, 'Projects'],
    [ChartColumn, 'Reports'],
    [Settings, 'Settings'],
  ] as const;
  const rows = [
    ['#1042', 'Passed', '1m 12s'],
    ['#1041', 'Failed', '58s'],
    ['#1040', 'Passed', '1m 05s'],
  ];
  const field = 'mt-1 flex items-center rounded-md border border-ink/15 bg-paper px-2 py-1.5 lg:px-3 lg:py-2.5';
  return (
    <div className="flex text-[11px] sm:text-xs lg:text-sm">
      <aside data-ui className="hidden w-36 shrink-0 flex-col gap-0.5 border-r border-ink/10 bg-ink/[0.03] p-3 sm:flex lg:w-52 lg:gap-1 lg:p-5">
        <span className="mb-3 flex items-center gap-2 font-semibold lg:mb-5 lg:text-base">
          <span className="grid h-5 w-5 place-items-center rounded bg-ink text-[9px] text-paper">fb</span>
          findbug
        </span>
        {nav.map(([Icon, label], i) => (
          <span
            key={label}
            className={`flex items-center gap-2 rounded-md px-2 py-1.5 lg:px-3 lg:py-2 ${i === 0 ? 'bg-ink text-paper' : 'text-ink/55'}`}
          >
            <Icon size={12} aria-hidden />
            {label}
          </span>
        ))}
      </aside>

      <div className="min-w-0 flex-1 p-3 sm:p-4 lg:p-7">
        <div data-ui className="flex items-center gap-1.5 sm:gap-2">
          <span className="text-[13px] font-semibold sm:text-sm lg:text-xl">Dashboard</span>
          <span className="ml-auto hidden items-center gap-1.5 rounded-md border border-ink/15 px-2 py-1 text-ink/45 md:flex">
            <Search size={11} aria-hidden /> Search…
          </span>
          <span data-qa="range" className="ml-auto flex items-center gap-1 rounded-md border border-ink/15 px-2 py-1 md:ml-0">
            Last 7 days <ChevronDown size={11} aria-hidden />
          </span>
          <span data-qa="export" className="flex items-center gap-1 rounded-md bg-ink px-2 py-1 text-paper">
            <Download size={11} aria-hidden /> Export
          </span>
        </div>

        <div data-ui data-qa="cards" className="mt-3 grid grid-cols-3 gap-2 lg:mt-6 lg:gap-4">
          {[
            ['Active users', '2,481', '+4.2%'],
            ['Sessions', '9,120', '+1.8%'],
          ].map(([label, value, delta]) => (
            <div key={label} className="rounded-lg border border-ink/10 p-2 sm:p-3 lg:p-5">
              <p className="text-[10px] lg:text-xs text-ink/50">{label}</p>
              <p className="mt-1 text-sm font-semibold tabular-nums sm:text-lg lg:mt-2 lg:text-3xl">{value}</p>
              <p className="text-[10px] lg:text-xs text-ink/40">{delta} this week</p>
            </div>
          ))}
          <div className="rounded-lg border border-ink/10 p-2 sm:p-3 lg:p-5">
            <p className="text-[10px] lg:text-xs text-ink/50">Revenue</p>
            <span className="mt-2 block h-3 w-3/4 rounded bg-ink/10" />
            <span className="mt-2 block h-2 w-1/2 rounded bg-ink/10" />
          </div>
        </div>

        <div className="mt-3 grid gap-3 lg:mt-6 lg:gap-4 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div data-ui data-qa="signin" className="rounded-lg border border-ink/10 p-3 lg:p-5">
            <p className="font-semibold">Sign in</p>
            <p className="mt-2 lg:mt-3 text-[10px] lg:text-xs text-ink/50">Email</p>
            <div data-qa="email" className={`${field} text-ink/70`}>
              qa@{qaRun.domain}
            </div>
            <p className="mt-2 lg:mt-3 text-[10px] lg:text-xs text-ink/50">Password</p>
            <div data-qa="password" className={field}>
              <span className="tracking-[0.2em]">••••••••</span>
              <span data-qa="eye" className="ml-auto text-ink/40">
                <EyeOff size={12} aria-hidden />
              </span>
            </div>
            <div data-qa="login" className="mt-3 rounded-md bg-ink py-1.5 text-center lg:mt-5 lg:py-2.5 font-medium text-paper">
              Sign in
            </div>
          </div>

          <div data-ui data-qa="table" className="overflow-hidden rounded-lg border border-ink/10">
            <div className="grid grid-cols-3 border-b border-ink/10 bg-ink/[0.03] px-3 py-2 text-[10px] uppercase tracking-wider lg:px-5 lg:py-3 text-ink/45">
              <span>Run</span>
              <span>Status</span>
              <span className="text-right">Time</span>
            </div>
            {rows.map(([run, status, time]) => (
              <div key={run} className="grid grid-cols-3 border-b border-ink/5 px-3 py-2 last:border-0 lg:px-5 lg:py-4">
                <span className="font-mono">{run}</span>
                <span className="flex items-center gap-1.5">
                  <span className={`h-1.5 w-1.5 rounded-full ${status === 'Passed' ? 'bg-emerald-600' : 'bg-red-600'}`} />
                  {status}
                </span>
                <span className="text-right tabular-nums text-ink/60">{time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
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
    const app = $('[data-app]');

    // Element box relative to the mock app, measured when a tween starts (layout is final by then).
    const rect = (key: string) => {
      const a = app.getBoundingClientRect();
      const t = key === 'app' ? app.getBoundingClientRect() : $(`[data-qa="${key}"]`).getBoundingClientRect();
      return { x: t.left - a.left, y: t.top - a.top, w: t.width, h: t.height };
    };

    const n = { dom: 0, loc: 0, run: 0, bug: 0, enh: 0, pct: 0 };
    const outs = el.querySelectorAll<HTMLElement>('[data-n]');
    const bar = $('[data-bar]');
    const paint = () => {
      outs.forEach((o) => (o.textContent = String(Math.round(n[o.dataset.n as keyof typeof n]))));
      bar.style.transform = `scaleX(${n.pct / 100})`;
    };

    const ctx = gsap.context(() => {
      gsap.set('[data-env], [data-summary], [data-toast], [data-qa-pin], [data-box], [data-ai-cursor], [data-ripple], [data-scanline]', {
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
      const phase = $('[data-phase]');
      const setPhase = (t: string, at: number | string) => tl.call(() => (phase.textContent = t), [], at);

      // 1 — AI workspace
      setPhase('01 / Prompt', 0);
      tl.from('[data-ws-head]', { autoAlpha: 0, y: 12, duration: 0.6 }, 0.1)
        .from('[data-agent]', { autoAlpha: 0, y: 24, scale: 0.85, stagger: 0.09, duration: 0.8, ease: 'back.out(1.7)' }, 0.2)
        .from('[data-wire]', { autoAlpha: 0, duration: 0.8 }, 0.6)
        .from('[data-prompt]', { autoAlpha: 0, y: 18, duration: 0.8 }, 0.45);

      // 2 — typing, character by character with a human rhythm
      const typed = $('[data-qa-typed]');
      const prompt = qaRun.prompt;
      let t = 0.75;
      for (let i = 1; i <= prompt.length; i++) {
        t += 0.017 + Math.random() * 0.014 + (/[,—.]/.test(prompt[i - 1]) ? 0.1 : 0);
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

      // 3 — the dummy app inside a browser window
      const env = enter + 0.7;
      setPhase('02 / Inspect', env);
      tl.set('[data-env]', { autoAlpha: 1 }, env)
        .from('[data-browser]', { autoAlpha: 0, y: 48, scale: 0.96, duration: 1, ease: 'expo.out' }, env)
        .from('[data-ui]', { autoAlpha: 0, y: 10, stagger: 0.05, duration: 0.5 }, env + 0.35)
        .from('[data-qa-panel]', { autoAlpha: 0, x: -24, duration: 0.7 }, env + 0.7)
        .to('[data-ai-cursor]', { autoAlpha: 1, duration: 0.4 }, env + 1);

      // 4 — scanning + locator detection, 5 — findings, 6 — live metrics
      const scan = env + 0.6;
      const at = (i: number) => scan + (i === 0 ? 0 : STEP_FIRST + (i - 1) * STEP);
      const scanEnd = at(qaRun.steps.length) + 0.1;
      const status = $('[data-status-text]');
      const cursorLabel = $('[data-cursor-label]');
      const tag = $('[data-tag]');

      tl.to(n, { pct: 100, duration: scanEnd - scan, ease: 'none', onUpdate: paint }, scan)
        .fromTo('[data-scanline]', { yPercent: -100, autoAlpha: 1 }, { yPercent: 340, duration: 1.6, ease: 'none', repeat: 1, immediateRender: false }, scan)
        .to('[data-scanline]', { autoAlpha: 0, duration: 0.3 }, scan + 3);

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
            const flipLabel = cx + 20 + cursorLabel.offsetWidth > app.clientWidth;
            cursorLabel.style.left = flipLabel ? 'auto' : '';
            cursorLabel.style.right = flipLabel ? '100%' : '';
            const flipTag = b.x + tag.offsetWidth > app.clientWidth;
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
              duration: 0.65,
              ease: 'power3.inOut',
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
              duration: 0.55,
              ease: 'power3.inOut',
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
      let bugPin = 0;
      let toastNo = 0;
      const perStep: Record<string, number> = {};
      qaRun.findings.forEach((f) => {
        // Toasts in a step are 0.4s apart; the silent findings tick the counters in between.
        const key = `${f.step}-${f.toast ? 't' : 's'}`;
        const j = (perStep[key] = (perStep[key] ?? -1) + 1);
        const p = at(f.step) + (f.toast ? 0.3 + j * 0.4 : 0.45 + j * 0.15);
        tl.set(n, { ...(f.kind === 'bug' ? { bug: ++bugCount } : { enh: ++enhCount }), onComplete: paint }, p);
        if (f.toast) {
          const toast = $(`[data-toast="${f.id}"]`);
          const fromRight = SLOTS[toastNo++ % SLOTS.length].includes('right');
          tl.fromTo(toast, { autoAlpha: 0, x: fromRight ? 28 : -28 }, { autoAlpha: 1, x: 0, duration: 0.45, immediateRender: false }, p)
            .to(toast, { autoAlpha: 0, y: -10, duration: 0.35, ease: 'power2.in' }, p + TOAST_HOLD);
        }
        if (f.kind === 'bug' && f.target) {
          const pin = el.querySelectorAll<HTMLElement>('[data-qa-pin]')[bugPin++];
          tl.set(pin, { x: () => rect(f.target!).x + rect(f.target!).w - 7, y: () => rect(f.target!).y - 7 }, p).fromTo(
            pin,
            { scale: 0, autoAlpha: 0 },
            { scale: 1, autoAlpha: 1, duration: 0.45, ease: 'back.out(2.4)', immediateRender: false },
            p,
          );
        }
      });

      // 7 — summary
      const summary = scanEnd + 0.1;
      setPhase('03 / Report', summary);
      tl.to('[data-ai-cursor], [data-box], [data-toast]', { autoAlpha: 0, duration: 0.3 }, summary)
        .to('[data-qa-panel]', { autoAlpha: 0, y: 12, duration: 0.4 }, summary)
        .to('[data-browser]', { scale: 0.94, autoAlpha: 0.2, filter: 'blur(3px)', duration: 0.9, ease: 'power2.inOut' }, summary)
        .set('[data-summary]', { autoAlpha: 1 }, summary + 0.15)
        .from('[data-summary-card]', { autoAlpha: 0, y: 32, scale: 0.96, duration: 0.7, ease: 'expo.out' }, summary + 0.15)
        .fromTo('[data-ring]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut', immediateRender: false }, summary + 0.25)
        .from('[data-sum-row]', { autoAlpha: 0, x: -12, stagger: 0.08, duration: 0.35 }, summary + 0.45)
        .from('[data-verified]', { autoAlpha: 0, y: 8, duration: 0.4 }, summary + 0.95);

      // 8 — grid converges on the ring, then the loader lifts away to reveal the portfolio
      const exit = summary + 1.8;
      tl.addLabel('exit', exit - 0.6);
      setPhase('04 / Unlocked', exit - 0.6);
      tl.to('[data-grid]', { scale: 0.05, autoAlpha: 0, duration: 0.8, ease: 'expo.in' }, exit - 0.6)
        .to('[data-ring-wrap]', { scale: 1.12, duration: 0.2, ease: 'power2.out', yoyo: true, repeat: 1 }, exit - 0.45)
        .to(el, { yPercent: -100, duration: 1, ease: 'expo.inOut', onStart: onDone }, exit)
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
      className="fixed inset-0 z-[100] overflow-hidden bg-ink text-paper"
      role="status"
      aria-label="Loading portfolio"
    >
      <p className="sr-only">Loading portfolio: a simulated AI QA agent is test-driving a demo app.</p>
      <div data-grid className="qa-grid absolute inset-0" aria-hidden />

      <div className="label absolute inset-x-0 top-0 z-10 flex justify-between p-[var(--gutter)] text-paper/60" aria-hidden>
        <span>$ qa-agent run --target {qaRun.domain}</span>
        <span data-phase className="hidden sm:inline" />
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

      {/* 2 — testing environment */}
      <div data-env className="absolute inset-0 flex items-center justify-center px-[var(--gutter)] pb-16 pt-14" aria-hidden>
        <div className="relative w-full max-w-[1000px] lg:max-w-[1180px]">
          <div
            data-browser
            className="overflow-hidden rounded-xl border border-paper/15 bg-ink-2 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]"
          >
            <div className="flex items-center gap-3 border-b border-paper/10 px-3 py-2">
              <span className="flex gap-1.5">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="h-2.5 w-2.5 rounded-full bg-paper/20" />
                ))}
              </span>
              <span className="flex min-w-0 flex-1 items-center gap-1.5 truncate rounded-md bg-paper/[0.06] px-2.5 py-1 font-mono text-[11px] text-paper/70">
                <Lock size={11} className="shrink-0" /> https://{qaRun.domain}/dashboard
              </span>
              <span className="label hidden items-center gap-1.5 text-pass sm:flex">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-pass" /> Agent attached
              </span>
            </div>

            <div data-app className="relative bg-paper text-ink">
              <MockApp />

              {/* Agent overlays */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div
                  data-scanline
                  className="h-[30%] w-full border-b border-signal/60 bg-gradient-to-b from-transparent via-signal/[0.06] to-signal/[0.16]"
                />
              </div>
              <div data-box className="pointer-events-none absolute left-0 top-0 z-10 rounded-sm border border-signal bg-signal/[0.06]">
                <span
                  data-tag
                  className="absolute -top-6 left-0 max-w-[70vw] truncate whitespace-nowrap rounded-sm bg-signal px-1.5 py-0.5 font-mono text-[11px] text-ink"
                />
              </div>
              {bugs.map((b, i) => (
                <span
                  key={b.id}
                  data-qa-pin
                  className="absolute left-0 top-0 z-20 grid h-4 w-4 place-items-center rounded-full bg-signal font-mono text-[9px] font-bold text-ink ring-2 ring-paper"
                >
                  {i + 1}
                </span>
              ))}
              <span data-ripple className="absolute -left-4 -top-4 z-20 h-8 w-8 rounded-full border-2 border-signal" />
              <div data-ai-cursor className="absolute left-0 top-0 z-30 flex items-start">
                <svg viewBox="0 0 16 16" className="h-4 w-4 drop-shadow" aria-hidden>
                  <path d="M1 1l5.5 13 2-5.5L14 6.5Z" fill="#FF5A1F" stroke="#0D0D0B" strokeWidth="1" strokeLinejoin="round" />
                </svg>
                <span
                  data-cursor-label
                  className="absolute left-4 top-3 whitespace-nowrap rounded-full bg-ink px-2 py-0.5 font-mono text-[10px] text-paper shadow-lg"
                />
              </div>
            </div>
          </div>

          {/* Agent status panel */}
          <div
            data-qa-panel
            className="mt-3 rounded-xl border border-paper/15 bg-ink/90 p-4 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur lg:absolute lg:-bottom-10 lg:-left-10 lg:mt-0 lg:w-64"
          >
            <div className="label flex items-center justify-between text-paper/60">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal" /> AI QA agent
              </span>
              <span className="tabular-nums text-paper">
                <span data-n="pct">0</span>%
              </span>
            </div>
            <div className="mt-3 h-1 overflow-hidden rounded-full bg-paper/10">
              <div data-bar className="h-full origin-left scale-x-0 rounded-full bg-signal" />
            </div>
            <p data-status-text className="mt-3 truncate text-sm text-paper">
              Attaching to {qaRun.domain}…
            </p>
            <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 font-mono text-[11px] lg:grid-cols-1">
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
                className={`absolute z-40 w-[min(17rem,calc(100%-1rem))] rounded-lg border border-paper/15 border-l-2 bg-ink-2/95 p-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur ${
                  bug ? 'border-l-signal' : 'border-l-pass'
                } ${SLOTS[i % SLOTS.length]}`}
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md ${bug ? 'bg-signal/15 text-signal' : 'bg-pass/15 text-pass'}`}
                  >
                    <Icon size={13} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider">
                      <span className={bug ? 'text-signal' : 'text-pass'}>{f.id}</span>
                      <span className="rounded-full border border-paper/15 px-1.5 py-px text-paper/60">{f.tag}</span>
                    </div>
                    <p className="mt-1 text-[13px] leading-snug text-paper/90">{f.text}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3 — summary */}
      <div data-summary className="absolute inset-0 grid place-items-center px-[var(--gutter)]" aria-hidden>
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
        onClick={skip}
        className="label absolute bottom-[var(--gutter)] right-[var(--gutter)] z-20 flex items-center gap-2 rounded-full border border-paper/20 px-4 py-2 text-paper/60 transition-colors duration-300 hover:border-paper/60 hover:text-paper"
      >
        Skip intro <ArrowRight size={12} aria-hidden />
      </button>
    </div>
  );
}
