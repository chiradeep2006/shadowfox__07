import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Box,
  Braces,
  Code2,
  Cpu,
  HardDrive,
  Layers,
  Network,
  Palette,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICON_MAP = {
  cpu: Cpu,
  layers: Layers,
  terminal: Terminal,
  code: Code2,
  palette: Palette,
  braces: Braces,
  sparkles: Sparkles,
  network: Network,
  box: Box,
  hardDrive: HardDrive,
};

const TABS = [
  { id: 'all', label: 'All Toolkit' },
  { id: 'programming', label: 'Programming' },
  { id: 'web', label: 'Web Dev' },
  { id: 'interests', label: 'Interests' },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const visibleCategories =
    activeTab === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeTab);

  return (
    <section
      id="skills"
      className="relative border-b border-[#D4D0C5] bg-[#EBE6DC]/55 py-20 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Section Header Index */}
        <div className="mb-12 flex items-center justify-between border-b border-[#D4D0C5] pb-4 md:mb-16">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-[#FF4D00]">02</span>
            <span className="font-mono text-xs tracking-[0.16em] text-[#161614] uppercase">
              Technical Skills — My Toolkit
            </span>
          </div>
          <span className="hidden font-mono text-[10px] tracking-[0.14em] text-[#7E7C74] uppercase sm:inline">
            NO ARBITRARY % METERS
          </span>
        </div>

        {/* Title + Filter Tabs */}
        <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end md:mb-16">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[#161614]"
            >
              MY{' '}
              <span className="font-serif font-normal italic text-[#FF4D00]">
                toolkit.
              </span>
            </motion.h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#4A4944]">
              Languages, web technologies, and computer science domains I actively work
              with and explore—organized honestly without fake proficiency bars.
            </p>
          </div>

          {/* Interactive category selector */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap gap-2 border-b border-[#D4D0C5] pb-2"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-3.5 py-2 font-mono text-[11px] font-medium tracking-[0.12em] uppercase transition-colors ${
                    isActive ? 'text-[#161614]' : 'text-[#7E7C74] hover:text-[#161614]'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeSkillTab"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute right-0 -bottom-[9px] left-0 h-[2px] bg-[#FF4D00]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Blocks */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-12"
          >
            {visibleCategories.map((category) => (
              <div
                key={category.id}
                className="grid grid-cols-1 gap-6 border-t border-[#D4D0C5] pt-8 lg:grid-cols-12 lg:gap-10"
              >
                {/* Category Header Column */}
                <div className="lg:col-span-4">
                  <p className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#FF4D00]">
                    {category.code}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#161614]">
                    {category.label}
                  </h3>
                  <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-[#4A4944]">
                    {category.summary}
                  </p>
                </div>

                {/* Interactive Skill Cards */}
                <div
                  className={`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8 ${
                    category.items.length === 3 ? 'xl:grid-cols-3' : 'xl:grid-cols-2'
                  }`}
                >
                  {category.items.map((item) => {
                    const IconComponent = ICON_MAP[item.icon] || Cpu;
                    return (
                      <motion.div
                        key={item.name}
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="group relative flex flex-col justify-between overflow-hidden border border-[#D4D0C5] bg-[#FAF8F4] p-6 transition-colors duration-300 hover:border-[#161614]"
                      >
                        {/* Top electric orange reveal rule */}
                        <span
                          aria-hidden="true"
                          className="absolute top-0 right-0 left-0 h-[2px] origin-left scale-x-0 bg-[#FF4D00] transition-transform duration-300 group-hover:scale-x-100"
                        />

                        <div>
                          <div className="flex items-center justify-between">
                            <div className="flex h-10 w-10 items-center justify-center border border-[#D4D0C5] bg-[#F4F1EA] text-[#161614] transition-colors duration-300 group-hover:border-[#FF4D00] group-hover:bg-[#FF4D00] group-hover:text-[#FAF8F4]">
                              <IconComponent className="h-4.5 w-4.5" strokeWidth={1.75} />
                            </div>
                            <span className="font-mono text-[9px] tracking-[0.14em] text-[#7E7C74] uppercase transition-colors group-hover:text-[#FF4D00]">
                              {item.tag}
                            </span>
                          </div>

                          <h4 className="mt-6 font-display text-xl font-bold tracking-tight text-[#161614]">
                            {item.name}
                          </h4>
                          <p className="mt-2 text-[13.5px] leading-relaxed text-[#4A4944]">
                            {item.note}
                          </p>
                        </div>

                        <div className="mt-6 flex items-center gap-2 border-t border-[#D4D0C5]/70 pt-3">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#161614] transition-colors duration-300 group-hover:bg-[#FF4D00]" />
                          <span className="font-mono text-[10px] tracking-[0.1em] text-[#7E7C74] uppercase">
                            Active Study &amp; Use
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
