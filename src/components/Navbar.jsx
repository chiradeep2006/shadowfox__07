import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, SlidersHorizontal, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export default function Navbar({ onOpenDesignSystem }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const observers = ids
      .map((id) => {
        const el = document.getElementById(id);
        if (!el) return null;
        const obs = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) setActiveSection(`#${id}`);
          },
          { rootMargin: '-38% 0px -55% 0px' }
        );
        obs.observe(el);
        return obs;
      })
      .filter(Boolean);

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#D4D0C5] bg-[#F4F1EA]/92 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-[72px] md:px-10 lg:px-14">
          {/* Personal Brand Wordmark */}
          <a
            href="#top"
            className="group flex items-center gap-2.5 text-[#161614]"
            aria-label="Chiradeep B — Back to top"
          >
            <span className="relative flex h-6 w-6 items-center justify-center rounded-sm bg-[#161614] transition-transform duration-300 group-hover:rotate-45">
              <span className="h-2.5 w-2.5 rounded-full border border-[#F4F1EA]" />
              <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#FF4D00]" />
            </span>
            <span className="font-display text-sm font-bold tracking-[0.06em]">
              {PROFILE.brandMark}
            </span>
            <span className="hidden font-mono text-[10px] tracking-[0.14em] text-[#7E7C74] xl:inline">
              // UNIVERSE
            </span>
          </a>

          {/* Desktop Editorial Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex lg:gap-9">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`group relative flex items-baseline gap-1.5 py-1 text-xs font-medium tracking-[0.08em] uppercase transition-colors ${
                    isActive ? 'text-[#161614]' : 'text-[#4A4944] hover:text-[#161614]'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] transition-colors ${
                      isActive ? 'text-[#FF4D00]' : 'text-[#7E7C74] group-hover:text-[#FF4D00]'
                    }`}
                  >
                    {link.index}
                  </span>
                  <span>{link.label}</span>
                  <span
                    className={`absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#FF4D00] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenDesignSystem}
              className="hidden items-center gap-1.5 border border-[#D4D0C5] bg-[#FAF8F4]/70 px-3 py-1.5 font-mono text-[10px] font-medium tracking-[0.12em] text-[#161614] uppercase transition-colors hover:border-[#161614] hover:bg-[#161614] hover:text-[#FAF8F4] lg:inline-flex"
              aria-label="Open Design System Spec"
            >
              <SlidersHorizontal className="h-3 w-3 text-[#FF4D00]" />
              Spec
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1 border border-[#161614] bg-[#161614] px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.12em] text-[#FAF8F4] uppercase transition-colors hover:border-[#FF4D00] hover:bg-[#FF4D00] md:inline-flex"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#D4D0C5] bg-[#FAF8F4] text-[#161614] md:hidden"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Sheet */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#111110] px-6 pt-24 pb-10 text-[#F4F1EA] md:hidden"
          >
            <div className="border-t border-[#2B2A27]">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.28 }}
                  className="flex items-baseline justify-between border-b border-[#2B2A27] py-5"
                >
                  <span className="font-display text-3xl font-semibold tracking-tight">
                    {link.label}
                  </span>
                  <span className="font-mono text-xs text-[#FF4D00]">{link.index}</span>
                </motion.a>
              ))}
            </div>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenDesignSystem();
                }}
                className="flex w-full items-center justify-between border border-[#2B2A27] px-4 py-3 font-mono text-xs tracking-[0.14em] text-[#F4F1EA] uppercase"
              >
                <span>Design System Spec</span>
                <SlidersHorizontal className="h-4 w-4 text-[#FF4D00]" />
              </button>

              <div className="flex gap-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 bg-[#FF4D00] py-3 font-mono text-xs font-medium tracking-[0.12em] text-[#FAF8F4] uppercase"
                >
                  GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 border border-[#F4F1EA]/30 py-3 font-mono text-xs font-medium tracking-[0.12em] text-[#F4F1EA] uppercase"
                >
                  LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#7E7C74] uppercase">
                {PROFILE.university}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
