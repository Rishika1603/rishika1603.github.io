import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { scrollToId } from '../lib/scroll';

const links = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Expertise', id: 'expertise' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
];

const sectionIds = ['home', 'about', 'expertise', 'projects', 'experience', 'education', 'beyond', 'contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[120] transition-colors duration-500 ${
          scrolled
            ? 'border-b border-white/[0.07] bg-void/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <motion.div
          style={{ scaleX: progress }}
          className="absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-gold via-iris to-iris"
        />

        <div className="shell flex h-[76px] items-center justify-between">
          <a
            href="#home"
            onClick={(event) => {
              event.preventDefault();
              go('home');
            }}
            className="group flex items-center gap-3"
            aria-label="Rishika Vishwakarma, home"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.15] font-serif text-sm text-chalk transition-colors duration-300 group-hover:border-gold">
              RV
              <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-gold" />
            </span>
            <span className="hidden text-[13px] tracking-wide text-chalk sm:block">
              Rishika Vishwakarma
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  go(link.id);
                }}
                className={`link-underline text-[13px] ${
                  active === link.id ? 'text-chalk' : 'text-haze'
                }`}
              >
                {link.label}
                {active === link.id && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-iris"
                  />
                )}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <span className="mr-2 hidden items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-haze xl:flex">
              <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-gold" />
              OPEN TO WORK
            </span>
            <a
              href="/Rishika_Vishwakarma_Resume.pdf?v=4"
              download
              className="hidden items-center gap-2 rounded-[2px] border border-white/[0.15] px-4 py-2 text-[11px] tracking-wide text-chalk transition-colors duration-300 hover:border-iris hover:text-iris md:inline-flex"
            >
              <Download size={13} />
              Resume
            </a>

            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-chalk lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[115] overflow-y-auto bg-void/[0.98] pt-[76px] backdrop-blur-2xl lg:hidden"
          >
            <nav className="shell flex min-h-full flex-col justify-between py-10" aria-label="Mobile">
              <div>
                {links.map((link, index) => (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      go(link.id);
                    }}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + index * 0.05, duration: 0.5 }}
                    className="flex items-center justify-between border-b border-white/[0.08] py-5 font-serif text-3xl text-chalk"
                  >
                    {link.label}
                    <span className="font-mono text-xs text-haze">0{index + 1}</span>
                  </motion.a>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-12"
              >
                <a href="mailto:rishikavish16@gmail.com" className="link-underline text-sm text-iris">
                  rishikavish16@gmail.com
                </a>
                <div className="mt-4 flex flex-wrap gap-5 text-sm text-haze">
                  <a
                    href="https://github.com/Rishika1603"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-chalk"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/rishika-vishwakarma-294108213"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-chalk"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="/Rishika_Vishwakarma_Resume.pdf?v=4"
                    download
                    className="inline-flex items-center gap-1 transition-colors hover:text-chalk"
                  >
                    Resume <ArrowUpRight size={13} />
                  </a>
                </div>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
