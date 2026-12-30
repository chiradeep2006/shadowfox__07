import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BEYOND_TOPICS } from '../data/portfolioData';

function GeometricMotif({ id }) {
  if (id === 'ai') {
    return (
      <svg viewBox="0 0 260 260" className="h-full w-full" aria-hidden="true">
        <circle cx="130" cy="130" r="96" fill="none" stroke="#D4D0C5" strokeWidth="1" />
        <circle cx="130" cy="130" r="62" fill="none" stroke="#161614" strokeWidth="1" strokeDasharray="4 6" />
        <line x1="34" y1="130" x2="226" y2="130" stroke="#D4D0C5" strokeWidth="0.8" />
        <line x1="130" y1="34" x2="130" y2="226" stroke="#D4D0C5" strokeWidth="0.8" />
        <circle cx="130" cy="130" r="18" fill="#FF4D00" />
        <circle cx="192" cy="130" r="5" fill="#161614" />
        <circle cx="68" cy="130" r="5" fill="#161614" />
        <circle cx="130" cy="68" r="5" fill="#161614" />
        <circle cx="130" cy="192" r="5" fill="#161614" />
      </svg>
    );
  }
  if (id === 'software') {
    return (
      <svg viewBox="0 0 260 260" className="h-full w-full" aria-hidden="true">
        <rect x="40" y="40" width="180" height="180" fill="none" stroke="#D4D0C5" strokeWidth="1" />
        <rect x="64" y="64" width="132" height="132" fill="none" stroke="#161614" strokeWidth="1.2" />
        <rect x="92" y="92" width="76" height="76" fill="none" stroke="#FF4D00" strokeWidth="1.5" />
        <line x1="40" y1="40" x2="92" y2="92" stroke="#D4D0C5" strokeWidth="0.9" />
        <line x1="220" y1="40" x2="168" y2="92" stroke="#D4D0C5" strokeWidth="0.9" />
        <line x1="40" y1="220" x2="92" y2="168" stroke="#D4D0C5" strokeWidth="0.9" />
        <line x1="220" y1="220" x2="168" y2="168" stroke="#D4D0C5" strokeWidth="0.9" />
        <circle cx="130" cy="130" r="6" fill="#FF4D00" />
      </svg>
    );
  }
  if (id === 'tech') {
    return (
      <svg viewBox="0 0 260 260" className="h-full w-full" aria-hidden="true">
        <ellipse cx="130" cy="130" rx="102" ry="44" fill="none" stroke="#161614" strokeWidth="1" />
        <ellipse
          cx="130"
          cy="130"
          rx="102"
          ry="44"
          transform="rotate(60 130 130)"
          fill="none"
          stroke="#7E7C74"
          strokeWidth="1"
        />
        <ellipse
          cx="130"
          cy="130"
          rx="102"
          ry="44"
          transform="rotate(-60 130 130)"
          fill="none"
          stroke="#FF4D00"
          strokeWidth="1.2"
        />
        <circle cx="130" cy="130" r="10" fill="#161614" />
        <circle cx="232" cy="130" r="5" fill="#FF4D00" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 260 260" className="h-full w-full" aria-hidden="true">
      {[28, 48, 68, 88, 108].map((r, i) => (
        <circle
          key={r}
          cx="130"
          cy="130"
          r={r}
          fill="none"
          stroke={i === 1 ? '#FF4D00' : i === 0 ? '#161614' : '#D4D0C5'}
          strokeWidth={i === 1 ? '1.6' : '1'}
        />
      ))}
      <path d="M130 130 L130 22 L176 22" fill="none" stroke="#FF4D00" strokeWidth="1.5" />
      <circle cx="130" cy="130" r="7" fill="#161614" />
    </svg>
  );
}

export default function BeyondScreen() {
  const [activeId, setActiveId] = useState(BEYOND_TOPICS[0].id);
  const activeTopic = BEYOND_TOPICS.find((t) => t.id === activeId) || BEYOND_TOPICS[0];

  return (
    <section
      id="beyond"
      className="editorial-grid-bg relative border-b border-[#D4D0C5] bg-[#F4F1EA] py-20 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Section Index */}
        <div className="mb-12 flex items-center justify-between border-b border-[#D4D0C5] pb-4 md:mb-16">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-[#FF4D00]">04</span>
            <span className="font-mono text-xs tracking-[0.16em] text-[#161614] uppercase">
              Creative Personal Section
            </span>
          </div>
          <span className="hidden font-mono text-[10px] tracking-[0.14em] text-[#7E7C74] uppercase sm:inline">
            INTERACTIVE INDEX
          </span>
        </div>

        {/* Expressive Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 max-w-4xl font-display text-[clamp(2.6rem,6vw,5.4rem)] font-bold leading-[0.94] tracking-[-0.045em] text-[#161614] md:mb-16"
        >
          BEYOND
          <br />
          THE{' '}
          <span className="font-serif font-normal italic text-[#FF4D00]">
            screen.
          </span>
        </motion.h2>

        {/* Experimental Interactive Editorial Poster Layout */}
        <div className="grid grid-cols-1 gap-10 border-t border-[#161614] pt-4 lg:grid-cols-12 lg:gap-12">
          {/* Left: Oversized Interactive Index Rows */}
          <div className="divide-y divide-[#D4D0C5] lg:col-span-7">
            {BEYOND_TOPICS.map((topic) => {
              const isActive = topic.id === activeId;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onMouseEnter={() => setActiveId(topic.id)}
                  onFocus={() => setActiveId(topic.id)}
                  onClick={() => setActiveId(topic.id)}
                  data-cursor="READ"
                  className="group flex w-full items-baseline justify-between gap-4 py-6 text-left transition-colors md:py-8"
                >
                  <div className="flex items-baseline gap-4 sm:gap-7">
                    <span
                      className={`font-mono text-xs transition-colors ${
                        isActive ? 'text-[#FF4D00]' : 'text-[#7E7C74]'
                      }`}
                    >
                      {topic.index}
                    </span>
                    <div>
                      <span
                        className={`block font-display text-[clamp(1.5rem,3vw,2.6rem)] font-bold leading-[1.05] tracking-[-0.03em] transition-all duration-300 ${
                          isActive
                            ? 'translate-x-2 text-[#161614]'
                            : 'text-[#7E7C74] group-hover:translate-x-1 group-hover:text-[#161614]'
                        }`}
                      >
                        {topic.title}
                      </span>
                      <span
                        className={`mt-1.5 block font-mono text-[10px] tracking-[0.14em] uppercase transition-colors ${
                          isActive ? 'text-[#FF4D00]' : 'text-[#9A9890]'
                        }`}
                      >
                        {topic.kicker}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`hidden h-2.5 w-2.5 shrink-0 rounded-full transition-all duration-300 sm:inline-block ${
                      isActive
                        ? 'scale-100 bg-[#FF4D00]'
                        : 'scale-50 bg-[#D4D0C5] group-hover:bg-[#161614]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Live Reactive Editorial Specimen Panel */}
          <div className="lg:col-span-5">
            <div className="relative flex min-h-[380px] flex-col justify-between border border-[#161614] bg-[#FAF8F4] p-7 sm:p-9 lg:sticky lg:top-28 lg:min-h-[460px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTopic.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-1 flex-col justify-between"
                >
                  <div className="flex items-center justify-between border-b border-[#D4D0C5] pb-3.5">
                    <span className="font-mono text-[10px] font-medium tracking-[0.15em] text-[#FF4D00] uppercase">
                      {activeTopic.coordinate}
                    </span>
                    <span className="font-mono text-[10px] text-[#7E7C74]">
                      [{activeTopic.index} / 04]
                    </span>
                  </div>

                  {/* Bespoke Geometric Vector Visual */}
                  <div className="mx-auto my-6 h-44 w-44 sm:h-52 sm:w-52">
                    <GeometricMotif id={activeTopic.id} />
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl leading-[1.22] italic text-[#161614] sm:text-[26px]">
                      &ldquo;{activeTopic.statement}&rdquo;
                    </h3>
                    <p className="mt-3.5 text-sm leading-relaxed text-[#4A4944]">
                      {activeTopic.detail}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
