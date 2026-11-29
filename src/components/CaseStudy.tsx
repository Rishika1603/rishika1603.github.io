import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, X } from 'lucide-react';
import type { Project } from '../data/projects';
import ProjectVisual from './ProjectVisual';
import Architecture from './Architecture';

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'The problem' },
  { id: 'solution', label: 'The solution' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'technology', label: 'Technology choices' },
  { id: 'contribution', label: 'My contribution' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'decisions', label: 'Decisions' },
  { id: 'outcomes', label: 'Outcomes' },
  { id: 'learnings', label: 'Learnings' },
];

function Block({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-white/10 pt-8">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-[10px] tracking-[0.16em] text-gold">{index}</span>
        <h2 className="text-[12px] tracking-[0.2em] text-chalk">{title.toUpperCase()}</h2>
      </div>
      <div className="mt-4 max-w-2xl text-sm leading-relaxed text-haze">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-iris" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function CaseStudy({
  project,
  originRect,
  onClose,
}: {
  project: Project;
  originRect: DOMRect | null;
  onClose: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const clip = originRect
    ? `inset(${Math.max(0, Math.round(originRect.top))}px ${Math.max(
        0,
        Math.round(window.innerWidth - originRect.right)
      )}px ${Math.max(0, Math.round(window.innerHeight - originRect.bottom))}px ${Math.max(
        0,
        Math.round(originRect.left)
      )}px)`
    : 'inset(0px 0px 0px 0px)';

  const scrollTo = (id: string) => {
    const target = overlayRef.current?.querySelector(`#${id}`);
    target?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <motion.div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-title"
      data-lenis-prevent
      initial={reduce ? false : { clipPath: clip }}
      animate={{ clipPath: 'inset(0px 0px 0px 0px)' }}
      exit={reduce ? { opacity: 0 } : { clipPath: clip }}
      transition={{ duration: reduce ? 0.2 : 0.62, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[200] overflow-y-auto bg-void"
    >
      <div className="sticky top-0 z-30 border-b border-white/10 bg-void/[0.85] backdrop-blur-xl">
        <div className="shell flex h-16 items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-haze transition-colors hover:text-chalk"
          >
            <ArrowLeft size={14} />
            BACK TO WORK
          </button>
          <span className="hidden font-mono text-[10px] tracking-[0.16em] text-haze sm:block">
            {project.index} / {project.title.toUpperCase()}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] text-chalk transition-colors hover:border-iris hover:text-iris"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: reduce ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="shell pt-14 md:pt-20">
          <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-haze">
            <span className="text-gold">{project.index}</span>
            <span className="h-px w-8 bg-gold/50" />
            <span>{project.category.toUpperCase()}</span>
            <span className="h-1 w-1 rounded-full bg-gold" />
            <span>{project.status.toUpperCase()}</span>
          </div>

          <h1
            id="case-title"
            className="display mt-6 text-[clamp(2.6rem,6.2vw,5.6rem)] text-chalk"
          >
            {project.title}
          </h1>
          <p className="mt-3 font-serif text-2xl text-haze md:text-3xl">{project.subtitle}</p>

          <div className="mt-9 grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
            <p className="max-w-2xl text-base leading-relaxed text-chalk/90 md:text-lg">
              {project.summary}
            </p>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 self-start border-l border-white/10 pl-6">
              <div>
                <dt className="label">Year</dt>
                <dd className="mt-1 text-sm text-chalk">{project.year}</dd>
              </div>
              <div>
                <dt className="label">Role</dt>
                <dd className="mt-1 text-sm text-chalk">Design &amp; build</dd>
              </div>
              <div className="col-span-2">
                <dt className="label">Stack</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="shell mt-12">
          <div className="relative aspect-[16/8] overflow-hidden border border-white/10">
            <ProjectVisual project={project} />
          </div>
        </div>

        <div className="shell grid gap-14 py-16 lg:grid-cols-[0.32fr_0.68fr] lg:gap-16">
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <p className="label text-gold">Case study</p>
              <nav className="mt-5 space-y-1.5" aria-label="Case study sections">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => scrollTo(section.id)}
                    className="block text-left font-mono text-[10px] tracking-[0.12em] text-haze transition-colors hover:text-chalk"
                  >
                    {section.label.toUpperCase()}
                  </button>
                ))}
              </nav>
              {project.links.length > 0 && (
                <div className="mt-8 flex flex-col gap-2">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline text-xs"
                    >
                      {link.label}
                      <ArrowUpRight size={12} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </aside>

          <div className="space-y-14">
            <Block id="overview" index="01" title="Overview">
              <p>{project.overview}</p>
            </Block>

            <Block id="problem" index="02" title="The problem">
              <p>{project.problem}</p>
            </Block>

            <Block id="solution" index="03" title="The solution">
              <p>{project.solution}</p>
            </Block>

            <section id="architecture" className="scroll-mt-24 border-t border-white/10 pt-8">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[10px] tracking-[0.16em] text-gold">04</span>
                <h2 className="text-[12px] tracking-[0.2em] text-chalk">SYSTEM ARCHITECTURE</h2>
              </div>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-haze">
                How the pieces fit together, from the interface down to storage and runtime.
              </p>
              <div className="mt-6">
                <Architecture layers={project.architecture} />
              </div>
            </section>

            <Block id="technology" index="05" title="Technology choices">
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {project.tech.map((item) => (
                  <li key={item.name} className="grid gap-1 py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                    <span className="font-mono text-[11px] text-chalk">{item.name}</span>
                    <span className="text-sm text-haze">{item.reason}</span>
                  </li>
                ))}
              </ul>
            </Block>

            <Block id="contribution" index="06" title="My contribution">
              <Bullets items={project.contribution} />
            </Block>

            <Block id="challenges" index="07" title="Challenges">
              <div className="space-y-6">
                {project.challenges.map((item) => (
                  <div key={item.title}>
                    <h3 className="text-sm text-chalk">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-haze">{item.detail}</p>
                  </div>
                ))}
              </div>
            </Block>

            <Block id="decisions" index="08" title="Engineering decisions">
              <div className="space-y-6">
                {project.decisions.map((item) => (
                  <div key={item.title}>
                    <h3 className="text-sm text-chalk">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-haze">{item.detail}</p>
                  </div>
                ))}
              </div>
            </Block>

            <Block id="outcomes" index="09" title="Outcomes">
              <Bullets items={project.outcomes} />
            </Block>

            <Block id="learnings" index="10" title="Learnings">
              <Bullets items={project.learnings} />
            </Block>

            <div className="border-t border-white/10 pt-8">
              {project.links.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost"
                    >
                      {link.label}
                      <ArrowUpRight size={14} />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="font-mono text-[10px] leading-relaxed tracking-[0.12em] text-haze">
                  {project.note ?? 'Internal build — details available on request.'}
                </p>
              )}

              <button
                type="button"
                onClick={onClose}
                className="mt-10 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-haze transition-colors hover:text-chalk"
              >
                <ArrowLeft size={14} />
                BACK TO SELECTED WORK
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
