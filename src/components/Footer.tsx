import { ArrowUp } from 'lucide-react';
import { nav, profile } from '../data/content';
import { scrollToId } from '../lib/motion';
import useMagnetic from '../hooks/useMagnetic';
import LocalTime from './LocalTime';

export default function Footer() {
  const topRef = useMagnetic<HTMLButtonElement>(0.4);

  return (
    <footer className="relative overflow-hidden border-t border-paper/10 bg-ink pt-20 text-paper">
      <div className="gutter grid grid-cols-2 gap-10 md:grid-cols-12">
        <nav aria-label="Footer" className="md:col-span-3">
          <p className="label mb-4 text-paper/50">Index</p>
          <ul className="space-y-1.5">
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(n.id);
                  }}
                  className="link-draw"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <p className="label mb-4 text-paper/50">Elsewhere</p>
          <ul className="space-y-1.5">
            <li><a className="link-draw" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a className="link-draw" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a className="link-draw" href={`mailto:${profile.email}`}>Email</a></li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="label mb-4 text-paper/50">Local time</p>
          <p>{profile.location}</p>
          <p className="text-paper/60"><LocalTime /></p>
        </div>
        <div className="flex items-start md:col-span-3 md:justify-end">
          <button
            ref={topRef}
            onClick={() => scrollToId('top')}
            className="flex h-24 w-24 flex-col items-center justify-center gap-1 rounded-full border border-paper/25 transition-colors duration-500 hover:border-signal hover:bg-signal hover:text-ink"
          >
            <ArrowUp size={18} aria-hidden />
            <span className="label">Top</span>
          </button>
        </div>
      </div>

      <p data-reveal="lines" className="display mt-20 select-none whitespace-nowrap text-center text-[23vw] uppercase leading-[0.78]" aria-hidden>
        Dwip Pandya
      </p>
      <div className="gutter label flex flex-wrap justify-between gap-2 border-t border-paper/15 py-5 text-paper/50">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>All tests passing</span>
      </div>
    </footer>
  );
}
