import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Lock } from 'lucide-react';
import { PROJECTS, VERIFIED_GITHUB_ARCHIVE } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

export default function Projects({ onSelectProject }) {
  const [smartBuy, hybridAI, myOS] = PROJECTS;

  return (
    <section id="projects" className="relative bg-[#F4F1EA]">
      {/* Intro & PROJECT 01 — Editorial Magazine Spread */}
      <div className="mx-auto max-w-[1440px] px-5 pt-20 pb-20 md:px-10 md:pt-28 md:pb-24 lg:px-14 lg:pt-36">
        <div className="mb-12 flex items-center justify-between border-b border-[#D4D0C5] pb-4 md:mb-16">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-[#FF4D00]">03</span>
            <span className="font-mono text-xs tracking-[0.16em] text-[#161614] uppercase">
              Selected Projects — Things I&apos;ve Built
            </span>
          </div>
          <span className="hidden font-mono text-[10px] tracking-[0.14em] text-[#7E7C74] uppercase sm:inline">
            03 CASE STUDIES
          </span>
        </div>

        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 lg:flex-row lg:items-end">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(2.5rem,5vw,4.6rem)] font-bold leading-[0.95] tracking-[-0.045em] text-[#161614]"
          >
            THINGS I&apos;VE{' '}
            <span className="font-serif font-normal italic text-[#FF4D00]">
              built.
            </span>
          </motion.h2>
          <p className="max-w-md text-[15px] leading-relaxed text-[#4A4944]">
            Three distinct projects presented as editorial monographs. Technical details
            and repository links are included only where publicly verified.
          </p>
        </div>

        {/* =======================================================
            PROJECT 01 — EDITORIAL MAGAZINE SPREAD (SmartBuy AI)
            ======================================================= */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="border border-[#D4D0C5] bg-[#FAF8F4]"
        >
          {/* Top spread header bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4D0C5] px-5 py-3.5 md:px-8">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-medium text-[#FF4D00]">
                PROJECT {smartBuy.number}
              </span>
              <span className="h-3 w-px bg-[#D4D0C5]" />
              <span className="font-mono text-[10px] tracking-[0.14em] text-[#4A4944] uppercase">
                {smartBuy.category}
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-[#161614] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D00]" />
              Verified Public Repo
            </span>
          </div>

          {/* Large Hero Visual Frame */}
          <div
            onClick={() => onSelectProject(smartBuy)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(smartBuy);
              }
            }}
            data-cursor="VIEW"
            aria-label={`Inspect ${smartBuy.title} project details`}
            className="group relative aspect-[16/9] w-full overflow-hidden border-b border-[#D4D0C5] bg-[#EBE6DC] md:aspect-[21/10]"
          >
            <img
              src={smartBuy.image}
              alt={smartBuy.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161614]/25 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-30"
            />
            <span className="pointer-events-none absolute right-5 bottom-5 border border-[#FAF8F4]/70 bg-[#161614]/80 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-[#FAF8F4] uppercase backdrop-blur-sm">
              01 / SMARTBUY AI
            </span>
          </div>

          {/* Magazine Spread Copy + Verified Scoring Weights */}
          <div className="grid grid-cols-1 gap-8 p-6 md:p-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h3 className="font-display text-[clamp(2rem,3.6vw,3.2rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#161614]">
                {smartBuy.title}
              </h3>
              <p className="mt-2 font-serif text-xl italic text-[#4A4944]">
                {smartBuy.subtitle}
              </p>
              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#4A4944]">
                {smartBuy.shortDescription}
              </p>

              {/* Verified Tech Stack */}
              <div className="mt-6 flex flex-wrap gap-2">
                {smartBuy.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#D4D0C5] bg-[#F4F1EA] px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#161614]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <MagneticButton
                  as="button"
                  type="button"
                  onClick={() => onSelectProject(smartBuy)}
                  className="inline-flex items-center gap-2 bg-[#161614] px-6 py-3.5 font-mono text-[11px] font-medium tracking-[0.13em] text-[#FAF8F4] uppercase transition-colors hover:bg-[#FF4D00]"
                >
                  View Project
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>
                <a
                  href={smartBuy.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[#161614] px-5 py-3.5 font-mono text-[11px] font-medium tracking-[0.13em] text-[#161614] uppercase transition-colors hover:bg-[#161614] hover:text-[#FAF8F4]"
                >
                  GitHub Repo
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Right: Verified Deterministic Scoring Diagram */}
            <div className="flex flex-col justify-between border-t border-[#D4D0C5] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div>
                <p className="font-mono text-[10px] font-medium tracking-[0.15em] text-[#FF4D00] uppercase">
                  VERIFIED RECOMMENDATION WEIGHTS
                </p>
                <p className="mt-1.5 text-xs text-[#7E7C74]">
                  From public README — transparent scoring formula replacing ad bias:
                </p>

                <div className="mt-6 space-y-4">
                  {smartBuy.scoringWeights.map((row) => (
                    <div key={row.factor}>
                      <div className="mb-1.5 flex items-baseline justify-between">
                        <span className="text-xs font-medium text-[#161614]">
                          {row.factor}
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#FF4D00]">
                          {row.weight}
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-[#EBE6DC]">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: row.weight }}
                          viewport={{ once: true, amount: 'some' }}
                          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full bg-[#161614]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#D4D0C5] pt-5">
                <div>
                  <p className="font-display text-2xl font-bold text-[#161614]">
                    20
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.1em] text-[#7E7C74] uppercase">
                    Categories
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#161614]">
                    11
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.1em] text-[#7E7C74] uppercase">
                    Indian Languages
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.article>

        {/* =======================================================
            PROJECT 02 — ASYMMETRIC GALLERY SPLIT (HybridAI)
            ======================================================= */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 grid grid-cols-1 items-center gap-10 border-t border-[#D4D0C5] pt-16 md:mt-28 md:pt-20 lg:grid-cols-12 lg:gap-14"
        >
          {/* Left Typographic Column */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-medium text-[#FF4D00]">
                PROJECT {hybridAI.number}
              </span>
              <span className="h-px w-6 bg-[#D4D0C5]" />
              <span className="font-mono text-[10px] tracking-[0.14em] text-[#7E7C74] uppercase">
                {hybridAI.category}
              </span>
            </div>

            <h3 className="mt-5 font-display text-[clamp(2.2rem,4vw,3.8rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[#161614]">
              {hybridAI.title}
            </h3>
            <p className="mt-2 font-serif text-xl italic text-[#4A4944]">
              {hybridAI.subtitle}
            </p>
            <p className="mt-6 text-[15px] leading-relaxed text-[#4A4944]">
              {hybridAI.shortDescription}
            </p>

            {/* Honest Status Block */}
            <div className="mt-7 border-l-2 border-[#D4D0C5] pl-4">
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.13em] text-[#7E7C74] uppercase">
                <Lock className="h-3 w-3 text-[#FF4D00]" />
                Repository Not Publicly Listed
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4A4944]">
                {hybridAI.techNote}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton
                as="button"
                type="button"
                onClick={() => onSelectProject(hybridAI)}
                className="inline-flex items-center gap-2 bg-[#161614] px-6 py-3.5 font-mono text-[11px] font-medium tracking-[0.13em] text-[#FAF8F4] uppercase transition-colors hover:bg-[#FF4D00]"
              >
                View Project
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
              <span className="font-mono text-[10px] tracking-[0.12em] text-[#7E7C74] uppercase">
                Concept &amp; Overview
              </span>
            </div>
          </div>

          {/* Right Offset Visual Frame */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div
              onClick={() => onSelectProject(hybridAI)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(hybridAI);
                }
              }}
              data-cursor="VIEW"
              aria-label={`Inspect ${hybridAI.title} project details`}
              className="group relative"
            >
              {/* Architectural offset frame backing */}
              <div
                aria-hidden="true"
                className="absolute -right-3 -bottom-3 hidden h-full w-full border border-[#161614]/20 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1 sm:block"
              />
              <div className="relative aspect-[4/3] overflow-hidden border border-[#D4D0C5] bg-[#FAF8F4]">
                <img
                  src={hybridAI.image}
                  alt={hybridAI.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
                <div className="absolute top-4 left-4 border border-[#D4D0C5] bg-[#FAF8F4]/90 px-3 py-1 font-mono text-[9px] tracking-[0.15em] text-[#161614] uppercase backdrop-blur-sm">
                  FIG. 02 — DUAL SYSTEM
                </div>
              </div>
            </div>
          </div>
        </motion.article>
      </div>

      {/* =======================================================
          PROJECT 03 — FULL-BLEED OBSIDIAN MONOGRAPH (MyOS)
          ======================================================= */}
      <div className="editorial-grid-dark relative overflow-hidden bg-[#111110] py-20 text-[#F4F1EA] md:py-28 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Top label row */}
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#2B2A27] pb-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-medium text-[#FF4D00]">
                  PROJECT {myOS.number}
                </span>
                <span className="h-3 w-px bg-[#2B2A27]" />
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#9A9890] uppercase">
                  {myOS.category}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.13em] text-[#9A9890] uppercase">
                <Lock className="h-3 w-3 text-[#FF4D00]" />
                Private / Unpublished
              </span>
            </div>

            {/* Oversized Dark Title Row */}
            <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="font-display text-[clamp(2.8rem,6.5vw,5.8rem)] font-bold leading-[0.9] tracking-[-0.045em] text-[#FAF8F4]">
                  {myOS.title}
                  <span className="text-[#FF4D00]">.</span>
                </h3>
                <p className="mt-3 font-serif text-2xl italic text-[#D4D0C5]">
                  {myOS.subtitle}
                </p>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[15px] leading-relaxed text-[#B5B2A8]">
                  {myOS.shortDescription}
                </p>
              </div>
            </div>

            {/* Wide Brutalist Visual Showcase */}
            <div
              onClick={() => onSelectProject(myOS)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(myOS);
                }
              }}
              data-cursor="OPEN"
              aria-label={`Inspect ${myOS.title} project details`}
              className="group relative mt-10 aspect-[16/9] w-full overflow-hidden border border-[#2B2A27] bg-[#0B0B0A] md:mt-14"
            >
              <img
                src={myOS.image}
                alt={myOS.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              {/* Bottom corner technical annotation */}
              <div className="pointer-events-none absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4">
                <span className="border border-[#F4F1EA]/20 bg-[#111110]/75 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-[#F4F1EA] uppercase backdrop-blur-sm">
                  KERN.STUDY // RING 0 → USER
                </span>
                <span className="hidden border border-[#FF4D00]/60 bg-[#FF4D00]/15 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-[#FAF8F4] uppercase backdrop-blur-sm sm:inline">
                  Inspect Overview ↗
                </span>
              </div>
            </div>

            {/* Bottom Monograph Bar */}
            <div className="mt-8 flex flex-col items-start justify-between gap-6 border-t border-[#2B2A27] pt-8 sm:flex-row sm:items-center">
              <p className="max-w-xl font-mono text-[11px] leading-relaxed tracking-[0.06em] text-[#9A9890]">
                {myOS.techNote}
              </p>
              <MagneticButton
                as="button"
                type="button"
                onClick={() => onSelectProject(myOS)}
                className="inline-flex shrink-0 items-center gap-2 bg-[#FF4D00] px-7 py-3.5 font-mono text-[11px] font-medium tracking-[0.14em] text-[#FAF8F4] uppercase transition-colors hover:bg-[#FAF8F4] hover:text-[#111110]"
              >
                View Project
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </motion.article>
        </div>
      </div>

      {/* =======================================================
          VERIFIED PUBLIC GITHUB ARCHIVE LEDGER
          ======================================================= */}
      <div className="border-b border-[#D4D0C5] bg-[#FAF8F4] py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
          <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#FF4D00] uppercase">
                VERIFIED INDEX
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#161614] md:text-2xl">
                More Public Repositories on GitHub
              </h3>
            </div>
            <a
              href="https://github.com/chiradeep2006"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.12em] text-[#161614] uppercase underline decoration-[#D4D0C5] underline-offset-4 transition-colors hover:text-[#FF4D00] hover:decoration-[#FF4D00]"
            >
              github.com/chiradeep2006 <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="divide-y divide-[#D4D0C5] border-y border-[#D4D0C5]">
            {VERIFIED_GITHUB_ARCHIVE.map((repo) => (
              <div
                key={repo.name}
                className="group grid grid-cols-1 items-center gap-3 py-4 transition-colors hover:bg-[#F4F1EA]/70 md:grid-cols-12 md:gap-6 md:px-3"
              >
                <div className="flex items-center gap-3 md:col-span-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D4D0C5] transition-colors group-hover:bg-[#FF4D00]" />
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-display text-base font-semibold text-[#161614] transition-colors group-hover:text-[#FF4D00]"
                  >
                    {repo.name}
                  </a>
                </div>
                <p className="text-sm text-[#4A4944] md:col-span-6">{repo.note}</p>
                <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                  <span className="border border-[#D4D0C5] px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] text-[#4A4944] uppercase">
                    {repo.language}
                  </span>
                  <div className="flex items-center gap-3">
                    {repo.liveUrl && (
                      <a
                        href={repo.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-[10px] font-medium tracking-[0.1em] text-[#FF4D00] uppercase hover:underline"
                      >
                        Live ↗
                      </a>
                    )}
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${repo.name} on GitHub`}
                      className="text-[#161614] transition-colors hover:text-[#FF4D00]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
