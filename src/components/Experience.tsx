import { useLayoutEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { experienceEntries } from '../data/experience';
import { LineReveal, Reveal, SectionIndex } from './Reveal';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    const el = timelineRef.current;
    const line = lineRef.current;
    if (!el || !line) return;

    if (reduce) {
      gsap.set(line, { scaleY: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top',
          scrollTrigger: {
            trigger: el,
            start: 'top 72%',
            end: 'bottom 62%',
            scrub: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [reduce]);

  return (
    <section id="experience" className="relative border-t border-white/[0.06] py-28 md:py-36">
      <div className="shell">
        <SectionIndex index="05" label="Experience" />

        <div className="mt-10 grid gap-14 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <LineReveal
              as="h2"
              className="display text-[clamp(2.4rem,5vw,4.6rem)] text-chalk"
              lines={[
                { text: "WHERE I'VE" },
                { text: 'built.', className: 'serif-em text-[0.94em] font-normal text-chalk/90' },
              ]}
            />
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-haze">
                A record of the work, the collaboration around it, and what each role taught me
                about shipping systems people depend on.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <a
                href="/Rishika_Vishwakarma_Resume.pdf?v=4"
                download
                className="link-underline mt-8 text-sm"
              >
                Download resume
                <ArrowUpRight size={14} />
              </a>
            </Reveal>
          </div>

          <div ref={timelineRef} className="relative">
            <span
              ref={lineRef}
              className="absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-gold via-iris to-iris/0"
              style={{ transform: 'scaleY(0)' }}
            />

            {experienceEntries.map((entry, index) => (
              <Reveal key={entry.role} delay={index * 0.08}>
                <div className="relative pb-14 pl-8 last:pb-0 md:pl-12">
                  <span className="absolute left-0 top-2 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-gold bg-void" />

                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.18em] text-gold">
                        {entry.period}
                      </p>
                      <h3 className="mt-2 font-serif text-3xl text-chalk md:text-[2.1rem]">
                        {entry.role}
                      </h3>
                      <p className="mt-1 text-sm text-haze">
                        {entry.org} — {entry.location}
                      </p>
                    </div>
                    <span className="tag mt-1">{entry.kind}</span>
                  </div>

                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-chalk/[0.85]">
                    {entry.summary}
                  </p>

                  <ul className="mt-5 max-w-xl space-y-2.5">
                    {entry.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-relaxed text-haze">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-iris" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {entry.collaboration && (
                    <p className="mt-5 max-w-xl border-l border-gold/40 pl-4 text-xs leading-relaxed text-haze">
                      {entry.collaboration}
                    </p>
                  )}

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {entry.stack.map((item) => (
                      <span key={item} className="tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
