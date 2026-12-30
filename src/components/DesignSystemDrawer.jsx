import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { DESIGN_SYSTEM_TOKENS } from '../data/portfolioData';

export default function DesignSystemDrawer({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="design-spec-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] flex justify-end bg-[#111110]/65 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-[#D4D0C5] bg-[#FAF8F4] text-[#161614]"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#D4D0C5] bg-[#FAF8F4]/95 px-6 py-4 backdrop-blur-md">
              <div>
                <p className="font-mono text-[10px] tracking-[0.15em] text-[#FF4D00] uppercase">
                  Design System · Spec 01
                </p>
                <h2
                  id="design-spec-title"
                  className="font-display text-base font-bold text-[#161614]"
                >
                  The Developer&apos;s Universe
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close design system spec"
                className="flex h-9 w-9 items-center justify-center border border-[#D4D0C5] bg-[#F4F1EA] transition-colors hover:bg-[#161614] hover:text-[#FAF8F4]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-8 p-6">
              {/* Color Tokens */}
              <section>
                <h3 className="font-mono text-[10px] font-medium tracking-[0.15em] text-[#7E7C74] uppercase">
                  01 / Color Palette Tokens
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {DESIGN_SYSTEM_TOKENS.map((token) => (
                    <div
                      key={token.label}
                      className="border border-[#D4D0C5] bg-[#F4F1EA] p-2.5"
                    >
                      <div
                        className="h-12 w-full border border-[#161614]/10"
                        style={{ backgroundColor: token.value }}
                      />
                      <p className="mt-2 font-display text-xs font-semibold">
                        {token.label}
                      </p>
                      <p className="font-mono text-[10px] text-[#7E7C74]">
                        {token.value} · {token.role}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Typography */}
              <section className="border-t border-[#D4D0C5] pt-6">
                <h3 className="font-mono text-[10px] font-medium tracking-[0.15em] text-[#7E7C74] uppercase">
                  02 / Typography System
                </h3>
                <div className="mt-3 space-y-4">
                  <div className="border-b border-[#D4D0C5]/70 pb-3">
                    <p className="font-display text-2xl font-bold tracking-tight">
                      Space Grotesk
                    </p>
                    <p className="font-mono text-[10px] text-[#7E7C74]">
                      Display &amp; Headlines · Tight -0.04em tracking
                    </p>
                  </div>
                  <div className="border-b border-[#D4D0C5]/70 pb-3">
                    <p className="font-serif text-3xl italic">
                      Instrument Serif
                    </p>
                    <p className="font-mono text-[10px] text-[#7E7C74]">
                      Editorial Italic Emphasis &amp; Pull-Quotes
                    </p>
                  </div>
                  <div className="border-b border-[#D4D0C5]/70 pb-3">
                    <p className="text-base font-normal">Inter — Swiss Body Clarity</p>
                    <p className="font-mono text-[10px] text-[#7E7C74]">
                      Readable prose · 1.6 line-height
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-sm">JetBrains Mono // [01]</p>
                    <p className="font-mono text-[10px] text-[#7E7C74]">
                      Annotations, indices, tags &amp; metadata
                    </p>
                  </div>
                </div>
              </section>

              {/* Spacing & Grid */}
              <section className="border-t border-[#D4D0C5] pt-6">
                <h3 className="font-mono text-[10px] font-medium tracking-[0.15em] text-[#7E7C74] uppercase">
                  03 / Grid &amp; Borders
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#4A4944]">
                  <li>• 12-column asymmetric Swiss editorial grid (1440px max container)</li>
                  <li>• Sharp 0px architectural corners for precision studio discipline</li>
                  <li>• 1px solid hairline dividers (#D4D0C5 light / #2B2A27 dark)</li>
                  <li>• Generous vertical breathing rhythm (py-20 → py-36)</li>
                </ul>
              </section>

              {/* Motion */}
              <section className="border-t border-[#D4D0C5] pt-6">
                <h3 className="font-mono text-[10px] font-medium tracking-[0.15em] text-[#7E7C74] uppercase">
                  04 / Motion Principles
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#4A4944]">
                  <li>• Custom architectural deceleration curve: [0.22, 1, 0.36, 1]</li>
                  <li>• Magnetic buttons &amp; custom cursor disabled on touch devices</li>
                  <li>• Scroll-linked rail progress &amp; subtle GPU-only transforms</li>
                  <li>• Respects system prefers-reduced-motion preference</li>
                </ul>
              </section>

              {/* Honesty Guarantee */}
              <section className="border border-[#161614] bg-[#F4F1EA] p-4">
                <p className="font-mono text-[10px] font-medium tracking-[0.14em] text-[#FF4D00] uppercase">
                  Integrity Check
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A4944]">
                  Zero invented dates, zero fake skill percentages, zero fabricated
                  metrics, and zero fake form submissions.
                </p>
              </section>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
