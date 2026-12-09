import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, reducedMotion, setLenis } from '../lib/motion';

// Smooth scrolling driven by GSAP's ticker so ScrollTrigger stays in sync.
export default function useLenis() {
  useEffect(() => {
    if (reducedMotion()) return;

    const lenis = new Lenis({ duration: 1.15, touchMultiplier: 1.4 });
    const tick = (time: number) => lenis.raf(time * 1000);

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(lenis);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);
}
