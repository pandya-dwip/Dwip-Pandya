import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { profile } from '../data/content';
import useMagnetic from '../hooks/useMagnetic';
import SectionHead from './SectionHead';

const ENDPOINT = 'https://formsubmit.co/ajax/2ecf8b5c263427e6b08d12d030c5579a';

const channels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, copy: profile.email },
  { label: 'Phone', value: profile.phone, href: profile.phoneHref, copy: profile.phone },
  { label: 'GitHub', value: 'pandya-dwip', href: profile.github },
  { label: 'LinkedIn', value: 'in/pandya-dwip', href: profile.linkedin },
];

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState('');
  const mailRef = useMagnetic<HTMLAnchorElement>(0.15);
  const sendRef = useMagnetic<HTMLButtonElement>(0.25);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied(''), 2000);
    } catch {
      /* clipboard unavailable: the link still works */
    }
  };

  const submit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...form, subject: form.subject || `New message from ${form.name} on dwip.in` }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');
    }
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  return (
    <section id="contact" className="gutter relative border-t border-paper/10 bg-ink-2 py-24 text-paper md:py-36">
      <SectionHead
        index="06"
        label="Contact"
        title={<>Let’s build<br />something<br /><span className="text-signal">unbreakable.</span></>}
        aside={<span>{profile.availability}</span>}
      />

      <p data-reveal="up" className="mb-8 max-w-xl text-lg text-paper/70">
        Have an automation challenge, a pipeline bottleneck, or want to talk quality engineering? Drop me a message or
        reach me directly.
      </p>

      <a
        ref={mailRef}
        href={`mailto:${profile.email}`}
        data-reveal="up"
        className="group inline-flex max-w-full items-center gap-3 text-[clamp(1.6rem,5.4vw,5.5rem)] font-semibold leading-none tracking-[-0.04em]"
      >
        <span className="link-draw truncate transition-colors duration-300 group-hover:text-signal">{profile.email}</span>
        <ArrowUpRight className="h-[0.8em] w-[0.8em] shrink-0 transition-transform duration-500 ease-expo group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
      </a>

      <div className="mt-20 grid gap-16 lg:grid-cols-12">
        <ul className="lg:col-span-5" data-reveal="up">
          {channels.map((c) => (
            <li key={c.label} className="flex items-center justify-between gap-4 border-t border-paper/15 py-4 last:border-b">
              <span className="label w-20 shrink-0 text-paper/60">{c.label}</span>
              <a
                href={c.href}
                {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="link-draw min-w-0 flex-1 truncate font-medium transition-colors hover:text-signal"
              >
                {c.value}
              </a>
              {c.copy ? (
                <button
                  onClick={() => copy(c.copy!)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-paper/25 transition-colors hover:border-signal hover:bg-signal hover:text-ink"
                  aria-label={`Copy ${c.label.toLowerCase()}`}
                >
                  {copied === c.copy ? <Check size={15} /> : <Copy size={15} />}
                </button>
              ) : (
                <ArrowUpRight size={18} className="mx-[9px] shrink-0" aria-hidden />
              )}
            </li>
          ))}
          <li className="sr-only" aria-live="polite">
            {copied ? 'Copied to clipboard' : ''}
          </li>
        </ul>

        <form onSubmit={submit} className="grid gap-8 sm:grid-cols-2 lg:col-span-7" data-reveal="up">
          <label className="block">
            <span className="label text-paper/60">Name</span>
            <input required name="name" autoComplete="name" value={form.name} onChange={set('name')} className="field" />
          </label>
          <label className="block">
            <span className="label text-paper/60">Email</span>
            <input required type="email" name="email" autoComplete="email" value={form.email} onChange={set('email')} className="field" />
          </label>
          <label className="block sm:col-span-2">
            <span className="label text-paper/60">Subject (optional)</span>
            <input name="subject" value={form.subject} onChange={set('subject')} className="field" />
          </label>
          <label className="block sm:col-span-2">
            <span className="label text-paper/60">Message</span>
            <textarea required name="message" rows={4} value={form.message} onChange={set('message')} className="field resize-none" />
          </label>
          <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
            <button
              ref={sendRef}
              type="submit"
              disabled={status === 'sending'}
              className="btn border-signal bg-signal text-ink [--btn-fill:#ECEAE3] disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent ✓' : 'Send message'}
              <ArrowUpRight size={16} aria-hidden />
            </button>
            <p role="status" className="font-mono text-xs text-paper/70">
              {status === 'sent' && 'Thanks — your message is on its way.'}
              {status === 'error' && 'Something went wrong. Please email me directly.'}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
