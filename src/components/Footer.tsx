import { ArrowUp } from 'lucide-react';
import { scrollToId, scrollToTop } from '../lib/scroll';

const sections = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Expertise', id: 'expertise' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
];

const elsewhere = [
  { label: 'GitHub', href: 'https://github.com/Rishika1603' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rishika-vishwakarma-294108213' },
  { label: 'Email', href: 'mailto:rishikavish16@gmail.com' },
  { label: 'Resume', href: '/Rishika_Vishwakarma_Resume.pdf?v=4' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 py-12">
      <div className="shell">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <a
              href="#home"
              onClick={(event) => {
                event.preventDefault();
                scrollToId('home');
              }}
              className="flex items-center gap-3"
            >
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.15] font-serif text-sm text-chalk">
                RV
                <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-gold" />
              </span>
              <span className="text-[13px] tracking-wide text-chalk">Rishika Vishwakarma</span>
            </a>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-haze">
              AI engineer and full-stack developer building intelligent systems and the systems
              around them.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="label text-gold">Sections</p>
              <ul className="mt-3 space-y-2 text-xs text-haze">
                {sections.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToId(item.id)}
                      className="transition-colors hover:text-chalk"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label text-gold">Elsewhere</p>
              <ul className="mt-3 space-y-2 text-xs text-haze">
                {elsewhere.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      {...(item.href.startsWith('http')
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="transition-colors hover:text-chalk"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="hidden sm:block">
              <p className="label text-gold">Identity</p>
              <p className="mt-3 max-w-[12rem] font-mono text-[9px] leading-relaxed tracking-[0.14em] text-haze">
                CINEMATIC ENGINEERING — WHERE INTELLIGENCE MEETS INNOVATION
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 font-mono text-[10px] tracking-[0.06em] text-haze sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Rishika Vishwakarma</p>
          <p className="hidden md:block">Designed &amp; built with React, GSAP and Framer Motion</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 transition-colors hover:text-chalk"
          >
            Back to top
            <ArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  );
}
