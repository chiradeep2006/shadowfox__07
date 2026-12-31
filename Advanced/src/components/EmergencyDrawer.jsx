import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, MapPin, Clock, HeartPulse, ShieldCheck } from "lucide-react";
import { CLINIC_INFO } from "../data/clinicData";
import { SANCTUARY_EASE } from "./MotionPrimitives";

export function EmergencyDrawer({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#191326]/55 backdrop-blur-sm p-0 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="emergency-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.3, ease: SANCTUARY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[480px] rounded-t-[2rem] sm:rounded-[2rem] border border-[#E7C2CE] bg-white shadow-2xl overflow-hidden"
          >
            <div className="bg-[#FAF0F3] px-6 py-5 border-b border-[#F0D6DE] flex items-start justify-between">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#A43E5C]">
                  <HeartPulse className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Priority Care</span>
                </div>
                <h2 id="emergency-title" className="font-display text-[1.6rem] font-medium text-[#1D1829]">
                  Emergency Dental Support
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close emergency support panel"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#F0D6DE] text-[#1D1829] cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-[0.94rem] leading-relaxed text-[#514A63]">
                You are always in safe hands. For severe tooth pain, swelling, dental injury, or urgent wisdom-tooth discomfort, speak directly with our clinic desk in Hosur.
              </p>

              <div className="space-y-2.5">
                {CLINIC_INFO.phones.map((phone, idx) => (
                  <a
                    key={phone}
                    href={CLINIC_INFO.phonesHref[idx]}
                    data-cursor="Call"
                    className="flex min-h-[56px] items-center justify-between rounded-2xl border border-[#E2DAEE] bg-[#FAF9FC] px-5 hover:border-[#C45B7A] hover:bg-[#FAF0F3] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C45B7A] text-white">
                        <Phone className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <p className="font-mono text-[0.98rem] font-medium text-[#1D1829]">{phone}</p>
                        <p className="text-[0.76rem] text-[#6E6682]">
                          {idx === 0 ? "Primary Clinic Line" : "Alternate Clinic Line"}
                        </p>
                      </div>
                    </div>
                    <span className="text-[0.82rem] font-medium text-[#A43E5C]">Call →</span>
                  </a>
                ))}
              </div>

              <div className="rounded-2xl bg-[#F1ECF8]/70 p-4 space-y-2 text-[0.85rem] text-[#514A63]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#4F3D85]" />
                  <span>{CLINIC_INFO.address}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#4F3D85]" />
                  <span>
                    <strong className="text-[#1D1829]">{CLINIC_INFO.contactTimings}</strong> · Amenities list notes 9 AM – 9 PM daily
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#2B7A69]" />
                  <span>Wheelchair access & pickup/drop-off support available on request.</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
