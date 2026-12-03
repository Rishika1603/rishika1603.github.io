import { useLayoutEffect, useRef } from 'react';
import type { PointerEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import gsap from 'gsap';
import ParticleField from './ParticleField';
import HeroVideo from './HeroVideo';
import { scrollToId } from '../lib/scroll';

function HeroLine({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`block ${className}`}>
      {text.split(' ').map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom">
          <span data-hero-word className="inline-block pr-[0.16em]">
            {word}
          </span>
        </span>
      ))}
    </span>
  );
}

function Orbit({ reverse = false, className = '' }: { reverse?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 520 520" className={className} aria-hidden="true">
      <circle cx="260" cy="260" r="250" fill="none" stroke="rgba(243,241,245,0.07)" />
      <circle
        cx="260"
        cy="260"
        r="202"
        fill="none"
        stroke="rgba(149,117,255,0.18)"
        strokeDasharray="2 7"
      />
      <circle cx="260" cy="260" r="152" fill="none" stroke="rgba(217,168,91,0.18)" />
      <circle cx="260" cy="10" r="4" fill="#D9A85B" />
      <circle cx="462" cy="260" r="3" fill="#9575FF" />
      <circle cx="260" cy="108" r="2.5" fill="rgba(243,241,245,0.45)" />
      <circle cx="110" cy="360" r="2" fill="rgba(217,168,91,0.6)" />
      <g className={reverse ? 'animate-spin-reverse' : 'animate-spin-slow'} style={{ transformOrigin: '260px 260px' }}>
        <circle cx="260" cy="10" r="2" fill="rgba(149,117,255,0.7)" />
      </g>
    </svg>
  );
}

