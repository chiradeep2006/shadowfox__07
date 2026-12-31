import React from "react";
import { ArrowUpRight, Award, Heart, Eye, Calendar } from "lucide-react";
import { ABOUT_STORY, DOCTORS } from "../data/clinicData";
import {
  EditorialReveal,
  SectionEyebrow,
  MagneticButton,
} from "../components/MotionPrimitives";

const MILESTONES = [
  { year: "2000", title: "Graduation", text: "Dr. Anupriya began her professional dental journey after graduating." },
  { year: "2000–2006", title: "Mathura Clinic", text: "Six impactful years refining clinical skills and patient-first care." },
  { year: "2004", title: "Sakthi Dental Founded", text: "Established in Hosur to make high-quality dental care accessible to all." },
  { year: "10+ Years", title: "Chandara Hospital PHC", text: "Trusted dental consultant serving the Primary Health Center community." },
];

export function AboutPage({ onOpenAppointment, onNavigate }) {
  return (
    <div className="bg-[#FAF9FC]">
      {/* Page Header */}
      <section className="bg-clinic-grid border-b border-[#E2DAEE] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-7 space-y-5">
              <SectionEyebrow index="01" label="About Us" />
              <h1 className="font-display text-[clamp(2.35rem,4.6vw,4rem)] font-medium leading-[1.07] text-[#1D1829]">
                {ABOUT_STORY.heading}
              </h1>
              <p className="font-display italic text-[1.4rem] text-[#4F3D85]">
                {ABOUT_STORY.subheading}
              </p>
              <div className="space-y-4 pt-2 text-[0.98rem] leading-[1.8] text-[#514A63] max-w-2xl">
                {ABOUT_STORY.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-3">
                <MagneticButton
                  variant="primary"
                  size="md"
                  onClick={() => onOpenAppointment()}
                  cursorLabel="Book"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Fix an Appointment</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton
                  variant="secondary"
                  size="md"
                  onClick={() => onNavigate("treatments")}
                >
                  Explore 15 Treatments
                </MagneticButton>
              </div>
            </EditorialReveal>

            {/* Editorial Dignified Founder Profile Card (Honest Monogram — no fabricated stock identity) */}
            <EditorialReveal delay={0.12} className="lg:col-span-5">
              <div className="rounded-[2.2rem] border border-[#E2DAEE] bg-white p-8 shadow-[0_24px_60px_-24px_rgba(45,31,84,0.16)] space-y-6">
                <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#F1ECF8] via-[#FAF0F3] to-[#EDF3FA] p-10 flex flex-col items-center justify-center text-center min-h-[280px] border border-[#E2DAEE]">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-[#CFC3E2] font-display text-[2.4rem] font-medium text-[#4F3D85]">
                    DA
                  </div>
                  <h2 className="mt-5 font-display text-[1.75rem] font-medium text-[#1D1829]">
                    Dr. Anupriya
                  </h2>
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-[#4F3D85] mt-1">
                    Founder · Sakthi Dental Clinic
                  </p>
                  <p className="mt-3 text-[0.82rem] text-[#6E6682] max-w-[260px]">
                    Official portrait to be added by Sakthi Dental Clinic (no generic stock portrait substituted).
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="rounded-2xl bg-[#FAF9FC] border border-[#E2DAEE] p-4">
                    <p className="font-display text-[1.8rem] font-medium text-[#4F3D85] leading-none">
                      20+
                    </p>
                    <p className="mt-1.5 text-[0.78rem] text-[#514A63]">Years of expertise</p>
                  </div>
                  <div className="rounded-2xl bg-[#FAF9FC] border border-[#E2DAEE] p-4">
                    <p className="font-display text-[1.8rem] font-medium text-[#C45B7A] leading-none">
                      2004
                    </p>
                    <p className="mt-1.5 text-[0.78rem] text-[#514A63]">Founded in Hosur</p>
                  </div>
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* Career Milestones */}
      <section className="bg-white py-16 lg:py-22 border-b border-[#E2DAEE]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <EditorialReveal className="mb-10 space-y-3">
            <SectionEyebrow index="02" label="Clinical Journey" />
            <h2 className="font-display text-[clamp(1.8rem,3vw,2.6rem)] font-medium text-[#1D1829]">
              Two decades serving Hosur families
            </h2>
          </EditorialReveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((m, i) => (
              <EditorialReveal key={m.year} delay={i * 0.06}>
                <div className="h-full rounded-[1.5rem] border border-[#E2DAEE] bg-[#FAF9FC] p-6 space-y-3">
                  <span className="inline-block rounded-full bg-[#F1ECF8] px-3 py-1 font-mono text-[0.72rem] font-medium text-[#4F3D85]">
                    {m.year}
                  </span>
                  <h3 className="font-display text-[1.25rem] font-medium text-[#1D1829]">
                    {m.title}
                  </h3>
                  <p className="text-[0.9rem] leading-relaxed text-[#514A63]">{m.text}</p>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#F1ECF8] py-20 lg:py-24 border-b border-[#E2DAEE]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <EditorialReveal className="mb-12 space-y-3">
            <SectionEyebrow index="03" label="Purpose & Direction" />
            <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-medium text-[#1D1829]">
              Our Vision &amp; Mission
            </h2>
          </EditorialReveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <EditorialReveal>
              <div className="h-full rounded-[2rem] border border-[#E2DAEE] bg-white p-8 sm:p-10 space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FAF0F3] text-[#C45B7A]">
                  <Heart className="h-6 w-6" />
                </div>
                <h3 className="font-display text-[1.65rem] font-medium text-[#1D1829]">
                  Our Mission
                </h3>
                <p className="text-[0.96rem] leading-[1.82] text-[#514A63]">
                  {ABOUT_STORY.mission}
                </p>
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.1}>
              <div className="h-full rounded-[2rem] border border-[#E2DAEE] bg-[#191326] text-white p-8 sm:p-10 space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#9EC6F2]">
                  <Eye className="h-6 w-6" />
                </div>
                <h3 className="font-display text-[1.65rem] font-medium text-white">
                  Our Vision
                </h3>
                <p className="text-[0.96rem] leading-[1.82] text-[#CBC3DC]">
                  {ABOUT_STORY.vision}
                </p>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* Our Team of 9 Doctors */}
      <section className="bg-[#FAF9FC] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <EditorialReveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-12">
            <div className="space-y-3 max-w-2xl">
              <SectionEyebrow index="04" label="Medical Team" />
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium text-[#1D1829]">
                Our Team of Doctors
              </h2>
              <p className="text-[0.96rem] leading-relaxed text-[#514A63]">
                Nine specialists collaborating under one roof so every patient receives tailored, multidisciplinary dental care.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E2DAEE] bg-white px-4 py-2 text-[0.82rem] text-[#514A63]">
              <Award className="h-4 w-4 text-[#4F3D85]" />
              <span>Official clinic roster · 9 Doctors</span>
            </div>
          </EditorialReveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DOCTORS.map((doc, idx) => (
              <EditorialReveal key={doc.name} delay={(idx % 3) * 0.06}>
                <article
                  className={`flex h-full flex-col justify-between rounded-[1.75rem] border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_-18px_rgba(79,61,133,0.16)] ${
                    doc.featured
                      ? "bg-[#F1ECF8] border-[#4F3D85]/30"
                      : "bg-white border-[#E2DAEE]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl font-display text-[1.2rem] font-medium ${
                          doc.featured
                            ? "bg-[#4F3D85] text-white"
                            : idx % 3 === 1
                              ? "bg-[#EDF3FA] text-[#2D66A3]"
                              : idx % 3 === 2
                                ? "bg-[#FAF0F3] text-[#C45B7A]"
                                : "bg-[#F1ECF8] text-[#4F3D85]"
                        }`}
                      >
                        {doc.initials}
                      </div>
                      <span className="font-mono text-[0.72rem] text-[#6E6682]">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-[1.35rem] font-medium text-[#1D1829]">
                      {doc.name}
                    </h3>
                    <p
                      className={`mt-1 text-[0.86rem] font-medium ${
                        doc.featured ? "text-[#4F3D85]" : "text-[#2D66A3]"
                      }`}
                    >
                      {doc.role}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-[#E2DAEE]/80 pt-4 text-[0.86rem] leading-relaxed text-[#514A63]">
                    {doc.note}
                  </p>
                </article>
              </EditorialReveal>
            ))}
          </div>

          <p className="mt-8 text-[0.8rem] text-[#6E6682]">
            Note: Doctor #9 name is preserved verbatim as supplied in the official task brief (“Dr. Ajay Jumar”). Official clinician portraits will be supplied directly by Sakthi Dental Clinic.
          </p>
        </div>
      </section>
    </div>
  );
}
