import React, { useId, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, Send, Info } from "lucide-react";
import { TREATMENTS } from "../data/clinicData";
import { MagneticButton } from "./MotionPrimitives";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s\-()]{7,16}$/;

export function ContactFormCard({
  title = "We would love to hear from you",
  subtitle = "Share your dental question or preferred appointment inquiry. Required fields are marked with an asterisk (*).",
  defaultTreatment = "",
  compact = false,
}) {
  const uid = useId();
  const idName = `${uid}-name`;
  const idNameErr = `${uid}-name-err`;
  const idEmail = `${uid}-email`;
  const idEmailErr = `${uid}-email-err`;
  const idPhone = `${uid}-phone`;
  const idPhoneErr = `${uid}-phone-err`;
  const idService = `${uid}-service`;
  const idMessage = `${uid}-message`;

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: defaultTreatment,
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (values) => {
    const next = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    if (!values.email.trim()) {
      next.email = "Email address is required.";
    } else if (!EMAIL_RE.test(values.email.trim())) {
      next.email = "Please enter a valid email address (e.g. name@example.com).";
    }
    if (!values.phone.trim()) {
      next.phone = "Phone number is required so the clinic can reach you.";
    } else if (!PHONE_RE.test(values.phone.trim())) {
      next.phone = "Please enter a valid phone number (at least 8 digits).";
    }
    return next;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    const updated = { ...form, [field]: value };
    setForm(updated);
    if (touched[field]) {
      setErrors(validate(updated));
    }
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(form));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setTouched({ name: true, email: true, phone: true, message: true });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setForm({ name: "", email: "", phone: "", service: "", message: "" });
    setErrors({});
    setTouched({});
  };

  const fieldBase = (hasError) =>
    `w-full rounded-2xl border bg-[#FAF9FC] px-4 py-3 text-[0.95rem] text-[#1D1829] placeholder:text-[#867E99] transition-all duration-200 focus:bg-white focus:outline-none focus:ring-3 ${
      hasError
        ? "border-[#C45B7A] focus:border-[#C45B7A] focus:ring-[#C45B7A]/20"
        : "border-[#E2DAEE] hover:border-[#CFC3E2] focus:border-[#4F3D85] focus:ring-[#4F3D85]/15"
    }`;

  return (
    <div
      className={`rounded-[2rem] border border-[#E2DAEE] bg-white ${
        compact ? "p-6 sm:p-8" : "p-7 sm:p-10"
      } shadow-[0_20px_50px_-24px_rgba(45,31,84,0.14)]`}
    >
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="flex flex-col items-start gap-5 py-6"
            role="status"
            aria-live="polite"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F4F1] text-[#2B7A69]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-[1.75rem] font-medium text-[#1D1829]">
                Thank you, {form.name.trim().split(" ")[0]}
              </h3>
              <p className="text-[0.96rem] leading-relaxed text-[#514A63]">
                Your inquiry has passed validation and is previewed below. Because this is a frontend design prototype with no live backend connected, your message has <strong>not</strong> been transmitted to a server.
              </p>
            </div>

            <div className="w-full rounded-2xl bg-[#F1ECF8]/75 p-4 text-[0.86rem] text-[#514A63] space-y-1.5">
              <p>
                <span className="font-medium text-[#1D1829]">Email:</span> {form.email}
              </p>
              <p>
                <span className="font-medium text-[#1D1829]">Phone:</span> {form.phone}
              </p>
              {form.service && (
                <p>
                  <span className="font-medium text-[#1D1829]">Service Interest:</span>{" "}
                  {form.service}
                </p>
              )}
              {form.message.trim() && (
                <p>
                  <span className="font-medium text-[#1D1829]">Message:</span> {form.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <MagneticButton variant="primary" size="sm" onClick={handleReset}>
                Send Another Inquiry
              </MagneticButton>
              <a
                href="tel:+919862890897"
                className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#CFC3E2] px-5 text-[0.88rem] font-medium text-[#1D1829] hover:bg-[#F1ECF8] transition-colors"
              >
                Call +91 9862890897
              </a>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5"
          >
            <div className="space-y-2 pb-1">
              <h3 className="font-display text-[1.65rem] sm:text-[1.95rem] font-medium leading-[1.15] text-[#1D1829]">
                {title}
              </h3>
              <p className="text-[0.93rem] leading-relaxed text-[#514A63]">{subtitle}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Name */}
              <div className="space-y-1.5 sm:col-span-2">
                <label
                  htmlFor={idName}
                  className="block text-[0.86rem] font-medium text-[#1D1829]"
                >
                  Name <span className="text-[#C45B7A]">*</span>
                </label>
                <input
                  id={idName}
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange("name")}
                  onBlur={handleBlur("name")}
                  aria-required="true"
                  aria-invalid={Boolean(errors.name && touched.name)}
                  aria-describedby={errors.name && touched.name ? idNameErr : undefined}
                  className={fieldBase(Boolean(errors.name && touched.name))}
                />
                {errors.name && touched.name && (
                  <p id={idNameErr} className="flex items-center gap-1.5 text-[0.8rem] text-[#A43E5C]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label
                  htmlFor={idEmail}
                  className="block text-[0.86rem] font-medium text-[#1D1829]"
                >
                  Email <span className="text-[#C45B7A]">*</span>
                </label>
                <input
                  id={idEmail}
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange("email")}
                  onBlur={handleBlur("email")}
                  aria-required="true"
                  aria-invalid={Boolean(errors.email && touched.email)}
                  aria-describedby={errors.email && touched.email ? idEmailErr : undefined}
                  className={fieldBase(Boolean(errors.email && touched.email))}
                />
                {errors.email && touched.email && (
                  <p id={idEmailErr} className="flex items-center gap-1.5 text-[0.8rem] text-[#A43E5C]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label
                  htmlFor={idPhone}
                  className="block text-[0.86rem] font-medium text-[#1D1829]"
                >
                  Phone Number <span className="text-[#C45B7A]">*</span>
                </label>
                <input
                  id={idPhone}
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 98XXXXXXXX"
                  value={form.phone}
                  onChange={handleChange("phone")}
                  onBlur={handleBlur("phone")}
                  aria-required="true"
                  aria-invalid={Boolean(errors.phone && touched.phone)}
                  aria-describedby={errors.phone && touched.phone ? idPhoneErr : undefined}
                  className={fieldBase(Boolean(errors.phone && touched.phone))}
                />
                {errors.phone && touched.phone && (
                  <p id={idPhoneErr} className="flex items-center gap-1.5 text-[0.8rem] text-[#A43E5C]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Optional Service Interest */}
              <div className="space-y-1.5 sm:col-span-2">
                <label
                  htmlFor={idService}
                  className="flex items-center justify-between text-[0.86rem] font-medium text-[#1D1829]"
                >
                  <span>Treatment / Service Interest</span>
                  <span className="font-normal text-[0.76rem] text-[#6E6682]">Optional</span>
                </label>
                <select
                  id={idService}
                  name="service"
                  value={form.service}
                  onChange={handleChange("service")}
                  className={fieldBase(false)}
                >
                  <option value="">General Consultation / Not sure yet</option>
                  {TREATMENTS.map((t) => (
                    <option key={t.id} value={t.title}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Optional Message */}
              <div className="space-y-1.5 sm:col-span-2">
                <label
                  htmlFor={idMessage}
                  className="flex items-center justify-between text-[0.86rem] font-medium text-[#1D1829]"
                >
                  <span>Your Message</span>
                  <span className="font-normal text-[0.76rem] text-[#6E6682]">Optional</span>
                </label>
                <textarea
                  id={idMessage}
                  name="message"
                  rows={4}
                  placeholder="Tell us how Dr. Anupriya and our team can help you or your family..."
                  value={form.message}
                  onChange={handleChange("message")}
                  className={`${fieldBase(false)} resize-y min-h-[116px]`}
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <MagneticButton
                type="submit"
                variant="rose"
                size="md"
                cursorLabel="Send"
                className="w-full sm:w-auto px-8"
              >
                <span>Submit</span>
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </MagneticButton>
              <p className="inline-flex items-start gap-1.5 text-[0.76rem] leading-snug text-[#6E6682] max-w-[260px]">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4F3D85]" aria-hidden="true" />
                <span>UI prototype only — submissions validate locally and are not sent to a backend.</span>
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
