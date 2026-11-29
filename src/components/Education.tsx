import { education } from '../data/experience';
import { Reveal, SectionIndex } from './Reveal';

export default function Education() {
  return (
    <section id="education" className="border-t border-white/[0.06] py-20 md:py-24">
      <div className="shell grid gap-8 md:grid-cols-[0.4fr_0.6fr] md:items-start md:gap-16">
        <SectionIndex index="06" label="Education" />

        <Reveal>
          <div className="border-t border-white/10 pt-6 md:border-t-0 md:pt-0">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 font-mono text-[10px] tracking-[0.18em]">
              <span className="text-gold">{education.year}</span>
              <span className="h-px w-6 bg-white/20" />
              <span className="text-haze">{education.grade}</span>
            </div>
            <h2 className="display mt-4 text-[clamp(2rem,4.2vw,3.4rem)] text-chalk">
              {education.degree}
            </h2>
            <p className="mt-2 text-sm text-haze">{education.school}</p>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-haze">{education.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
