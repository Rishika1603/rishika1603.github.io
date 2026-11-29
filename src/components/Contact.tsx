import { ArrowUpRight, Download } from 'lucide-react';
import { LineReveal, Reveal, SectionIndex } from './Reveal';

const channels = [
  {
    label: 'GitHub',
    meta: 'Code, experiments and open projects',
    href: 'https://github.com/Rishika1603',
    external: true,
  },
  {
    label: 'LinkedIn',
    meta: 'Work history and professional updates',
    href: 'https://www.linkedin.com/in/rishika-vishwakarma-294108213',
    external: true,
  },
  {
    label: 'Email',
    meta: 'rishikavish16@gmail.com',
    href: 'mailto:rishikavish16@gmail.com',
    external: false,
  },
  {
    label: 'Resume',
    meta: 'One-page PDF',
    href: '/Rishika_Vishwakarma_Resume.pdf?v=4',
    external: false,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/[0.06] py-28 md:py-36">
      <div className="pointer-events-none absolute -right-32 top-0 h-[420px] w-[420px] animate-drift rounded-full bg-gold/10 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[460px] w-[460px] animate-drift2 rounded-full bg-iris/10 blur-[130px]" />

      <div className="shell relative">
        <SectionIndex index="08" label="Contact" />

        <div className="mt-10 grid gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
          <div>
            <LineReveal
              as="h2"
              className="display text-[clamp(2.8rem,6.8vw,6rem)] text-chalk"
              lines={[
                { text: 'HAVE AN IDEA?' },
                { text: "Let's engineer it.", className: 'serif-em text-[0.88em] font-normal text-chalk/90' },
              ]}
            />

            <Reveal delay={0.12}>
              <p className="mt-7 max-w-md text-base leading-relaxed text-haze">
                Always curious about challenging problems, emerging technologies and opportunities
                to build something meaningful.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <a
                href="mailto:rishikavish16@gmail.com"
                className="link-underline mt-8 inline-flex items-center gap-3 font-serif text-2xl text-chalk md:text-3xl"
              >
                rishikavish16@gmail.com
                <ArrowUpRight size={20} />
              </a>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="mailto:rishikavish16@gmail.com" className="btn btn-primary group">
                  Start a conversation
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
                <a
                  href="/Rishika_Vishwakarma_Resume.pdf?v=4"
                  download
                  className="btn btn-ghost"
                >
                  <Download size={15} />
                  Download resume
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:pt-2">
            <div className="border-t border-white/10">
              {channels.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  {...(channel.external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="group flex items-center justify-between gap-4 border-b border-white/10 py-5 transition-colors duration-300 hover:border-iris/40"
                >
                  <div>
                    <p className="text-sm text-chalk transition-colors group-hover:text-iris">
                      {channel.label}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] tracking-[0.08em] text-haze">
                      {channel.meta}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-haze transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-iris"
                  />
                </a>
              ))}
            </div>

            <Reveal delay={0.15}>
              <p className="mt-6 flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-haze">
                <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-gold" />
                MUMBAI, INDIA — OPEN TO REMOTE &amp; ON-SITE
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
