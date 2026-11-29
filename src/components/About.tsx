import { LineReveal, Reveal, SectionIndex } from './Reveal';

const pillars = [
  {
    n: '01',
    title: 'UNDERSTAND',
    body: 'Understand business requirements, identify the real problem and design an appropriate solution before writing code.',
  },
  {
    n: '02',
    title: 'ENGINEER',
    body: 'Build maintainable applications, APIs, intelligent workflows and reliable systems that behave predictably in production.',
  },
  {
    n: '03',
    title: 'EVOLVE',
    body: 'Continuously experiment, learn, optimise and improve engineering decisions as the problem and the tools change.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="shell">
        <SectionIndex index="02" label="About" />

        <div className="mt-10 grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div>
            <LineReveal
              as="h2"
              className="display text-[clamp(2.4rem,5vw,4.6rem)] text-chalk"
              lines={[
                { text: 'AN ENGINEER AT HEART.' },
                {
                  text: 'A builder by choice.',
                  className: 'serif-em mt-2 text-[0.86em] font-normal leading-[1.02] text-chalk/90',
                },
              ]}
            />

            <Reveal delay={0.15} className="mt-12 border-t border-white/10 pt-6">
              <p className="label text-gold">Currently</p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-haze">
                AI Developer at Infomatics Services — building AI-assisted products for
                compliance-focused teams.
              </p>
            </Reveal>
          </div>

          <div className="lg:pt-3">
            <Reveal>
              <p className="max-w-xl text-lg leading-relaxed text-chalk/90 md:text-xl">
                I enjoy understanding how things work, breaking down complex problems and building
                practical solutions. My interests span AI engineering, backend development, system
                design, automation and emerging technologies.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-haze">
                The through-line is usefulness: a model, an API or an interface only earns its place
                if it makes the whole system more dependable. I like the part where an ambiguous
                requirement becomes something that holds up under real use.
              </p>
            </Reveal>

            <div className="mt-12">
              {pillars.map((pillar, index) => (
                <Reveal key={pillar.n} delay={index * 0.08}>
                  <div className="group grid grid-cols-[auto_1fr] gap-5 border-t border-white/10 py-6 md:gap-8">
                    <span className="font-mono text-[11px] text-gold transition-colors duration-300 group-hover:text-iris">
                      {pillar.n}
                    </span>
                    <div>
                      <h3 className="text-[13px] tracking-[0.18em] text-chalk">{pillar.title}</h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-haze">{pillar.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
