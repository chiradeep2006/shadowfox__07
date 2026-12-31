import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Phone,
  MapPin,
  Mail,
  Clock,
  ShieldCheck,
  Star,
  Plus,
  Minus,
  Info,
  Check,
  HeartPulse,
  Calendar,
} from "lucide-react";
import {
  CLINIC_INFO,
  WHY_CHOOSE_PILLARS,
  TREATMENTS,
  CORE_TREATMENT_IDS,
  DOCTORS,
  TESTIMONIALS,
  AMENITIES,
  ILLUSTRATIVE_CARE_TIERS,
  FAQS,
} from "../data/clinicData";
import {
  MagneticButton,
  EditorialReveal,
  SectionEyebrow,
  SoftIcon,
  SANCTUARY_EASE,
} from "../components/MotionPrimitives";
import { ContactFormCard } from "../components/ContactFormCard";

const PREVIEW_FAQ_IDS = [1, 2, 6, 8];

export function HomePage({
  onNavigate,
  onOpenAppointment,
  onOpenEmergency,
  onSelectTreatment,
}) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [paused, setPaused] = useState(false);
  const [openFaqId, setOpenFaqId] = useState(PREVIEW_FAQ_IDS[0]);

  const coreTreatments = CORE_TREATMENT_IDS.map((id) =>
    TREATMENTS.find((t) => t.id === id)
  ).filter(Boolean);

  const previewFaqs = FAQS.filter((f) => PREVIEW_FAQ_IDS.includes(f.id));

  // Calm rotating patient quote showcase (pauses on hover)
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6200);
    return () => clearInterval(timer);
  }, [paused]);

  const pillarStyles = {
    lavender: "bg-[#F1ECF8] border-[#E2DAEE] text-[#1D1829]",
    ice: "bg-[#EDF3FA] border-[#D7E4F3] text-[#1D1829]",
    blush: "bg-[#FAF0F3] border-[#F0D8E0] text-[#1D1829]",
    surface: "bg-white border-[#E2DAEE] text-[#1D1829]",
  };

  const pillarIconBg = {
    lavender: "bg-white text-[#4F3D85]",
    ice: "bg-white text-[#2D66A3]",
    blush: "bg-white text-[#C45B7A]",
    surface: "bg-[#F1ECF8] text-[#4F3D85]",
  };

  const serviceTone = {
    lavender: "bg-[#F1ECF8] text-[#4F3D85]",
    ice: "bg-[#EDF3FA] text-[#2D66A3]",
    blush: "bg-[#FAF0F3] text-[#C45B7A]",
  };

  return (
    <div className="relative overflow-hidden">
      {/* ============================================================
          1. ASYMMETRIC ARCHITECTURAL HERO
         ============================================================ */}
      <section className="relative bg-[#FAF9FC] bg-clinic-grid pt-8 pb-20 lg:pt-14 lg:pb-28">
        {/* Soft pastel ambient washes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-[460px] w-[460px] rounded-full bg-[#E7DFF3]/55 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#FAF0F3]/90 blur-[100px]"
        />

        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Hero Editorial Copy Column */}
            <div className="lg:col-span-7 space-y-7">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: SANCTUARY_EASE }}
                className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#E2DAEE] bg-white/85 px-4 py-1.5 backdrop-blur-sm"
              >
                <span className="h-2 w-2 rounded-full bg-[#2B7A69]" aria-hidden="true" />
                <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[#4F3D85]">
                  Established 2004 · Hosur
                </span>
                <span className="text-[#CFC3E2]" aria-hidden="true">
                  |
                </span>
                <span className="text-[0.8rem] text-[#514A63]">
                  Led by Dr. Anupriya
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease: SANCTUARY_EASE }}
                className="font-display text-[clamp(2.45rem,5.2vw,4.65rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#1D1829]"
              >
                Specialized Dental Care for{" "}
                <span className="italic font-normal text-[#4F3D85]">
                  Women, Children
                </span>{" "}
                &amp; Families
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.68, delay: 0.16, ease: SANCTUARY_EASE }}
                className="max-w-[560px] text-[1.06rem] sm:text-[1.15rem] leading-[1.7] text-[#514A63]"
              >
                Experience compassionate, expert-led dental services tailored to your needs, all in a modern and welcoming environment.
              </motion.p>

              {/* CTA Pair */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.68, delay: 0.24, ease: SANCTUARY_EASE }}
                className="flex flex-col gap-3 sm:flex-row sm:items-center pt-1"
              >
                <MagneticButton
                  variant="primary"
                  size="lg"
                  onClick={() => onOpenAppointment()}
                  cursorLabel="Book"
                  className="w-full sm:w-auto"
                >
                  <Calendar className="h-4.5 w-4.5" aria-hidden="true" />
                  <span>Fix an Appointment</span>
                  <ArrowUpRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>

                <MagneticButton
                  variant="secondary"
                  size="lg"
                  onClick={onOpenEmergency}
                  cursorLabel="Urgent"
                  className="w-full sm:w-auto border-[#E7C2CE] bg-[#FAF0F3]/80 text-[#963653] hover:bg-[#FAF0F3]"
                >
                  <HeartPulse className="h-4.5 w-4.5 text-[#C45B7A]" aria-hidden="true" />
                  <span>Emergency Dental Support</span>
                </MagneticButton>
              </motion.div>

              {/* Hairline Trust Metadata Strip (facts strictly from brief) */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.36 }}
                className="grid grid-cols-3 gap-4 border-t border-[#E2DAEE] pt-7 max-w-[540px]"
              >
                <div>
                  <p className="font-display text-[1.65rem] sm:text-[1.95rem] font-medium text-[#1D1829] leading-none">
                    20+
                  </p>
                  <p className="mt-1.5 text-[0.78rem] sm:text-[0.82rem] text-[#514A63] leading-snug">
                    Years expertise
                  </p>
                </div>
                <div className="border-l border-[#E2DAEE] pl-4">
                  <p className="font-display text-[1.65rem] sm:text-[1.95rem] font-medium text-[#1D1829] leading-none">
                    9
                  </p>
                  <p className="mt-1.5 text-[0.78rem] sm:text-[0.82rem] text-[#514A63] leading-snug">
                    Specialist doctors
                  </p>
                </div>
                <div className="border-l border-[#E2DAEE] pl-4">
                  <p className="font-display text-[1.65rem] sm:text-[1.95rem] font-medium text-[#1D1829] leading-none">
                    15
                  </p>
                  <p className="mt-1.5 text-[0.78rem] sm:text-[0.82rem] text-[#514A63] leading-snug">
                    Dental treatments
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Hero Sculpted Arch Visual Column */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
              {/* Subtle geometric halo behind arch */}
              <div
                aria-hidden="true"
                className="absolute -right-6 -top-6 h-full w-full max-w-[440px] rounded-[16rem_16rem_2rem_2rem] border border-[#CFC3E2]/70 hidden sm:block"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.14, ease: SANCTUARY_EASE }}
                className="relative w-full max-w-[440px]"
              >
                <div
                  className="relative overflow-hidden rounded-[14rem_14rem_2rem_2rem] border border-white/80 bg-[#F1ECF8] shadow-[0_30px_70px_-24px_rgba(45,31,84,0.22)] aspect-[4/5]"
                  data-cursor="Clinic"
                >
                  <img
                    src="/images/dental-suite.jpg"
                    alt="Clean, bright modern dental treatment room at Sakthi Dental Clinic aesthetic"
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                  {/* Soft lavender editorial glaze at base for legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#191326]/65 via-[#191326]/20 to-transparent"
                  />
                  <div className="absolute inset-x-5 bottom-5 flex items-end justify-between text-white">
                    <div>
                      <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-white/80">
                        Modern Calm Suite
                      </p>
                      <p className="font-display text-[1.15rem] font-medium">
                        Designed for comfort
                      </p>
                    </div>
                    <span className="rounded-full bg-white/20 backdrop-blur-md px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em]">
                      Hosur
                    </span>
                  </div>
                </div>

                {/* Floating calm reassurance card */}
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.42, ease: SANCTUARY_EASE }}
                  className="mt-4 sm:mt-0 sm:absolute sm:-left-10 sm:bottom-24 rounded-2xl border border-[#E2DAEE] bg-white/95 backdrop-blur-md p-4 shadow-[0_18px_40px_-14px_rgba(45,31,84,0.18)] max-w-[235px]"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F4F1] text-[#2B7A69]">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[0.84rem] font-semibold text-[#1D1829]">
                        Wheelchair &amp; Pickup
                      </p>
                      <p className="mt-0.5 text-[0.75rem] leading-snug text-[#514A63]">
                        Barrier-free access &amp; local transport support.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. WELCOME MESSAGE / ASSURANCE BANNER
         ============================================================ */}
      <section className="relative bg-[#F1ECF8] py-14 lg:py-20 border-y border-[#E2DAEE]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <EditorialReveal>
            <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[2rem] bg-white border border-[#E2DAEE] shadow-[0_20px_50px_-24px_rgba(45,31,84,0.14)] lg:grid-cols-12">
              <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 space-y-5">
                <SectionEyebrow index="01" label="Our Promise" />
                <h2 className="font-display text-[clamp(1.75rem,3vw,2.6rem)] font-medium leading-[1.15] text-[#1D1829]">
                  You are always in safe hands.{" "}
                  <span className="italic font-normal text-[#4F3D85]">
                    We are ready to help, anytime.
                  </span>
                </h2>
                <p className="text-[0.98rem] leading-[1.72] text-[#514A63]">
                  From a child’s first gentle check-up to complete restorative care for parents and senior citizens, every appointment begins with patience, clear explanation, and calm clinical attention.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={CLINIC_INFO.phonesHref[0]}
                    data-cursor="Call"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#4F3D85] px-5 text-[0.88rem] font-medium text-white hover:bg-[#3C2C6B] transition-colors"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{CLINIC_INFO.phones[0]}</span>
                  </a>
                  <span className="text-[0.85rem] text-[#514A63]">
                    {CLINIC_INFO.amenitiesHours}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 h-full min-h-[280px] sm:min-h-[340px] relative overflow-hidden">
                <img
                  src="/images/dental-care.jpg"
                  alt="Dentist explaining a digital panoramic dental X-ray to a calm patient with lavender headrest"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/15 to-transparent"
                />
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* ============================================================
          3. WHY CHOOSE SAKTHI DENTAL CLINIC (4 Varied Pillars)
         ============================================================ */}
      <section className="bg-[#FAF9FC] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <EditorialReveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-14">
            <div className="max-w-2xl space-y-4">
              <SectionEyebrow index="02" label="Why Choose Sakthi" />
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.1] text-[#1D1829]">
                Thoughtful dentistry built around{" "}
                <span className="italic font-normal text-[#4F3D85]">
                  trust &amp; clarity
                </span>
              </h2>
            </div>
            <p className="max-w-md text-[0.98rem] leading-relaxed text-[#514A63]">
              A calm local sanctuary combining specialist depth, gentle communication, and modern clinical technology under one Hosur roof.
            </p>
          </EditorialReveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_PILLARS.map((pillar, i) => (
              <EditorialReveal key={pillar.id} delay={i * 0.07}>
                <article
                  className={`group flex h-full flex-col justify-between rounded-[1.75rem] border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-18px_rgba(79,61,133,0.16)] ${pillarStyles[pillar.tone]}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-7">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-xs transition-transform duration-300 group-hover:scale-105 ${pillarIconBg[pillar.tone]}`}
                      >
                        <SoftIcon name={pillar.icon} className="h-5.5 w-5.5" />
                      </div>
                      <span className="font-mono text-[0.72rem] tracking-[0.12em] text-[#6E6682]">
                        {pillar.index}
                      </span>
                    </div>
                    <h3 className="font-display text-[1.4rem] font-medium leading-snug text-[#1D1829]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-[0.94rem] leading-relaxed text-[#514A63]">
                      {pillar.description}
                    </p>
                  </div>
                  <p className="mt-6 border-t border-[#1D1829]/8 pt-4 text-[0.82rem] leading-relaxed text-[#6E6682]">
                    {pillar.detail}
                  </p>
                </article>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          4. EXPLORE OUR SERVICES (Core 6 Treatments — Asymmetric Bento)
         ============================================================ */}
      <section className="relative bg-white py-20 lg:py-28 border-y border-[#E2DAEE]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <EditorialReveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-14">
            <div className="max-w-2xl space-y-4">
              <SectionEyebrow index="03" label="Core Treatments" />
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.1] text-[#1D1829]">
                Explore Our Services
              </h2>
              <p className="text-[1rem] leading-relaxed text-[#514A63] max-w-xl">
                Six everyday treatments highlighted for our families — select any service to read the complete clinical guide, or explore all 15 treatments we offer in Hosur.
              </p>
            </div>
            <MagneticButton
              variant="secondary"
              size="md"
              onClick={() => onNavigate("treatments")}
              cursorLabel="Explore"
              className="self-start lg:self-auto"
            >
              <span>View Full List of Treatments</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
          </EditorialReveal>

          {/* Asymmetric 12-col editorial layout (non-repetitive) */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
            {coreTreatments.map((t, idx) => {
              // First two items featured wider on desktop
              const spanClass =
                idx === 0
                  ? "lg:col-span-7"
                  : idx === 1
                    ? "lg:col-span-5"
                    : idx === 2
                      ? "lg:col-span-4"
                      : idx === 3
                        ? "lg:col-span-4"
                        : idx === 4
                          ? "lg:col-span-4"
                          : "lg:col-span-12";

              const isBannerRow = idx === 5;

              return (
                <EditorialReveal
                  key={t.id}
                  delay={idx * 0.05}
                  className={spanClass}
                >
                  <button
                    type="button"
                    onClick={() => onSelectTreatment(t)}
                    data-cursor="Read"
                    className={`group flex h-full w-full text-left rounded-[1.85rem] border border-[#E2DAEE] bg-[#FAF9FC] p-7 sm:p-8 transition-all duration-300 hover:bg-white hover:border-[#CFC3E2] hover:-translate-y-1 hover:shadow-[0_22px_48px_-20px_rgba(79,61,133,0.16)] cursor-pointer ${
                      isBannerRow
                        ? "flex-col md:flex-row md:items-center md:justify-between gap-6 bg-gradient-to-r from-[#EDF3FA]/80 via-[#F1ECF8]/70 to-[#FAF0F3]/80"
                        : "flex-col justify-between gap-8"
                    }`}
                  >
                    <div className={isBannerRow ? "flex flex-col sm:flex-row sm:items-center gap-6" : ""}>
                      <div className={`flex items-center justify-between ${isBannerRow ? "" : "mb-6"}`}>
                        <div
                          className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${serviceTone[t.accent]}`}
                        >
                          <SoftIcon name={t.icon} className="h-6 w-6" />
                        </div>
                        {!isBannerRow && (
                          <span className="rounded-full bg-white border border-[#E2DAEE] px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[#6E6682]">
                            {t.category}
                          </span>
                        )}
                      </div>

                      <div className="space-y-2.5">
                        {isBannerRow && (
                          <span className="inline-block font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[#2D66A3]">
                            {t.category} · Braces &amp; Clear Aligners
                          </span>
                        )}
                        <h3 className="font-display text-[1.45rem] sm:text-[1.6rem] font-medium leading-snug text-[#1D1829] group-hover:text-[#4F3D85] transition-colors">
                          {t.homeTitle}
                        </h3>
                        <p className="text-[0.95rem] leading-relaxed text-[#514A63] max-w-lg">
                          {t.shortDesc}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-[0.88rem] font-medium text-[#4F3D85] shrink-0">
                      <span className="nav-link-underline">Read treatment details</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </button>
                </EditorialReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          5. MEET DR. ANUPRIYA, 9 DOCTORS & MODERN TECHNOLOGY
         ============================================================ */}
      <section className="bg-[#FAF9FC] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Editorial Dual Photo Collage */}
            <EditorialReveal className="lg:col-span-6 relative">
              <div className="grid grid-cols-12 gap-4 items-end">
                <div className="col-span-8 overflow-hidden rounded-[2rem] border border-[#E2DAEE] bg-white shadow-[0_24px_56px_-22px_rgba(45,31,84,0.18)] aspect-[4/3]">
                  <img
                    src="/images/dental-hero.jpg"
                    alt="Bright modern dental room at Sakthi Dental Clinic environment"
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="col-span-4 overflow-hidden rounded-[1.5rem] border border-[#E2DAEE] bg-[#191326] shadow-lg aspect-[3/4]">
                  <img
                    src="/images/dental-consult.jpg"
                    alt="Clinician carefully inspecting a 3D dental diagnostic scan"
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
                  />
                </div>
              </div>

              {/* Credential badge */}
              <div className="mt-4 rounded-2xl border border-[#E2DAEE] bg-white p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#4F3D85]">
                    Clinical Leadership
                  </p>
                  <p className="font-display text-[1.2rem] font-medium text-[#1D1829]">
                    Dr. Anupriya · Founder
                  </p>
                  <p className="text-[0.82rem] text-[#514A63]">
                    Graduated 2000 · Mathura Clinic (6 yrs) · Chandara Hospital PHC (10+ yrs)
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F1ECF8] font-display text-[1.1rem] font-medium text-[#4F3D85]">
                  DA
                </div>
              </div>
            </EditorialReveal>

            {/* Right Story Copy */}
            <EditorialReveal delay={0.12} className="lg:col-span-6 space-y-6">
              <SectionEyebrow index="04" label="About Sakthi Dental" />
              <h2 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-medium leading-[1.12] text-[#1D1829]">
                Your smile isn’t just treated —{" "}
                <span className="italic font-normal text-[#C45B7A]">
                  it’s celebrated.
                </span>
              </h2>
              <p className="text-[1rem] leading-[1.78] text-[#514A63]">
                In 2004, Dr. Anupriya established Sakthi Dental Clinic in Hosur with a clear vision to make high-quality dental care accessible to all. With over 20 years of clinical expertise and a collaborative team of nine specialists, every visit is built around comfort, precision, and lasting wellbeing.
              </p>

              {/* Monogram Specialist Team Strip */}
              <div className="pt-2 space-y-3">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#6E6682]">
                  9 Dedicated Doctors &amp; Specialists
                </p>
                <div className="flex flex-wrap gap-2">
                  {DOCTORS.map((doc) => (
                    <span
                      key={doc.name}
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.78rem] ${
                        doc.featured
                          ? "border-[#4F3D85]/30 bg-[#F1ECF8] text-[#4F3D85] font-medium"
                          : "border-[#E2DAEE] bg-white text-[#514A63]"
                      }`}
                    >
                      <span className="font-mono text-[0.65rem] font-medium opacity-75">
                        {doc.initials}
                      </span>
                      <span>{doc.role}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <MagneticButton
                  variant="primary"
                  size="md"
                  onClick={() => onNavigate("about")}
                  cursorLabel="About"
                >
                  <span>Meet Dr. Anupriya &amp; Team</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </MagneticButton>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* ============================================================
          6. CLINIC FACILITIES / AMENITIES (All 5 Exact Brief Items)
         ============================================================ */}
      <section className="bg-[#F1ECF8] py-16 lg:py-22 border-y border-[#E2DAEE]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <EditorialReveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div className="space-y-3">
              <SectionEyebrow index="05" label="Accessibility & Comfort" />
              <h2 className="font-display text-[clamp(1.8rem,3.2vw,2.65rem)] font-medium text-[#1D1829]">
                Clinic Facilities
              </h2>
            </div>
            <p className="text-[0.9rem] text-[#514A63] max-w-sm">
              Designed so mothers, children, working adults, and senior citizens visit with zero stress.
            </p>
          </EditorialReveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {AMENITIES.map((item, idx) => (
              <EditorialReveal key={item.id} delay={idx * 0.05}>
                <div className="flex h-full flex-col gap-4 rounded-[1.5rem] border border-[#E2DAEE] bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#CFC3E2] hover:shadow-md">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F1ECF8] text-[#4F3D85]">
                    <SoftIcon name={item.icon} className="h-5 w-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-[0.96rem] font-semibold leading-snug text-[#1D1829]">
                      {item.title}
                    </h3>
                    <p className="text-[0.82rem] leading-relaxed text-[#514A63]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          7. ILLUSTRATIVE CARE & FEE GUIDE (Explicitly Sample INR ₹)
         ============================================================ */}
      <section className="bg-[#FAF9FC] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <EditorialReveal className="mx-auto max-w-2xl text-center space-y-4 mb-10">
            <SectionEyebrow index="06" label="Fee Transparency Preview" className="justify-center" />
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.12] text-[#1D1829]">
              Care Tiers &amp; Illustrative Reference
            </h2>
            <p className="text-[0.98rem] leading-relaxed text-[#514A63]">
              Clear, honest planning helps families decide with confidence. Official Sakthi Dental Clinic treatment tariffs are confirmed individually after clinical examination.
            </p>
          </EditorialReveal>

          {/* Prominent ethical disclaimer */}
          <EditorialReveal className="mx-auto max-w-3xl mb-12">
            <div className="flex items-start gap-3 rounded-2xl border border-[#E7C98A] bg-[#FDF5E6] px-5 py-4 text-[0.86rem] leading-relaxed text-[#6B470D]">
              <Info className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#9C6615]" aria-hidden="true" />
              <p>
                <strong>Illustrative Sample Pricing (INR ₹) — Not Official Clinic Rates:</strong>{" "}
                The official client brief did not supply a fee schedule. Ranges below are labelled placeholders demonstrating how Sakthi Dental Clinic can present transparent Indian Rupee estimates once its official rate card is provided.
              </p>
            </div>
          </EditorialReveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 items-stretch">
            {ILLUSTRATIVE_CARE_TIERS.map((tier, idx) => (
              <EditorialReveal key={tier.id} delay={idx * 0.08}>
                <div
                  className={`flex h-full flex-col justify-between rounded-[2rem] border p-8 transition-all duration-300 ${
                    tier.highlighted
                      ? "bg-[#191326] border-[#191326] text-white shadow-[0_28px_60px_-20px_rgba(25,19,38,0.38)] lg:-translate-y-2"
                      : "bg-white border-[#E2DAEE] text-[#1D1829] hover:border-[#CFC3E2] hover:shadow-lg"
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[0.68rem] uppercase tracking-[0.16em] ${
                          tier.highlighted ? "text-[#E9A6BA]" : "text-[#4F3D85]"
                        }`}
                      >
                        {tier.label}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] ${
                          tier.highlighted
                            ? "bg-white/12 text-[#CBC3DC]"
                            : "bg-[#FDF5E6] text-[#8C5B0E] border border-[#E7C98A]"
                        }`}
                      >
                        Illustrative
                      </span>
                    </div>

                    <div>
                      <h3
                        className={`font-display text-[1.5rem] font-medium leading-snug ${
                          tier.highlighted ? "text-white" : "text-[#1D1829]"
                        }`}
                      >
                        {tier.title}
                      </h3>
                      <p
                        className={`mt-2 text-[0.9rem] leading-relaxed ${
                          tier.highlighted ? "text-[#CBC3DC]" : "text-[#514A63]"
                        }`}
                      >
                        {tier.description}
                      </p>
                    </div>

                    <div
                      className={`border-y py-5 ${
                        tier.highlighted ? "border-white/14" : "border-[#E2DAEE]"
                      }`}
                    >
                      <p
                        className={`font-display text-[2.1rem] font-medium leading-none tracking-[-0.02em] ${
                          tier.highlighted ? "text-white" : "text-[#1D1829]"
                        }`}
                      >
                        {tier.sampleRange}
                      </p>
                      <p
                        className={`mt-1.5 text-[0.78rem] ${
                          tier.highlighted ? "text-[#ABA0C6]" : "text-[#6E6682]"
                        }`}
                      >
                        {tier.cadence} · Confirm at clinic
                      </p>
                    </div>

                    <ul className="space-y-3">
                      {tier.includes.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-[0.9rem]">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              tier.highlighted ? "text-[#9EC6F2]" : "text-[#2B7A69]"
                            }`}
                            aria-hidden="true"
                          />
                          <span className={tier.highlighted ? "text-[#E5DDF2]" : "text-[#514A63]"}>
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-8">
                    <MagneticButton
                      variant={tier.highlighted ? "light" : "secondary"}
                      size="md"
                      onClick={() => onOpenAppointment(tier.title)}
                      cursorLabel="Book"
                      className="w-full"
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          8. WHAT OUR PATIENTS SAY (Exact 3 Authentic Testimonials)
         ============================================================ */}
      <section
        className="bg-white py-20 lg:py-28 border-y border-[#E2DAEE]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <EditorialReveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-12">
            <div className="space-y-3">
              <SectionEyebrow index="07" label="Patient Voices" />
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.1] text-[#1D1829]">
                What Our Patients Say
              </h2>
            </div>
            <div className="flex items-center gap-2" role="tablist" aria-label="Select featured patient quote">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTestimonial === idx}
                  aria-label={`Show quote from ${item.author}`}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    activeTestimonial === idx
                      ? "w-10 bg-[#4F3D85]"
                      : "w-2.5 bg-[#E2DAEE] hover:bg-[#CFC3E2]"
                  }`}
                />
              ))}
            </div>
          </EditorialReveal>

          {/* Featured Rotating Quote Stage */}
          <div className="mb-8 rounded-[2.2rem] bg-[#F1ECF8] border border-[#E2DAEE] p-8 sm:p-12 lg:p-14 min-h-[250px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={TESTIMONIALS[activeTestimonial].id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: SANCTUARY_EASE }}
                className="space-y-6 max-w-4xl"
              >
                <div className="flex items-center gap-1 text-[#C45B7A]" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="font-display text-[clamp(1.45rem,2.6vw,2.2rem)] font-normal leading-[1.35] text-[#1D1829]">
                  “{TESTIMONIALS[activeTestimonial].quote}”
                </p>
                <footer className="flex flex-wrap items-center gap-3 pt-1">
                  <span className="font-semibold text-[#1D1829]">
                    — {TESTIMONIALS[activeTestimonial].author}
                  </span>
                  <span className="text-[#CFC3E2]" aria-hidden="true">•</span>
                  <span className="text-[0.9rem] text-[#514A63]">
                    {TESTIMONIALS[activeTestimonial].context}
                  </span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* All 3 authentic quotes visible in calm cards */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <EditorialReveal key={item.id} delay={idx * 0.06}>
                <button
                  type="button"
                  onClick={() => setActiveTestimonial(idx)}
                  className={`flex h-full w-full flex-col justify-between text-left rounded-[1.5rem] border p-6 transition-all duration-300 cursor-pointer ${
                    activeTestimonial === idx
                      ? "border-[#4F3D85]/45 bg-white shadow-[0_14px_34px_-16px_rgba(79,61,133,0.2)]"
                      : "border-[#E2DAEE] bg-[#FAF9FC] hover:bg-white"
                  }`}
                >
                  <p className="text-[0.92rem] leading-relaxed text-[#514A63]">
                    “{item.quote}”
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#E2DAEE]/80 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[0.88rem] font-semibold text-[#1D1829]">
                        {item.author}
                      </p>
                      <p className="text-[0.76rem] text-[#6E6682]">{item.context}</p>
                    </div>
                    <span className="font-mono text-[0.7rem] text-[#4F3D85]">5/5</span>
                  </div>
                </button>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          9. FREQUENTLY ASKED QUESTIONS PREVIEW
         ============================================================ */}
      <section className="bg-[#FAF9FC] py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-4 space-y-5">
              <SectionEyebrow index="08" label="Patient Guidance" />
              <h2 className="font-display text-[clamp(1.9rem,3vw,2.65rem)] font-medium leading-[1.14] text-[#1D1829]">
                Questions before your visit?
              </h2>
              <p className="text-[0.96rem] leading-relaxed text-[#514A63]">
                Honest, clear answers to common dental concerns — from scaling safety and tooth pain to milk teeth and braces timing.
              </p>
              <MagneticButton
                variant="secondary"
                size="md"
                onClick={() => onNavigate("faqs")}
                cursorLabel="Read"
              >
                <span>View All 14 FAQs</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </EditorialReveal>

            <div className="lg:col-span-8 divide-y divide-[#E2DAEE] rounded-[2rem] border border-[#E2DAEE] bg-white px-6 sm:px-8">
              {previewFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-display text-[1.18rem] sm:text-[1.28rem] font-medium leading-snug text-[#1D1829] hover:text-[#4F3D85] transition-colors">
                        {faq.question}
                      </span>
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F1ECF8] text-[#4F3D85]">
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: SANCTUARY_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 pr-10 text-[0.95rem] leading-[1.72] text-[#514A63]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          10. FINAL CONVERSION CTA BAND
         ============================================================ */}
      <section className="px-5 sm:px-8 xl:px-12 py-6 bg-[#FAF9FC]">
        <EditorialReveal>
          <div className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[2.5rem] bg-[#191326] px-7 py-16 text-center sm:px-12 lg:py-22">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#4F3D85]/45 blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#C45B7A]/25 blur-[90px]"
            />

            <div className="relative mx-auto max-w-2xl space-y-6">
              <SectionEyebrow index="09" label="Ready When You Are" light className="justify-center" />
              <h2 className="font-display text-[clamp(2rem,4vw,3.3rem)] font-medium leading-[1.1] text-white">
                Calm, expert dental care for every generation in Hosur
              </h2>
              <p className="text-[1.02rem] leading-relaxed text-[#CBC3DC]">
                Whether you’re planning a child’s first check-up, orthodontic braces, or routine family scaling, Dr. Anupriya and her nine-specialist team are here to welcome you.
              </p>
              <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row">
                <MagneticButton
                  variant="light"
                  size="lg"
                  onClick={() => onOpenAppointment()}
                  cursorLabel="Book"
                  className="w-full sm:w-auto px-9"
                >
                  <span>Fix an Appointment</span>
                  <ArrowUpRight className="h-4.5 w-4.5" />
                </MagneticButton>
              </div>
              <p className="pt-1 text-[0.86rem] text-[#B8AED0]">
                Prefer speaking to us directly? Call{" "}
                <a href={CLINIC_INFO.phonesHref[0]} className="font-mono text-white hover:underline">
                  {CLINIC_INFO.phones[0]}
                </a>
              </p>
            </div>
          </div>
        </EditorialReveal>
      </section>

      {/* ============================================================
          11. INLINE CONTACT / LEAD CAPTURE SPLIT
         ============================================================ */}
      <section className="bg-[#FAF9FC] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Form */}
            <EditorialReveal className="lg:col-span-7">
              <ContactFormCard title="We would love to hear from you" />
            </EditorialReveal>

            {/* Right Reach Us */}
            <EditorialReveal delay={0.1} className="lg:col-span-5 space-y-6 lg:pl-4">
              <div className="space-y-3">
                <SectionEyebrow index="10" label="Visit Us" />
                <h2 className="font-display text-[2.2rem] font-medium text-[#1D1829]">
                  Reach us
                </h2>
                <p className="text-[0.95rem] leading-relaxed text-[#514A63]">
                  Conveniently situated in Anthivadi, Hosur with hassle-free parking, wheelchair access, and pickup &amp; drop-off support.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={CLINIC_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-[1.5rem] border border-[#E2DAEE] bg-white p-5 hover:border-[#4F3D85]/35 transition-colors"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F1ECF8] text-[#4F3D85]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#6E6682]">
                      Address
                    </p>
                    <p className="mt-1 text-[0.94rem] leading-relaxed text-[#1D1829]">
                      {CLINIC_INFO.address}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="flex items-start gap-4 rounded-[1.5rem] border border-[#E2DAEE] bg-white p-5 hover:border-[#4F3D85]/35 transition-colors"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FAF0F3] text-[#C45B7A]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#6E6682]">
                      Email
                    </p>
                    <p className="mt-1 text-[0.95rem] font-medium text-[#1D1829] break-all">
                      {CLINIC_INFO.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 rounded-[1.5rem] border border-[#E2DAEE] bg-white p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EDF3FA] text-[#2D66A3]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#6E6682]">
                      Phone
                    </p>
                    <div className="mt-1 flex flex-col gap-0.5 font-mono text-[0.95rem] font-medium text-[#1D1829]">
                      <a href={CLINIC_INFO.phonesHref[0]} className="hover:text-[#4F3D85] transition-colors">
                        {CLINIC_INFO.phones[0]}
                      </a>
                      <a href={CLINIC_INFO.phonesHref[1]} className="hover:text-[#4F3D85] transition-colors">
                        {CLINIC_INFO.phones[1]}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-[1.5rem] border border-[#E2DAEE] bg-white p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E8F4F1] text-[#2B7A69]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#6E6682]">
                      Timings
                    </p>
                    <p className="mt-1 text-[0.95rem] font-bold text-[#1D1829]">
                      {CLINIC_INFO.contactTimings}
                    </p>
                    <p className="mt-1 text-[0.76rem] text-[#6E6682]">
                      Note: Clinic facilities section lists doctors available daily (9 AM – 9 PM); confirm evening slots by phone.
                    </p>
                  </div>
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