export default function Hero({ ready }: { ready: boolean }) {
  const rootRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 55, damping: 20 });
  const sy = useSpring(my, { stiffness: 55, damping: 20 });
  const portraitX = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const portraitY = useTransform(sy, [-0.5, 0.5], [-10, 10]);
  const orbitX = useTransform(sx, [-0.5, 0.5], [10, -10]);
  const orbitY = useTransform(sy, [-0.5, 0.5], [7, -7]);

  useLayoutEffect(() => {
    if (!ready) return;
    const el = rootRef.current;
    if (!el) return;

    const words = el.querySelectorAll('[data-hero-word]');
    const portrait = el.querySelector('[data-hero-portrait]');
    const fades = el.querySelectorAll('[data-hero-fade]');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set([...words, ...fades], { clearProps: 'all' });
      if (portrait) gsap.set(portrait, { clipPath: 'inset(0%)' });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from(words, { yPercent: 122, opacity: 0, duration: 1.05, stagger: 0.045 })
      .fromTo(
        portrait,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power3.inOut' },
        0.1
      )
      .from(fades, { y: 18, opacity: 0, duration: 0.8, stagger: 0.09 }, 0.55);

    return () => {
      tl.kill();
    };
  }, [ready]);

  const handlePointer = (event: PointerEvent<HTMLElement>) => {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="home"
      ref={rootRef}
      onPointerMove={handlePointer}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16 lg:pt-28"
    >
      <HeroVideo src="/port2.mp4" fallback="/profile.jpg" />
      <ParticleField className="absolute inset-0 h-full w-full opacity-70" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(243,241,245,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(243,241,245,0.05) 1px, transparent 1px)',
          backgroundSize: '84px 84px',
          maskImage: 'radial-gradient(75% 65% at 50% 42%, black 20%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(75% 65% at 50% 42%, black 20%, transparent 78%)',
        }}
      />

      <div className="pointer-events-none absolute -right-24 top-[8%] h-[460px] w-[460px] rounded-full bg-gold/10 blur-[120px]" />
      <div className="pointer-events-none absolute -left-32 bottom-[6%] h-[420px] w-[420px] rounded-full bg-iris/10 blur-[120px]" />

      <div className="shell relative grid w-full items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div className="relative z-10">
          <div
            data-hero-fade
            className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] tracking-[0.18em] text-haze sm:text-[11px]"
          >
            <span className="text-chalk">RISHIKA VISHWAKARMA</span>
            <span className="hidden h-3 w-px bg-white/20 sm:block" />
            <span>AI ENGINEER</span>
            <span className="text-gold">/</span>
            <span>FULL-STACK DEVELOPER</span>
          </div>

          <h1 className="display mt-6 text-[clamp(2.7rem,6.7vw,6.2rem)] text-chalk">
            <HeroLine text="BUILDING" />
            <HeroLine text="INTELLIGENT" />
            <HeroLine text="SYSTEMS." />
            <HeroLine
              text="Engineering real-world AI."
              className="serif-em mt-3 text-[0.6em] font-normal leading-[1.05] text-chalk/90"
            />
          </h1>

          <p data-hero-fade className="mt-7 max-w-xl text-[15px] leading-relaxed text-haze sm:text-base">
            I build intelligent applications and scalable backend systems using Python, FastAPI and
            modern AI technologies. From understanding complex requirements to engineering practical
            solutions, I enjoy turning ideas into working products.
          </p>

          <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => scrollToId('projects')} className="btn btn-primary group">
              Explore Projects
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
            <button type="button" onClick={() => scrollToId('contact')} className="btn btn-ghost">
              Let&apos;s Connect
            </button>
          </div>

          <div data-hero-fade className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href="https://github.com/Rishika1603"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-haze transition-colors hover:text-chalk"
            >
              <Github size={14} className="text-gold" />
              GITHUB
            </a>
            <a
              href="https://www.linkedin.com/in/rishika-vishwakarma-294108213"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-haze transition-colors hover:text-chalk"
            >
              <Linkedin size={14} className="text-gold" />
              LINKEDIN
            </a>
            <a
              href="mailto:rishikavish16@gmail.com"
              className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-haze transition-colors hover:text-chalk"
            >
              <Mail size={14} className="text-gold" />
              EMAIL
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[420px] lg:max-w-[440px]">
          <motion.div
            style={{ x: orbitX, y: orbitY }}
            className="pointer-events-none absolute -inset-[16%] flex items-center justify-center"
          >
            <Orbit className="h-full w-full opacity-80" />
            <Orbit reverse className="absolute inset-[10%] opacity-60" />
          </motion.div>

          <motion.div style={{ x: portraitX, y: portraitY }} className="relative">
            <div
              data-hero-portrait
              className="relative aspect-[4/5] overflow-hidden border border-white/[0.12] bg-graphite shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]"
            >
              <img
                src="/profile.jpg"
                alt="Portrait of Rishika Vishwakarma"
                className="h-full w-full object-cover object-[50%_26%]"
                style={{ filter: 'contrast(1.06) saturate(0.92) brightness(0.95)' }}
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/5 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-void/[0.45] via-transparent to-transparent" />
              <div
                className="absolute inset-0 mix-blend-soft-light"
                style={{
                  background:
                    'linear-gradient(118deg, transparent 42%, rgba(217,168,91,0.55) 76%, transparent 100%)',
                }}
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                <div>
                  <p className="font-mono text-[9px] tracking-[0.22em] text-gold">AI ENGINEER</p>
                  <p className="mt-1 font-serif text-xl leading-none text-chalk">Rishika Vishwakarma</p>
                </div>
                <span className="font-mono text-[9px] tracking-[0.16em] text-haze">MUMBAI, IN</span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between font-mono text-[9px] tracking-[0.18em] text-haze">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-gold" />
                CINEMATIC ENGINEERING
              </span>
              <span>PORTFOLIO — 2026</span>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex">
        <span className="font-mono text-[9px] tracking-[0.3em] text-haze">SCROLL</span>
        <span className="relative h-10 w-px overflow-hidden bg-white/10">
          <span className="absolute inset-x-0 top-0 h-full animate-scroll-cue bg-gold" />
        </span>
      </div>
    </section>
  );
}
