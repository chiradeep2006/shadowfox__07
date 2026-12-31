import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { MagneticButton, SANCTUARY_EASE, SoftIcon } from "./MotionPrimitives";

export function TreatmentModal({ treatment, onClose, onBook }) {
  useEffect(() => {
    if (!treatment) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [treatment, onClose]);

  const toneMap = {
    lavender: "bg-[#F1ECF8] text-[#4F3D85]",
    ice: "bg-[#EDF3FA] text-[#2D66A3]",
    blush: "bg-[#FAF0F3] text-[#C45B7A]",
  };

  return (
    <AnimatePresence>
      {treatment && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#191326]/55 backdrop-blur-sm p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="treatment-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: SANCTUARY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[600px] overflow-hidden rounded-[2rem] border border-[#E2DAEE] bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-[#E2DAEE] bg-[#FAF9FC] px-6 py-5 sm:px-8">
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                    toneMap[treatment.accent] || toneMap.lavender
                  }`}
                >
                  <SoftIcon name={treatment.icon} className="h-6 w-6" />
                </div>
                <div>
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#6E6682]">
                    {treatment.category}
                  </span>
                  <h2
                    id="treatment-modal-title"
                    className="font-display text-[1.5rem] sm:text-[1.7rem] font-medium leading-tight text-[#1D1829]"
                  >
                    {treatment.title}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close treatment details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E2DAEE] bg-white text-[#1D1829] hover:bg-[#F1ECF8] transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-[0.98rem] leading-[1.78] text-[#514A63]">
                {treatment.fullDesc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl bg-[#F1ECF8]/60 p-4 text-[0.85rem] text-[#1D1829]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#2B7A69] shrink-0" />
                  <span>Gentle, step-by-step guidance</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#2B7A69] shrink-0" />
                  <span>Tailored for comfort & safety</span>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[46px] rounded-full px-5 text-[0.9rem] font-medium text-[#514A63] hover:text-[#1D1829] cursor-pointer"
                >
                  Close
                </button>
                <MagneticButton
                  variant="primary"
                  size="md"
                  onClick={() => {
                    onClose();
                    onBook(treatment.title);
                  }}
                  cursorLabel="Book"
                >
                  <span>Fix an Appointment</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
