import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Info,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

const INITIAL_FORM = { name: '', email: '', message: '' };
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [draftPrepared, setDraftPrepared] = useState(null);
  const [copied, setCopied] = useState(false);

  const validateField = (field, value) => {
    const trimmed = value.trim();
    if (field === 'name') {
      if (!trimmed) return 'Please enter your name.';
      if (trimmed.length < 2) return 'Name should be at least 2 characters.';
    }
    if (field === 'email') {
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_REGEX.test(trimmed)) return 'Please enter a valid email address.';
    }
    if (field === 'message') {
      if (!trimmed) return 'Please write a short message.';
      if (trimmed.length < 12) return 'Please share at least 12 characters so I have context.';
    }
    return '';
  };

  const validateAll = (values) => {
    const nextErrors = {};
    ['name', 'email', 'message'].forEach((key) => {
      const err = validateField(key, values[key]);
      if (err) nextErrors[key] = err;
    });
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    const nextErrors = validateAll(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setDraftPrepared(null);
      return;
    }

    // Honest client-side handling: never pretend a backend email was sent!
    setDraftPrepared({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
    setCopied(false);
  };

  const handleCopyDraft = async () => {
    if (!draftPrepared) return;
    const text = `From: ${draftPrepared.name} <${draftPrepared.email}>\n\n${draftPrepared.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="editorial-grid-dark relative bg-[#111110] py-20 text-[#F4F1EA] md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Section Index */}
        <div className="mb-12 flex items-center justify-between border-b border-[#2B2A27] pb-4 md:mb-16">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-[#FF4D00]">05</span>
            <span className="font-mono text-xs tracking-[0.16em] text-[#F4F1EA] uppercase">
              Contact — Start A Conversation
            </span>
          </div>
          <span className="hidden font-mono text-[10px] tracking-[0.14em] text-[#9A9890] uppercase sm:inline">
            CLIENT-SIDE VALIDATION
          </span>
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Headline + Direct Social Channels */}
          <div className="lg:col-span-5">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.4rem,4.8vw,4.3rem)] font-bold leading-[0.95] tracking-[-0.04em] text-[#FAF8F4]"
            >
              HAVE AN IDEA?
              <br />
              LET&apos;S BUILD{' '}
              <span className="font-serif font-normal italic text-[#FF4D00]">
                something.
              </span>
            </motion.h2>

            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[#B5B2A8]">
              Whether you want to talk about an idea, discuss AI or operating systems,
              or share feedback on this portfolio, feel free to reach out on GitHub or
              LinkedIn—or draft a message here.
            </p>

            {/* Social Links */}
            <div className="mt-10 divide-y divide-[#2B2A27] border-y border-[#2B2A27]">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between py-5 transition-colors hover:text-[#FF4D00]"
              >
                <div>
                  <p className="font-mono text-[10px] tracking-[0.15em] text-[#9A9890] uppercase">
                    GITHUB
                  </p>
                  <p className="mt-1 font-display text-lg font-medium text-[#FAF8F4] transition-colors group-hover:text-[#FF4D00]">
                    github.com/chiradeep2006
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#9A9890] transition-transform duration-250 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#FF4D00]" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between py-5 transition-colors hover:text-[#FF4D00]"
              >
                <div>
                  <p className="font-mono text-[10px] tracking-[0.15em] text-[#9A9890] uppercase">
                    LINKEDIN
                  </p>
                  <p className="mt-1 font-display text-lg font-medium text-[#FAF8F4] transition-colors group-hover:text-[#FF4D00]">
                    Chiradeep B
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#9A9890] transition-transform duration-250 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#FF4D00]" />
              </a>
            </div>
          </div>

          {/* Right: Validated Contact Form (Honest No-Backend Behavior) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#2B2A27] bg-[#161614] p-6 sm:p-9 md:p-10"
            >
              <div className="mb-8 flex items-start gap-3 border border-[#2B2A27] bg-[#1B1B19] p-4">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4D00]" />
                <p className="text-xs leading-relaxed text-[#B5B2A8]">
                  <span className="font-medium text-[#FAF8F4]">Transparent note:</span>{' '}
                  This static portfolio has no backend mail server connected. Submitting
                  validates your message locally and prepares a copyable draft so you can
                  send it via LinkedIn or GitHub—no fake &ldquo;sent&rdquo; confirmation.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[10px] font-medium tracking-[0.15em] text-[#B5B2A8] uppercase"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    placeholder="e.g. Ananya Rao"
                    className={`w-full border bg-[#111110] px-4 py-3.5 text-sm text-[#FAF8F4] placeholder-[#5A5952] transition-colors focus:outline-none ${
                      errors.name
                        ? 'border-[#FF4D00] focus:border-[#FF4D00]'
                        : 'border-[#2B2A27] focus:border-[#F4F1EA]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="error-name"
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-xs text-[#FF7A45]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[10px] font-medium tracking-[0.15em] text-[#B5B2A8] uppercase"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="you@example.com"
                    className={`w-full border bg-[#111110] px-4 py-3.5 text-sm text-[#FAF8F4] placeholder-[#5A5952] transition-colors focus:outline-none ${
                      errors.email
                        ? 'border-[#FF4D00] focus:border-[#FF4D00]'
                        : 'border-[#2B2A27] focus:border-[#F4F1EA]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-xs text-[#FF7A45]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div className="mt-6">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[10px] font-medium tracking-[0.15em] text-[#B5B2A8] uppercase"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  placeholder="Tell me about your idea, question, or feedback..."
                  className={`w-full resize-y border bg-[#111110] px-4 py-3.5 text-sm text-[#FAF8F4] placeholder-[#5A5952] transition-colors focus:outline-none ${
                    errors.message
                      ? 'border-[#FF4D00] focus:border-[#FF4D00]'
                      : 'border-[#2B2A27] focus:border-[#F4F1EA]'
                  }`}
                />
                {errors.message && (
                  <p
                    id="error-message"
                    role="alert"
                    className="mt-2 flex items-center gap-1.5 text-xs text-[#FF7A45]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <MagneticButton
                  as="button"
                  type="submit"
                  className="inline-flex items-center gap-2.5 bg-[#FF4D00] px-7 py-4 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#FAF8F4] uppercase transition-colors hover:bg-[#FAF8F4] hover:text-[#111110]"
                >
                  <Send className="h-3.5 w-3.5" />
                  Send Message
                </MagneticButton>

                <span className="font-mono text-[10px] tracking-[0.1em] text-[#7E7C74] uppercase">
                  * All fields validated
                </span>
              </div>

              {/* Honest Validation / Draft Prepared Notice (NOT a fake sent state!) */}
              <AnimatePresence>
                {draftPrepared && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    role="status"
                    aria-live="polite"
                    className="mt-8 border border-[#FF4D00] bg-[#1B1B19] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-[10px] font-medium tracking-[0.15em] text-[#FF4D00] uppercase">
                        Message Not Transmitted — Draft Ready
                      </p>
                      <span className="font-mono text-[10px] text-[#9A9890]">
                        {draftPrepared.timestamp}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#D4D0C5]">
                      Your inputs passed validation, but no backend endpoint is attached to
                      deliver emails from this site. Copy your draft below and reach out
                      directly on LinkedIn or GitHub.
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="inline-flex items-center gap-1.5 bg-[#FAF8F4] px-4 py-2 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#111110] uppercase transition-colors hover:bg-[#FF4D00] hover:text-[#FAF8F4]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5" /> Copied Draft
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" /> Copy Message
                          </>
                        )}
                      </button>
                      <a
                        href={PROFILE.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 border border-[#F4F1EA]/30 px-4 py-2 font-mono text-[10px] font-medium tracking-[0.12em] text-[#F4F1EA] uppercase transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00]"
                      >
                        Send via LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
