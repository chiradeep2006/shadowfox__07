import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Lock, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#111110]/72 p-3 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#D4D0C5] bg-[#FAF8F4] text-[#161614]"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#D4D0C5] bg-[#FAF8F4]/95 px-5 py-4 backdrop-blur-md sm:px-8">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-medium text-[#FF4D00]">
                  PROJECT {project.number}
                </span>
                <span className="h-3 w-px bg-[#D4D0C5]" />
                <span className="hidden font-mono text-[10px] tracking-[0.14em] text-[#7E7C74] uppercase sm:inline">
                  {project.category}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 items-center justify-center border border-[#D4D0C5] bg-[#F4F1EA] text-[#161614] transition-colors hover:border-[#161614] hover:bg-[#161614] hover:text-[#FAF8F4]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Visual Header */}
            <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#D4D0C5] bg-[#111110]">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 md:p-10">
              <h3
                id="project-modal-title"
                className="font-display text-3xl font-bold tracking-tight text-[#161614] sm:text-4xl"
              >
                {project.title}
              </h3>
              <p className="mt-1.5 font-serif text-xl italic text-[#4A4944]">
                {project.subtitle}
              </p>

              <p className="mt-6 text-[15px] leading-relaxed text-[#4A4944]">
                {project.overview}
              </p>

              {/* Highlights Grid */}
              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#D4D0C5] pt-6 sm:grid-cols-2">
                {project.highlights.map((item) => (
                  <div key={item.label} className="border border-[#D4D0C5] bg-[#F4F1EA] p-4">
                    <p className="font-mono text-[10px] font-medium tracking-[0.14em] text-[#FF4D00] uppercase">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-sm leading-snug text-[#161614]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Verified Tech Stack (only shown when verified!) */}
              {project.techStack.length > 0 ? (
                <div className="mt-8 border-t border-[#D4D0C5] pt-6">
                  <p className="font-mono text-[10px] font-medium tracking-[0.15em] text-[#7E7C74] uppercase">
                    Verified Technology Stack
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#D4D0C5] bg-[#F4F1EA] px-3 py-1 font-mono text-[11px] text-[#161614]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 font-mono text-[10px] text-[#7E7C74]">
                    {project.techNote}
                  </p>
                </div>
              ) : (
                <div className="mt-8 flex items-start gap-3 border border-[#D4D0C5] bg-[#EBE6DC]/60 p-4">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4D00]" />
                  <p className="text-xs leading-relaxed text-[#4A4944]">
                    {project.techNote}
                  </p>
                </div>
              )}

              {/* Footer Actions */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#D4D0C5] pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-[#161614] px-6 py-3 font-mono text-[11px] font-medium tracking-[0.13em] text-[#FAF8F4] uppercase transition-colors hover:bg-[#FF4D00]"
                    >
                      Open Repository on GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border border-[#161614] px-5 py-3 font-mono text-[11px] font-medium tracking-[0.13em] text-[#161614] uppercase transition-colors hover:bg-[#161614] hover:text-[#FAF8F4]"
                    >
                      Visit GitHub Profile
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#7E7C74] uppercase transition-colors hover:text-[#161614]"
                >
                  Close [ESC]
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
