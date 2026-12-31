import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Plus, Minus, Phone, ArrowUpRight } from "lucide-react";
import { FAQS, FAQ_CATEGORIES, CLINIC_INFO } from "../data/clinicData";
import {
  EditorialReveal,
  SectionEyebrow,
  MagneticButton,
  SANCTUARY_EASE,
} from "../components/MotionPrimitives";

export function FaqsPage({ onOpenAppointment, onNavigate }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((f) => {
      const catMatch = category === "All" || f.category === category;
      const textMatch =
        !q ||
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [category, query]);

  return (
    <div className="bg-[#FAF9FC] min-h-screen">
      <section className="bg-clinic-grid border-b border-[#E2DAEE] py-16 lg:py-22">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <EditorialReveal className="max-w-2xl space-y-4">
            <SectionEyebrow index="01" label="14 Patient Questions" />
            <h1 className="font-display text-[clamp(2.35rem,4.6vw,4rem)] font-medium leading-[1.06] text-[#1D1829]">
              Frequently Asked Questions
            </h1>
            <p className="text-[1.02rem] leading-[1.7] text-[#514A63]">
              Clear, reassuring answers prepared from Sakthi Dental Clinic’s patient guidance covering tooth pain, scaling, root canals, milk teeth, braces, implants, and daily hygiene.
            </p>
          </EditorialReveal>

          <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="FAQ categories">
              {FAQ_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`rounded-full px-4 py-2 text-[0.84rem] font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[#4F3D85] text-white"
                        : "bg-white text-[#514A63] border border-[#E2DAEE] hover:border-[#4F3D85]/40"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-[290px]">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6682]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions..."
                aria-label="Search frequently asked questions"
                className="w-full rounded-full border border-[#E2DAEE] bg-white py-2.5 pl-11 pr-4 text-[0.9rem] focus:border-[#4F3D85] focus:outline-none focus:ring-3 focus:ring-[#4F3D85]/15"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-22">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
          {filtered.length === 0 ? (
            <div className="rounded-[2rem] border border-[#E2DAEE] bg-white p-12 text-center">
              <p className="font-display text-[1.4rem] text-[#1D1829]">
                No questions matched “{query}”
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {filtered.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`rounded-[1.6rem] border bg-white transition-all duration-250 ${
                      isOpen ? "border-[#4F3D85]/40 shadow-sm" : "border-[#E2DAEE]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 px-6 py-5 sm:px-7 text-left cursor-pointer"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[#6E6682]">
                          <span>Q{String(faq.id).padStart(2, "0")}</span>
                          <span>·</span>
                          <span className="text-[#4F3D85]">{faq.category}</span>
                        </div>
                        <h2 className="font-display text-[1.18rem] sm:text-[1.3rem] font-medium leading-snug text-[#1D1829]">
                          {faq.question}
                        </h2>
                      </div>
                      <span className="mt-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F1ECF8] text-[#4F3D85]">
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
                          <p className="px-6 pb-6 sm:px-7 text-[0.96rem] leading-[1.76] text-[#514A63] border-t border-[#E2DAEE]/60 pt-4">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          )}

          {/* Still have a question card */}
          <EditorialReveal className="mt-12">
            <div className="rounded-[2rem] bg-[#F1ECF8] border border-[#E2DAEE] p-8 sm:p-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1.5 max-w-lg">
                <h3 className="font-display text-[1.5rem] font-medium text-[#1D1829]">
                  Have a question we didn’t cover?
                </h3>
                <p className="text-[0.93rem] text-[#514A63]">
                  Speak with our team in Hosur or send us a message directly.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <MagneticButton variant="primary" size="md" onClick={() => onOpenAppointment()}>
                  <span>Fix an Appointment</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
                <a
                  href={CLINIC_INFO.phonesHref[0]}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#CFC3E2] bg-white px-5 text-[0.9rem] font-medium text-[#1D1829] hover:bg-[#FAF9FC] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#4F3D85]" />
                  <span>Call Us</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate("contact")}
                  className="inline-flex min-h-[48px] items-center px-3 text-[0.9rem] font-medium text-[#4F3D85] hover:underline cursor-pointer"
                >
                  Contact Form →
                </button>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>
    </div>
  );
}
