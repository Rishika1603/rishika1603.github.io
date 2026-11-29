import { useLayoutEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '../data/projects';
import type { Project } from '../data/projects';
import ProjectVisual from './ProjectVisual';
import { Reveal } from './Reveal';

gsap.registerPlugin(ScrollTrigger);

function IntroPanel() {
  return (
    <div className="flex w-full shrink-0 flex-col justify-center lg:w-[34vw] lg:max-w-[430px] lg:pr-10">
      <Reveal>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] tracking-[0.2em] text-gold">04</span>
          <span className="h-px w-8 bg-gold/50" />
          <span className="label">Selected Work</span>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="display mt-8 text-[clamp(2.6rem,5.4vw,5rem)] text-chalk">
          SYSTEMS BUILT
          <span className="serif-em mt-1 block text-[0.86em] font-normal leading-[1.02] text-chalk/90">
            with intent.
          </span>
        </h2>
      </Reveal>
      <Reveal delay={0.16}>
        <p className="mt-6 max-w-sm text-sm leading-relaxed text-haze">
          Four builds that show how I think about retrieval, validation, compliance and delivery.
          Open any case study for the architecture and the decisions behind it.
        </p>
      </Reveal>
      <Reveal delay={0.24}>
        <div className="mt-8 flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-haze">
          <span className="h-px w-10 bg-iris/60" />
          SCROLL TO EXPLORE
        </div>
      </Reveal>
    </div>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project, rect: DOMRect) => void;
}) {
  return (
    <article className="group relative w-full shrink-0 lg:w-[46vw] lg:max-w-[720px]">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Open ${project.title} case study`}
        onClick={(event) => onOpen(project, event.currentTarget.getBoundingClientRect())}
        className="absolute inset-0 z-20 rounded-[2px]"
      />

      <div className="relative overflow-hidden border border-white/10 bg-graphite transition-colors duration-500 group-hover:border-iris/40">
        <div className="relative aspect-[16/9] overflow-hidden">
          <ProjectVisual
            project={project}
            className="transition-transform duration-[900ms] ease-out group-hover:scale-[1.045]"
          />
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-serif text-[7.5rem] leading-none text-chalk/[0.07]">
            {project.index}
          </span>
          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-5 font-mono text-[9px] tracking-[0.18em] text-chalk/70">
            <span>{project.category.toUpperCase()}</span>
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-gold" />
              {project.status.toUpperCase()}
            </span>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
            <span className="inline-flex translate-y-2 items-center gap-2 border border-white/25 bg-void/50 px-3 py-2 font-mono text-[10px] tracking-[0.12em] text-chalk opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              VIEW CASE STUDY
              <ArrowUpRight size={12} />
            </span>
            <span className="font-mono text-[10px] tracking-[0.16em] text-haze">
              {project.year}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-start justify-between gap-6">
        <div>
          <h3 className="font-serif text-3xl text-chalk transition-colors duration-300 group-hover:text-iris md:text-4xl">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-haze">{project.subtitle}</p>
        </div>
        <span className="mt-1 shrink-0 font-mono text-[10px] tracking-[0.16em] text-gold">
          {project.index}
        </span>
      </div>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-haze">{project.summary}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 5).map((item) => (
          <span key={item} className="tag">
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Projects({
  onOpen,
}: {
  onOpen: (project: Project, rect: DOMRect) => void;
}) {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    if (reduce) return;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 72);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${getDistance() + window.innerHeight * 0.25}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [reduce]);

  useLayoutEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 700);
    return () => window.clearTimeout(id);
  }, []);

  const stacked = Boolean(reduce);

  return (
    <section id="projects" className="relative border-t border-white/[0.06]">
      <div
        ref={pinRef}
        className="relative lg:h-[100svh] lg:overflow-hidden"
      >
        <div
          ref={trackRef}
          className={
            stacked
              ? 'grid gap-16 px-6 py-24 md:px-10 md:grid-cols-2 lg:gap-x-10 lg:gap-y-20 lg:px-[6vw]'
              : 'flex flex-col gap-16 px-6 py-24 md:px-10 lg:h-full lg:flex-row lg:items-center lg:gap-10 lg:px-[6vw] lg:py-0 lg:pr-[16vw]'
          }
        >
          {stacked ? (
            <div className="md:col-span-2 md:max-w-2xl">
              <IntroPanel />
            </div>
          ) : (
            <IntroPanel />
          )}
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={onOpen} />
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-6 hidden items-center justify-between gap-6 px-[6vw] lg:flex">
          <span className="font-mono text-[10px] tracking-[0.2em] text-haze">
            SELECTED WORK / 04
          </span>
          <span className="relative h-px w-44 overflow-hidden bg-white/10">
            <span
              ref={barRef}
              className="absolute inset-0 origin-left bg-iris"
              style={{ transform: 'scaleX(0)' }}
            />
          </span>
          <span className="font-mono text-[10px] tracking-[0.2em] text-haze">SCROLL</span>
        </div>
      </div>
    </section>
  );
}
