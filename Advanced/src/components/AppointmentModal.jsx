import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, CheckCircle2, AlertCircle, Phone, Info } from "lucide-react";
import { CLINIC_INFO, TREATMENTS } from "../data/clinicData";
import { MagneticButton, SANCTUARY_EASE } from "./MotionPrimitives";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s\-()]{7,16}$/;

export function AppointmentModal({ open, onClose, initialTreatment = "" }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    treatment: initialTreatment,
    preference: "Morning (9 AM – 12 PM)",
    patientType: "Adult / Woman",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setForm((prev) => ({ ...prev, treatment: initialTreatment || prev.treatment }));
      setSubmitted(false);
      setErrors({});
    }
  }, [open, initialTreatment]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = "Please enter patient or guardian name.";
    if (!PHONE_RE.test(form.phone.trim())) next.phone = "Enter a valid phone number.";
    if (form.email.trim() && !EMAIL_RE.test(form.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#191326]/55 backdrop-blur-sm p-4 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="appt-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: SANCTUARY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-[580px] overflow-y-auto rounded-[2rem] border border-[#E2DAEE] bg-[#FAF9FC] shadow-2xl"
          >
            {/* Header band */}
            <div className="sticky top-0 z-10 flex items-start justify-between border-b border-[#E2DAEE] bg-[#F1ECF8]/95 backdrop-blur-md px-6 py-5 sm:px-8">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#4F3D85]">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sakthi Dental Clinic · Hosur</span>
                </div>
                <h2
                  id="appt-modal-title"
                  className="font-display text-[1.6rem] sm:text-[1.8rem] font-medium text-[#1D1829]"
                >
                  Fix an Appointment
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close appointment dialog"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#CFC3E2] bg-white text-[#1D1829] hover:bg-[#FAF0F3] hover:text-[#A43E5C] transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-5 py-3" role="status" aria-live="polite">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F4F1] text-[#2B7A69]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-[1.6rem] font-medium text-[#1D1829]">
                      Request Preview Ready
                    </h3>
                    <p className="text-[0.94rem] leading-relaxed text-[#514A63]">
                      Thank you, <strong>{form.name}</strong>. This interactive prototype simulates appointment requests client-side — no booking has been sent to a live server. To confirm immediately, please call Sakthi Dental Clinic.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#E2DAEE] bg-white p-4 text-[0.86rem] space-y-1.5 text-[#514A63]">
                    <p><span className="font-medium text-[#1D1829]">Patient Profile:</span> {form.patientType}</p>
                    <p><span className="font-medium text-[#1D1829]">Treatment:</span> {form.treatment || "General Consultation"}</p>
                    <p><span className="font-medium text-[#1D1829]">Preferred Window:</span> {form.preference}</p>
                    <p><span className="font-medium text-[#1D1829]">Callback Phone:</span> {form.phone}</p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={CLINIC_INFO.phonesHref[0]}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#4F3D85] px-6 text-[0.9rem] font-medium text-white hover:bg-[#3C2C6B] transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      <span>Call {CLINIC_INFO.phones[0]}</span>
                    </a>
                    <button
                      type="button"
                      onClick={onClose}
                      className="inline-flex min-h-[46px] items-center rounded-full border border-[#CFC3E2] bg-white px-6 text-[0.9rem] font-medium text-[#1D1829] hover:bg-[#F1ECF8] transition-colors cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <p className="text-[0.9rem] text-[#514A63] leading-relaxed">
                    Share your preferred visit details. The development team connects this flow to live scheduling; for immediate bookings call{" "}
                    <a href={CLINIC_INFO.phonesHref[0]} className="font-medium text-[#4F3D85] hover:underline">
                      {CLINIC_INFO.phones[0]}
                    </a>.
                  </p>

                  {/* Patient type selector pills */}
                  <div className="space-y-1.5">
                    <span className="block text-[0.84rem] font-medium text-[#1D1829]">
                      Visit is for
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {["Adult / Woman", "Child (Pediatric)", "Senior Citizen", "Family Check-up"].map(
                        (type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setForm((p) => ({ ...p, patientType: type }))}
                            className={`rounded-full px-3.5 py-2 text-[0.82rem] font-medium border transition-colors cursor-pointer ${
                              form.patientType === type
                                ? "bg-[#4F3D85] text-white border-[#4F3D85]"
                                : "bg-white text-[#514A63] border-[#E2DAEE] hover:border-[#4F3D85]/40"
                            }`}
                          >
                            {type}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div className="space-y-1 sm:col-span-2">
                      <label htmlFor="appt-name" className="text-[0.84rem] font-medium text-[#1D1829]">
                        Patient / Guardian Name <span className="text-[#C45B7A]">*</span>
                      </label>
                      <input
                        id="appt-name"
                        type="text"
                        placeholder="Full name"
                        value={form.name}
                        onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                        className={`w-full rounded-xl border bg-white px-4 py-2.5 text-[0.94rem] focus:outline-none focus:ring-3 ${
                          errors.name
                            ? "border-[#C45B7A] focus:ring-[#C45B7A]/20"
                            : "border-[#E2DAEE] focus:border-[#4F3D85] focus:ring-[#4F3D85]/15"
                        }`}
                      />
                      {errors.name && (
                        <p className="flex items-center gap-1 text-[0.78rem] text-[#A43E5C]">
                          <AlertCircle className="h-3.5 w-3.5" /> {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="appt-phone" className="text-[0.84rem] font-medium text-[#1D1829]">
                        Phone Number <span className="text-[#C45B7A]">*</span>
                      </label>
                      <input
                        id="appt-phone"
                        type="tel"
                        placeholder="+91 98XXXXXXXX"
                        value={form.phone}
                        onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                        className={`w-full rounded-xl border bg-white px-4 py-2.5 text-[0.94rem] focus:outline-none focus:ring-3 ${
                          errors.phone
                            ? "border-[#C45B7A] focus:ring-[#C45B7A]/20"
                            : "border-[#E2DAEE] focus:border-[#4F3D85] focus:ring-[#4F3D85]/15"
                        }`}
                      />
                      {errors.phone && (
                        <p className="flex items-center gap-1 text-[0.78rem] text-[#A43E5C]">
                          <AlertCircle className="h-3.5 w-3.5" /> {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="appt-email" className="text-[0.84rem] font-medium text-[#1D1829]">
                        Email <span className="font-normal text-[#6E6682]">(optional)</span>
                      </label>
                      <input
                        id="appt-email"
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                        className="w-full rounded-xl border border-[#E2DAEE] bg-white px-4 py-2.5 text-[0.94rem] focus:border-[#4F3D85] focus:outline-none focus:ring-3 focus:ring-[#4F3D85]/15"
                      />
                      {errors.email && (
                        <p className="flex items-center gap-1 text-[0.78rem] text-[#A43E5C]">
                          <AlertCircle className="h-3.5 w-3.5" /> {errors.email}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1 sm:col-span-2">
                      <label htmlFor="appt-treatment" className="text-[0.84rem] font-medium text-[#1D1829]">
                        Preferred Treatment
                      </label>
                      <select
                        id="appt-treatment"
                        value={form.treatment}
                        onChange={(e) => setForm((p) => ({ ...p, treatment: e.target.value }))}
                        className="w-full rounded-xl border border-[#E2DAEE] bg-white px-4 py-2.5 text-[0.94rem] focus:border-[#4F3D85] focus:outline-none focus:ring-3 focus:ring-[#4F3D85]/15"
                      >
                        <option value="">Routine Check-up / First Visit</option>
                        {TREATMENTS.map((t) => (
                          <option key={t.id} value={t.title}>
                            {t.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1 sm:col-span-2">
                      <label htmlFor="appt-window" className="text-[0.84rem] font-medium text-[#1D1829]">
                        Preferred Time Window
                      </label>
                      <select
                        id="appt-window"
                        value={form.preference}
                        onChange={(e) => setForm((p) => ({ ...p, preference: e.target.value }))}
                        className="w-full rounded-xl border border-[#E2DAEE] bg-white px-4 py-2.5 text-[0.94rem] focus:border-[#4F3D85] focus:outline-none focus:ring-3 focus:ring-[#4F3D85]/15"
                      >
                        <option>Morning (9 AM – 12 PM)</option>
                        <option>Afternoon (12 PM – 4 PM)</option>
                        <option>Evening (4 PM – 7 PM)</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 rounded-xl bg-[#F1ECF8]/70 px-3.5 py-2.5 text-[0.76rem] text-[#514A63]">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4F3D85]" aria-hidden="true" />
                    <span>
                      Prototype preview: no backend database is configured. Pickup & drop-off or wheelchair assistance can also be requested when calling the clinic.
                    </span>
                  </div>

                  <div className="pt-1">
                    <MagneticButton type="submit" variant="primary" size="md" className="w-full">
                      <span>Request Appointment</span>
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
