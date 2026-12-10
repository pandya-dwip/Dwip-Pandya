import { useRef, useState } from 'react';
import { talks } from '../data/content';
import SectionHead from './SectionHead';

export default function Talks() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState({ src: '', alt: '' });
  const open = (src: string, alt: string) => {
    setView({ src, alt });
    dialog.current!.showModal();
  };

  return (
    <section id="talks" className="gutter relative border-t border-paper/10 bg-ink py-24 text-paper md:py-36">
      <SectionHead
        index="02.1"
        label="Talks & workshops"
        title={<>Teaching<br />in public.</>}
        aside={<span>{talks.length} sessions · Ahmedabad Institute of Technology</span>}
      />

      <ol className="grid gap-px overflow-hidden rounded-md bg-paper/10 md:grid-cols-2">
        {talks.map((t) => (
          <li key={t.title} data-reveal="up" className="flex flex-col gap-4 bg-ink p-6 md:p-8">
            <div className="label flex justify-between text-paper/50">
              <span className="text-signal">{t.kind}</span>
              <span>{t.date}</span>
            </div>
            <h3 className="display text-3xl uppercase md:text-4xl">{t.title}</h3>
            <p className="leading-relaxed text-paper/70">{t.summary}</p>
            {t.highlight && <p className="label text-pass">{t.highlight}</p>}
            {t.quote && <p className="font-serif text-lg italic text-paper/80">“{t.quote}”</p>}
            <div className="mt-auto grid gap-2 pt-2" style={{ gridTemplateColumns: `repeat(${t.photos.length}, minmax(0, 1fr))` }}>
              {t.photos.map((src, i) => {
                const alt = `${t.title}, photo ${i + 1}`;
                return (
                  <button key={src} onClick={() => open(src, alt)} aria-label={`Open ${alt}`} className="group overflow-hidden rounded-md bg-paper/5">
                    <img src={src} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ol>

      {/* Native modal: Escape, focus trap and backdrop come for free */}
      <dialog
        ref={dialog}
        onClick={(e) => e.target === e.currentTarget && dialog.current!.close()}
        className="max-h-[90vh] max-w-[min(92vw,1200px)] overflow-visible bg-transparent p-0 backdrop:bg-ink/85 backdrop:backdrop-blur-sm"
      >
        {view.src && <img src={view.src} alt={view.alt} className="max-h-[90vh] w-auto rounded-md" />}
        <button onClick={() => dialog.current!.close()} className="label absolute right-3 top-3 rounded-full bg-ink/85 px-3 py-1.5 text-paper">
          Close ✕
        </button>
      </dialog>
    </section>
  );
}
