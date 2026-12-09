import { useEffect, useRef } from 'react';
import { gsap, finePointer, reducedMotion } from '../lib/motion';

// Dot + trailing ring. The ring grows over interactive elements and shows a
// label for anything marked data-cursor="Label".
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!finePointer() || reducedMotion()) return;
    const d = dot.current!;
    const r = ring.current!;
    const l = label.current!;
    document.documentElement.classList.add('has-cursor');
    gsap.set([d, r], { xPercent: -50, yPercent: -50 });

    // Dot tracks the pointer exactly; the ring trails slightly.
    const dx = gsap.quickSetter(d, 'x', 'px');
    const dy = gsap.quickSetter(d, 'y', 'px');
    const rx = gsap.quickTo(r, 'x', { duration: 0.35, ease: 'power3.out' });
    const ry = gsap.quickTo(r, 'y', { duration: 0.35, ease: 'power3.out' });

    let shown = false;
    const move = (e: PointerEvent) => {
      if (!shown) {
        shown = true;
        gsap.set([d, r], { x: e.clientX, y: e.clientY });
        gsap.to([d, r], { autoAlpha: 1, duration: 0.3 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };

    const over = (e: PointerEvent) => {
      const target = (e.target as Element).closest<HTMLElement>('a, button, [data-cursor], input, textarea');
      const text = target?.dataset.cursor ?? '';
      const field = !!target?.matches('input, textarea');
      l.textContent = text;
      const size = text ? 84 : target && !field ? 60 : 36;
      gsap.to(r, {
        width: size,
        height: size,
        backgroundColor: text ? '#FF5A1F' : 'rgba(255,90,31,0)',
        borderColor: text ? 'rgba(255,90,31,0)' : 'rgba(140,140,134,0.9)',
        duration: 0.3,
      });
      gsap.to(d, { autoAlpha: field || text ? 0 : 1, duration: 0.2 });
      gsap.to(l, { autoAlpha: text ? 1 : 0, duration: 0.2 });
    };

    const leaveWindow = () => {
      shown = false;
      gsap.to([d, r], { autoAlpha: 0, duration: 0.3 });
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over);
    document.documentElement.addEventListener('pointerleave', leaveWindow);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.documentElement.removeEventListener('pointerleave', leaveWindow);
      gsap.killTweensOf([d, r, l]);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[90]">
      <div
        ref={ring}
        className="invisible absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(140,140,134,0.9)]"
      >
        <span ref={label} className="invisible font-mono text-[11px] font-medium uppercase tracking-widest text-ink" />
      </div>
      <div ref={dot} className="invisible absolute left-0 top-0 h-2 w-2 rounded-full bg-paper mix-blend-difference" />
    </div>
  );
}
