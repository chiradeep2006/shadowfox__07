import { ArrowUp, ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export default function Footer({ onOpenDesignSystem }) {
  return (
    <footer className="border-t border-[#2B2A27] bg-[#111110] text-[#F4F1EA]">
      <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-10 md:py-16 lg:px-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-bold tracking-tight text-[#FAF8F4]">
              {PROFILE.brandMark}
            </p>
            <p className="mt-2 font-mono text-[10px] tracking-[0.16em] text-[#FF4D00] uppercase">
              {PROFILE.concept}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9A9890]">
              {PROFILE.degree} · {PROFILE.university}.
            </p>
          </div>

          {/* Navigation Index */}
          <div className="md:col-span-4">
            <p className="font-mono text-[10px] tracking-[0.15em] text-[#7E7C74] uppercase">
              Index
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-6">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm text-[#D4D0C5] transition-colors hover:text-[#FF4D00]"
                  >
                    <span className="font-mono text-[10px] text-[#7E7C74]">
                      {link.index}
                    </span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Utilities */}
          <div className="flex flex-col items-start gap-3 md:col-span-3 md:items-end">
            <button
              type="button"
              onClick={onOpenDesignSystem}
              className="inline-flex items-center gap-2 border border-[#2B2A27] px-4 py-2.5 font-mono text-[10px] tracking-[0.13em] text-[#F4F1EA] uppercase transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#FF4D00]" />
              View Design System
            </button>

            <a
              href="#top"
              className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[#9A9890] uppercase transition-colors hover:text-[#FAF8F4]"
            >
              Back to top <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Legal / Evaluation Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#2B2A27] pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[10px] tracking-[0.1em] text-[#7E7C74]">
            Crafted for the ShadowFox UI/UX Design Internship — Beginner Level Evaluation.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.12em] text-[#B5B2A8] uppercase transition-colors hover:text-[#FF4D00]"
            >
              GitHub <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.12em] text-[#B5B2A8] uppercase transition-colors hover:text-[#FF4D00]"
            >
              LinkedIn <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
