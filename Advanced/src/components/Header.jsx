import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, Phone, ArrowUpRight, MapPin, Clock } from "lucide-react";
import { ClinicLogo } from "./ClinicLogo";
import { MagneticButton, SANCTUARY_EASE } from "./MotionPrimitives";
import { CLINIC_INFO } from "../data/clinicData";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "treatments", label: "Treatments" },
  { id: "faqs", label: "FAQs" },
  { id: "contact", label: "Contact" },
];

export function Header({ currentPage, onNavigate, onOpenAppointment, onOpenEmergency }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const handleNav = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#FAF9FC]/92 backdrop-blur-md border-b border-[#E2DAEE] shadow-[0_6px_24px_-16px_rgba(45,31,84,0.18)]"
            : "bg-[#FAF9FC]/80 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        {/* Subtle top local trust strip (desktop only) */}
        <div className="hidden lg:block border-b border-[#E2DAEE]/70 bg-[#F1ECF8]/60">
          <div className="mx-auto flex max-w-[1320px] items-center justify-between px-8 xl:px-12 py-1.5 text-[0.75rem] text-[#514A63]">
            <div className="flex items-center gap-6">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#4F3D85]" aria-hidden="true" />
                Anthivadi, Hosur, Tamil Nadu
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#4F3D85]" aria-hidden="true" />
                Open Daily · {CLINIC_INFO.contactTimings}
              </span>
            </div>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={onOpenEmergency}
                className="font-medium text-[#C45B7A] hover:text-[#9E3E5C] transition-colors cursor-pointer"
              >
                Emergency Dental Support
              </button>
              <a
                href={CLINIC_INFO.phonesHref[0]}
                className="inline-flex items-center gap-1.5 font-mono text-[0.72rem] font-medium text-[#1D1829] hover:text-[#4F3D85] transition-colors"
                data-cursor="Call"
              >
                <Phone className="h-3 w-3 text-[#2D66A3]" aria-hidden="true" />
                {CLINIC_INFO.phones[0]}
              </a>
            </div>
          </div>
        </div>

        {/* Main navigation bar */}
        <div className="mx-auto flex h-[74px] max-w-[1320px] items-center justify-between px-5 sm:px-8 xl:px-12">
          <button
            type="button"
            onClick={() => handleNav("home")}
            className="text-left focus-visible:outline-offset-4 cursor-pointer"
            aria-label="Go to Sakthi Dental Clinic Home"
          >
            <ClinicLogo />
          </button>

          {/* Desktop nav links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  data-active={active ? "true" : "false"}
                  className={`nav-link-underline relative py-1 text-[0.92rem] font-medium transition-colors cursor-pointer ${
                    active ? "text-[#4F3D85]" : "text-[#514A63] hover:text-[#1D1829]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={CLINIC_INFO.phonesHref[0]}
              aria-label={`Call Sakthi Dental Clinic at ${CLINIC_INFO.phones[0]}`}
              data-cursor="Call"
              className="hidden md:inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full border border-[#CFC3E2] bg-white text-[#4F3D85] hover:bg-[#F1ECF8] transition-colors"
            >
              <Phone className="h-4.5 w-4.5" />
            </a>
            <MagneticButton
              variant="primary"
              size="sm"
              onClick={() => onOpenAppointment()}
              cursorLabel="Book"
              className="px-5 min-h-[44px]"
            >
              <span>Fix an Appointment</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex items-center gap-2 sm:hidden">
            <a
              href={CLINIC_INFO.phonesHref[0]}
              aria-label={`Call ${CLINIC_INFO.phones[0]}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E2DAEE] bg-white text-[#4F3D85]"
            >
              <Phone className="h-4.5 w-4.5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E2DAEE] bg-white text-[#1D1829]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Tablet menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="hidden sm:inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full border border-[#E2DAEE] bg-white text-[#1D1829] ml-2"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Subtle editorial scroll reading indicator */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
          className="h-[2px] w-full bg-gradient-to-r from-[#4F3D85] via-[#2D66A3] to-[#C45B7A] opacity-80"
        />
      </header>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#191326]/45 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: SANCTUARY_EASE }}
              onClick={(e) => e.stopPropagation()}
              aria-label="Mobile navigation drawer"
              className="ml-auto flex h-full w-full max-w-[360px] flex-col bg-[#FAF9FC] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#E2DAEE] px-6 py-4">
                <ClinicLogo />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E2DAEE] bg-white text-[#1D1829]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex flex-1 flex-col gap-1.5 overflow-y-auto px-5 py-6">
                {NAV_ITEMS.map((item, idx) => {
                  const active = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNav(item.id)}
                      className={`flex min-h-[52px] items-center justify-between rounded-2xl px-4 text-left transition-colors ${
                        active
                          ? "bg-[#F1ECF8] text-[#4F3D85]"
                          : "text-[#1D1829] hover:bg-[#F1ECF8]/60"
                      }`}
                    >
                      <span className="font-display text-[1.2rem] font-medium">{item.label}</span>
                      <span className="font-mono text-[0.7rem] text-[#6E6682]">
                        0{idx + 1}
                      </span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => handleNav("privacy")}
                  className={`mt-2 flex min-h-[44px] items-center justify-between rounded-2xl px-4 text-left text-[0.9rem] transition-colors ${
                    currentPage === "privacy"
                      ? "bg-[#F1ECF8] text-[#4F3D85] font-medium"
                      : "text-[#514A63] hover:bg-[#F1ECF8]/50"
                  }`}
                >
                  <span>Privacy Policy</span>
                  <ArrowUpRight className="h-4 w-4 opacity-60" />
                </button>

                <div className="mt-auto space-y-3 border-t border-[#E2DAEE] pt-6">
                  <MagneticButton
                    variant="primary"
                    size="md"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAppointment();
                    }}
                    className="w-full"
                  >
                    <span>Fix an Appointment</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenEmergency();
                    }}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#E7C2CE] bg-[#FAF0F3] px-5 text-[0.9rem] font-medium text-[#A43E5C]"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Emergency Dental Support</span>
                  </button>

                  <div className="rounded-2xl bg-[#F1ECF8]/70 p-4 text-[0.8rem] text-[#514A63] space-y-1">
                    <p className="font-medium text-[#1D1829]">Reach Sakthi Dental Clinic</p>
                    <p>{CLINIC_INFO.address}</p>
                    <p className="font-mono text-[#4F3D85] pt-1">
                      {CLINIC_INFO.phones[0]} / {CLINIC_INFO.phones[1]}
                    </p>
                  </div>
                </div>
              </nav>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
