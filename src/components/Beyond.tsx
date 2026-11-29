import { Bot, Brain, Layers, Package, Rocket, Sparkles } from 'lucide-react';
import { interests } from '../data/beyond';
import { LineReveal, Reveal, SectionIndex } from './Reveal';

const icons = {
  sparkles: Sparkles,
  layers: Layers,
  bot: Bot,
  package: Package,
  brain: Brain,
  orbit: Rocket,
};

export default function Beyond() {
  return (
    <section id="beyond" className="border-t border-white/[0.06] py-28 md:py-36">
      <div className="shell">
        <SectionIndex index="07" label="Beyond Engineering" />

        <div className="mt-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <LineReveal
            as="h2"
            className="display text-[clamp(2.4rem,5vw,4.6rem)] text-chalk"
            lines={[
              { text: 'BEYOND' },
              { text: 'the job title.', className: 'serif-em text-[0.94em] font-normal text-chalk/90' },
            ]}
          />
          <Reveal delay={0.1}>
            <p className="max-w-xs text-sm leading-relaxed text-haze md:text-right">
              The curiosities that keep the engineering interesting — and occasionally show up in
              the work.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-x-12 sm:grid-cols-2">
          {interests.map((interest, index) => {
            const Icon = icons[interest.icon];
            return (
              <Reveal key={interest.id} delay={index * 0.05}>
                <div className="group flex items-start gap-5 border-t border-white/10 py-6">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-white/10 text-haze transition-colors duration-300 group-hover:border-gold/50 group-hover:text-gold">
                    <Icon size={16} />
                  </span>
                  <div>
                    <div className="flex items-baseline gap-3">
                      <h3 className="text-sm text-chalk">{interest.title}</h3>
                      <span className="font-mono text-[9px] tracking-[0.16em] text-haze/50">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-haze">
                      {interest.note}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
