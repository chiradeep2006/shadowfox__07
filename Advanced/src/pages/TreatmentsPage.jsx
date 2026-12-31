import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, ArrowUpRight, Calendar } from "lucide-react";
import { TREATMENTS, TREATMENT_CATEGORIES } from "../data/clinicData";
import {
  EditorialReveal,
  SectionEyebrow,
  SoftIcon,
  MagneticButton,
} from "../components/MotionPrimitives";

export function TreatmentsPage({ onSelectTreatment, onOpenAppointment }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TREATMENTS.filter((t) => {
      const catMatch = category === "All" || t.category === category;
      const textMatch =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.shortDesc.toLowerCase().includes(q) ||
        t.fullDesc.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [category, query]);

  const toneMap = {
    lavender: "bg-[#F1ECF8] text-[#4F3D85]",
    ice: "bg-[#EDF3FA] text-[#2D66A3]",
    blush: "bg-[#FAF0F3] text-[#C45B7A]",
  };

  return (
    <div className="bg-[#FAF9FC] min-h-screen">
      {/* Header */}
      <section className="bg-clinic-grid border-b border-[#E2DAEE] py-16 lg:py-22">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <EditorialReveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <SectionEyebrow index="01" label="All 15 Services" />
              <h1 className="font-display text-[clamp(2.35rem,4.6vw,4rem)] font-medium leading-[1.06] text-[#1D1829]">
                Complete Dental Treatments
              </h1>
              <p className="text-[1.02rem] leading-[1.7] text-[#514A63]">
                From preventive scaling and gentle pediatric dentistry to LASER gum care, clear aligners, dentures, and titanium implants — every treatment at Sakthi Dental Clinic explained clearly.
              </p>
            </div>
            <MagneticButton
              variant="primary"
              size="md"
              onClick={() => onOpenAppointment()}
              cursorLabel="Book"
              className="self-start lg:self-auto"
            >
              <Calendar className="h-4 w-4" />
              <span>Fix an Appointment</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </EditorialReveal>

          {/* Search & Category Filter Bar */}
          <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter treatments by category"
            >
              {TREATMENT_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`relative rounded-full px-4 py-2 text-[0.84rem] font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[#4F3D85] text-white"
                        : "bg-white text-[#514A63] border border-[#E2DAEE] hover:border-[#4F3D85]/40 hover:text-[#1D1829]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-[300px]">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6682]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search treatments..."
                aria-label="Search treatments"
                className="w-full rounded-full border border-[#E2DAEE] bg-white py-2.5 pl-11 pr-4 text-[0.9rem] text-[#1D1829] placeholder:text-[#867E99] focus:border-[#4F3D85] focus:outline-none focus:ring-3 focus:ring-[#4F3D85]/15"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Treatments Grid */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <div className="mb-6 flex items-center justify-between text-[0.85rem] text-[#6E6682]">
            <span>
              Showing <strong className="text-[#1D1829]">{filtered.length}</strong> of{" "}
              {TREATMENTS.length} treatments
            </span>
            {(category !== "All" || query.trim()) && (
              <button
                type="button"
                onClick={() => {
                  setCategory("All");
                  setQuery("");
                }}
                className="font-medium text-[#4F3D85] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-[2rem] border border-[#E2DAEE] bg-white p-12 text-center space-y-3">
              <p className="font-display text-[1.45rem] font-medium text-[#1D1829]">
                No treatments matched “{query}”
              </p>
              <p className="text-[0.94rem] text-[#514A63]">
                Try a different keyword or select “All” to browse all 15 clinic treatments.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((t, idx) => (
                <motion.article
                  layout
                  key={t.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25) }}
                  className="group flex flex-col justify-between rounded-[1.85rem] border border-[#E2DAEE] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#CFC3E2] hover:shadow-[0_22px_48px_-20px_rgba(79,61,133,0.16)]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl ${toneMap[t.accent]}`}
                      >
                        <SoftIcon name={t.icon} className="h-5.5 w-5.5" />
                      </div>
                      <span className="rounded-full bg-[#FAF9FC] border border-[#E2DAEE] px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[#6E6682]">
                        {t.category}
                      </span>
                    </div>
                    <h2 className="font-display text-[1.42rem] font-medium leading-snug text-[#1D1829] group-hover:text-[#4F3D85] transition-colors">
                      {t.title}
                    </h2>
                    <p className="text-[0.92rem] leading-relaxed text-[#514A63]">
                      {t.fullDesc}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E2DAEE]/80 pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectTreatment(t)}
                      data-cursor="Read"
                      className="text-[0.86rem] font-medium text-[#4F3D85] hover:underline cursor-pointer"
                    >
                      Open detail view
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenAppointment(t.title)}
                      data-cursor="Book"
                      className="inline-flex items-center gap-1 text-[0.86rem] font-medium text-[#C45B7A] hover:text-[#9E3E5C] cursor-pointer"
                    >
                      <span>Book</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
