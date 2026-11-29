import { useLayoutEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

type Line = { text: ReactNode; className?: string };

export function LineReveal({
  lines,
  className,
  as: Tag = 'h2',
  delay = 0,
  start = 'top 86%',
  id,
}: {
  lines: Line[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  delay?: number;
  start?: string;
  id?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const inner = el.querySelectorAll<HTMLElement>('[data-line-inner]');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      gsap.set(inner, { yPercent: 0, opacity: 1 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.from(inner, {
        yPercent: 118,
        duration: 1.05,
        ease: 'power3.out',
        stagger: 0.09,
        delay,
        scrollTrigger: { trigger: el, start, once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [delay, start]);

  return (
    <Tag ref={ref} id={id} className={className}>
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden pb-[0.06em]">
          <span data-line-inner className={`block ${line.className ?? ''}`}>
            {line.text}
          </span>
        </span>
      ))}
    </Tag>
  );
}

export function SectionIndex({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-[11px] tracking-[0.2em] text-gold">{index}</span>
      <span className="h-px w-8 bg-gold/50" />
      <span className="label">{label}</span>
    </div>
  );
}
