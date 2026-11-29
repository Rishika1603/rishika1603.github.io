import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import Hero from './components/Hero';
import About from './components/About';
import Expertise from './components/Expertise';
import Projects from './components/Projects';
import CaseStudy from './components/CaseStudy';
import Experience from './components/Experience';
import Education from './components/Education';
import Beyond from './components/Beyond';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { getProject } from './data/projects';
import type { Project } from './data/projects';
import { getLenis, setLenis } from './lib/scroll';

gsap.registerPlugin(ScrollTrigger);

type ActiveProject = { project: Project; rect: DOMRect | null };

export default function App() {
  const [active, setActive] = useState<ActiveProject | null>(() => {
    if (typeof window === 'undefined') return null;
    const params = new URLSearchParams(window.location.search);
    const project = getProject(params.get('project'));
    return project ? { project, rect: null } : null;
  });
  const [intro, setIntro] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !new URLSearchParams(window.location.search).get('project');
  });
  const [ready, setReady] = useState(() => !intro);
  const [lenisReady, setLenisReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.1,
    });
    setLenis(lenis);

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    setLenisReady(true);

    return () => {
      gsap.ticker.remove(raf);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      setLenis(null);
      setLenisReady(false);
    };
  }, []);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    const timer = window.setTimeout(refresh, 2400);
    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh).catch(() => undefined);
    }
    return () => {
      window.removeEventListener('load', refresh);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const onPop = () => {
      const params = new URLSearchParams(window.location.search);
      const project = getProject(params.get('project'));
      setActive(project ? { project, rect: null } : null);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    const locked = intro || Boolean(active);
    document.body.style.overflow = locked ? 'hidden' : '';
    if (locked) lenis?.stop();
    else lenis?.start();
  }, [intro, active, lenisReady]);

  const revealHero = useCallback(() => setReady(true), []);
  const finishIntro = useCallback(() => setIntro(false), []);

  const openProject = useCallback((project: Project, rect: DOMRect) => {
    setActive({ project, rect });
    const url = new URL(window.location.href);
    url.searchParams.set('project', project.id);
    window.history.pushState({ project: project.id }, '', url);
  }, []);

  const closeProject = useCallback(() => {
    setActive(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('project');
    window.history.replaceState({}, '', url);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {intro && <Preloader onReveal={revealHero} onDone={finishIntro} />}

      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[400] focus:bg-iris focus:px-3 focus:py-2 focus:text-xs focus:text-void"
      >
        Skip to content
      </a>

      <ScrollToTop />
      <Navbar />

      <main>
        <Hero ready={ready} />
        <About />
        <Expertise />
        <Projects onOpen={openProject} />
        <Experience />
        <Education />
        <Beyond />
        <Contact />
      </main>

      <Footer />

      <AnimatePresence>
        {active && (
          <CaseStudy
            project={active.project}
            originRect={active.rect}
            onClose={closeProject}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
