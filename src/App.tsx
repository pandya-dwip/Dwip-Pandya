import { useEffect, useRef, useState } from 'react';
import { gsap, reducedMotion } from './lib/motion';
import useLenis from './hooks/useLenis';
import useReveals from './hooks/useReveals';
import Loader from './components/Loader';
import QaLoader from './components/QaLoader';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Talks from './components/Talks';
import Projects from './components/Projects';
import Approach from './components/Approach';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProfileCard from './components/ProfileCard';

export default function App() {
  const [ready, setReady] = useState(false);
  // AI QA intro on every load; reduced-motion visitors get the short loader.
  const [intro] = useState(() => !reducedMotion());
  const progress = useRef<HTMLDivElement>(null);

  useLenis();
  useReveals(ready);

  // Hold scroll while the loader runs.
  useEffect(() => {
    document.documentElement.style.overflow = ready ? '' : 'hidden';
  }, [ready]);

  // Page scroll progress.
  useEffect(() => {
    const tween = gsap.fromTo(
      progress.current,
      { scaleX: 0 },
      { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <>
      {intro ? <QaLoader onDone={() => setReady(true)} /> : <Loader onDone={() => setReady(true)} />}
      <Cursor />
      <div ref={progress} className="fixed inset-x-0 top-0 z-[55] h-[2px] origin-left scale-x-0 bg-signal" aria-hidden />
      <Navbar />
      <main id="main">
        <Hero ready={ready} />
        <About />
        <Experience />
        <Talks />
        <Skills />
        <Projects />
        <Approach />
        <Contact />
      </main>
      <Footer />
      <ProfileCard ready={ready} />
      <div className="grain" aria-hidden />
    </>
  );
}
