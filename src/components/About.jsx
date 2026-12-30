import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { JOURNEY_STAGES, PROFILE } from '../data/portfolioData';

export default function About() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 78%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="about"
      className="relative border-b border-[#D4D0C5] bg-[#F4F1EA] py-20 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Section header index */}
        <div className="mb-12 flex items-center justify-between border-b border-[#D4D0C5] pb-4 md:mb-16">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-[#FF4D00]">01</span>
            <span className="font-mono text-xs tracking-[0.16em] text-[#161614] uppercase">
              About — Behind The Code
            </span>
          </div>
          <span className="hidden font-mono text-[10px] tracking-[0.14em] text-[#7E7C74] uppercase sm:inline">
            EDITORIAL PROFILE
          </span>
        </div>

        {/* Split-screen editorial storytelling */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[#161614]"
              >
                BEHIND
                <br />
                THE{' '}
                <span className="font-serif font-normal italic text-[#FF4D00]">
                  code.
                </span>
              </motion.h2>

              <motion.blockquote
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="mt-7 border-l-2 border-[#FF4D00] pl-5 font-serif text-2xl leading-[1.3] text-[#161614] md:text-[26px]"
              >
                &ldquo;Curiosity pulls me toward how systems work underneath—design
                helps me shape them into experiences people actually enjoy using.&rdquo;
              </motion.blockquote>

              {/* Academic identity card */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="mt-9 border border-[#D4D0C5] bg-[#FAF8F4] p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.15em] text-[#FF4D00] uppercase">
                      ACADEMIC BASE
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-[#161614]">
                      {PROFILE.degree}
                    </h3>
                    <p className="mt-1 text-sm text-[#4A4944]">{PROFILE.university}</p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#161614] text-[#FAF8F4]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#D4D0C5] pt-4">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.12em] text-[#7E7C74] uppercase">
                      MINDSET
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#161614]">
                      Experimental &amp; Curious
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.12em] text-[#7E7C74] uppercase">
                      APPROACH
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#161614]">
                      First-Principles Builder
                    </p>
                  </div>
                </div>
              </motion.div>

              <div className="mt-6 flex items-center gap-5">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-medium tracking-[0.12em] text-[#161614] uppercase underline decoration-[#D4D0C5] underline-offset-4 transition-colors hover:text-[#FF4D00] hover:decoration-[#FF4D00]"
                >
                  GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-medium tracking-[0.12em] text-[#161614] uppercase underline decoration-[#D4D0C5] underline-offset-4 transition-colors hover:text-[#FF4D00] hover:decoration-[#FF4D00]"
                >
                  LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column — Approach & Visual Learning Timeline (no invented dates!) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-6 border-b border-[#D4D0C5] pb-12 sm:grid-cols-2"
            >
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#7E7C74] uppercase">
                  / 01 — WHY TECHNOLOGY
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4A4944]">
                  I enjoy taking abstract problems and turning them into concrete,
                  working software—whether that means crafting a clean interface in the
                  browser, reasoning about intelligent workflows, or peeking beneath the
                  surface into operating systems.
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#7E7C74] uppercase">
                  / 02 — HOW I LEARN
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4A4944]">
                  I learn best by building, breaking, questioning, and rebuilding. Each
                  project is an experiment in sharpening fundamentals, writing clearer
                  logic, and paying attention to how a human actually experiences the
                  finished result.
                </p>
              </div>
            </motion.div>

            {/* Conceptual Visual Timeline */}
            <div className="pt-12">
              <div className="mb-8 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-lg font-semibold tracking-tight text-[#161614] uppercase">
                  Learning Trajectory
                </h3>
                <span className="font-mono text-[10px] tracking-[0.12em] text-[#7E7C74] uppercase">
                  CONCEPTUAL STAGES · NO ARBITRARY DATES
                </span>
              </div>

              <div ref={timelineRef} className="relative pl-8 sm:pl-12">
                {/* Base vertical hairline */}
                <div
                  aria-hidden="true"
                  className="absolute top-2 bottom-2 left-[11px] w-px bg-[#D4D0C5] sm:left-[15px]"
                />
                {/* Scroll-driven electric orange rail */}
                <motion.div
                  aria-hidden="true"
                  style={{ scaleY: lineScaleY }}
                  className="absolute top-2 bottom-2 left-[11px] w-[1.5px] origin-top bg-[#FF4D00] sm:left-[15px]"
                />

                <div className="space-y-9">
                  {JOURNEY_STAGES.map((stage, idx) => (
                    <motion.article
                      key={stage.index}
                      initial={{ opacity: 0, x: 18 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{
                        duration: 0.55,
                        delay: idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="group relative border-b border-[#D4D0C5]/80 pb-8 last:border-b-0 last:pb-0"
                    >
                      {/* Timeline node dot */}
                      <span
                        aria-hidden="true"
                        className="absolute top-1.5 -left-8 flex h-[23px] w-[23px] items-center justify-center rounded-full border border-[#D4D0C5] bg-[#F4F1EA] transition-colors duration-300 group-hover:border-[#FF4D00] sm:-left-12 sm:h-[31px] sm:w-[31px]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#161614] transition-colors duration-300 group-hover:bg-[#FF4D00]" />
                      </span>

                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-[11px] font-medium text-[#FF4D00]">
                          STAGE {stage.index}
                        </span>
                        <span className="h-px w-5 bg-[#D4D0C5]" />
                        <span className="font-mono text-[10px] tracking-[0.15em] text-[#7E7C74] uppercase">
                          {stage.phase}
                        </span>
                      </div>

                      <h4 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-[#161614] md:text-2xl">
                        {stage.title}
                      </h4>
                      <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-[#4A4944]">
                        {stage.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {stage.focus.map((item) => (
                          <span
                            key={item}
                            className="border border-[#D4D0C5] bg-[#FAF8F4] px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-[#4A4944] uppercase transition-colors group-hover:border-[#161614]/40 group-hover:text-[#161614]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
