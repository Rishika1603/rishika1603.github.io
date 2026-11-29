import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { skillGroups } from '../data/skills';
import { LineReveal, Reveal, SectionIndex } from './Reveal';

function Schematic() {
  return (
    <svg
      viewBox="0 0 240 170"
      className="pointer-events-none absolute right-4 top-4 h-32 w-44 opacity-50"
      aria-hidden="true"
    >
      <motion.path
        d="M24 132 L82 96 L138 118 L196 46"
        fill="none"
        stroke="rgba(149,117,255,0.5)"
        strokeWidth="1"
        strokeDasharray="2 6"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, ease: 'easeInOut' }}
      />
      <motion.path
        d="M24 132 L82 96 L138 118 L196 46"
        fill="none"
        stroke="rgba(217,168,91,0.35)"
        strokeWidth="1"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, ease: 'easeInOut', delay: 0.15 }}
      />
      {[
        [24, 132],
        [82, 96],
        [138, 118],
        [196, 46],
      ].map(([cx, cy], index) => (
        <motion.circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={index === 3 ? 4 : 2.5}
          fill={index === 3 ? '#D9A85B' : '#9575FF'}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.5 + index * 0.12 }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />
      ))}
    </svg>
  );
}

export default function Expertise() {
  const [activeId, setActiveId] = useState(skillGroups[0].id);
  const active = skillGroups.find((group) => group.id === activeId) ?? skillGroups[0];

  return (
    <section id="expertise" className="relative border-t border-white/[0.06] py-28 md:py-36">
      <div className="shell">
        <SectionIndex index="03" label="Technical Expertise" />

        <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <LineReveal
            as="h2"
            className="display text-[clamp(2.4rem,5.2vw,4.8rem)] text-chalk"
            lines={[
              { text: 'THE STACK,' },
              { text: 'in depth.', className: 'serif-em text-[0.9em] font-normal text-chalk/90' },
            ]}
          />
          <Reveal delay={0.1}>
            <p className="max-w-xs text-sm leading-relaxed text-haze md:text-right">
              Five layers I work across. Choose a layer to see the tools and how they connect.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="lg:pt-1">
            {skillGroups.map((group) => {
              const isActive = group.id === activeId;
              return (
                <button
                  key={group.id}
                  type="button"
                  onMouseEnter={() => setActiveId(group.id)}
                  onFocus={() => setActiveId(group.id)}
                  onClick={() => setActiveId(group.id)}
                  aria-pressed={isActive}
                  className={`group flex w-full items-center justify-between gap-4 border-t border-white/10 py-5 text-left transition-colors duration-300 ${
                    isActive ? 'text-chalk' : 'text-haze hover:text-chalk'
                  }`}
                >
                  <span className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-[10px] transition-colors ${
                        isActive ? 'text-iris' : 'text-haze/50'
                      }`}
                    >
                      {group.code}
                    </span>
                    <span className="text-lg tracking-tight md:text-xl">{group.label}</span>
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-haze/60">{group.items.length}</span>
                    <ArrowUpRight
                      size={16}
                      className={`transition-all duration-300 ${
                        isActive ? 'text-iris' : 'text-haze/40'
                      } group-hover:-translate-y-0.5 group-hover:translate-x-0.5`}
                    />
                  </span>
                </button>
              );
            })}
            <div className="border-t border-white/10" />
          </div>

          <div className="relative overflow-hidden border border-white/10 bg-graphite/50">
            <Schematic />
            <div className="relative min-h-[320px] p-7 md:p-9" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="label text-gold">
                      {active.code} / {active.label}
                    </p>
                    <span className="font-mono text-[10px] text-haze">
                      {active.items.length} tools
                    </span>
                  </div>

                  <p className="mt-5 max-w-md font-serif text-2xl leading-snug text-chalk md:text-[1.7rem]">
                    {active.note}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {active.items.map((item, index) => (
                      <motion.span
                        key={item}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 + index * 0.035, duration: 0.4 }}
                        className="tag px-3 py-2 text-[11px] hover:border-iris/60 hover:text-chalk"
                      >
                        <span className="mr-2 h-1 w-1 rounded-full bg-iris/70" />
                        {item}
                      </motion.span>
                    ))}
                  </div>

                  <p className="mt-8 max-w-sm text-xs leading-relaxed text-haze/80">
                    Depth reflects production use, not a checklist. These are the tools I reach for
                    when a system has to keep working.
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
