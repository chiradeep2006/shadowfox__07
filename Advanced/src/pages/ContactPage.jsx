import React from "react";
import { MapPin, Mail, Phone, Clock, ExternalLink } from "lucide-react";
import { CLINIC_INFO, AMENITIES } from "../data/clinicData";
import { ContactFormCard } from "../components/ContactFormCard";
import { EditorialReveal, SectionEyebrow, SoftIcon } from "../components/MotionPrimitives";

export function ContactPage() {
  return (
    <div className="bg-[#FAF9FC] min-h-screen">
      <section className="bg-clinic-grid border-b border-[#E2DAEE] py-16 lg:py-22">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <EditorialReveal className="max-w-2xl space-y-4">
            <SectionEyebrow index="01" label="Contact Us" />
            <h1 className="font-display text-[clamp(2.35rem,4.6vw,4rem)] font-medium leading-[1.06] text-[#1D1829]">
              Let’s care for your smile together
            </h1>
            <p className="text-[1.02rem] leading-[1.7] text-[#514A63]">
              Reach out with any question, request an appointment, or find easy directions to Sakthi Dental Clinic at Anthivadi, Hosur.
            </p>
          </EditorialReveal>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 xl:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Side: Contact Form */}
            <EditorialReveal className="lg:col-span-7">
              <ContactFormCard title="We would love to hear from you" />
            </EditorialReveal>

            {/* Right Side: Reach us */}
            <EditorialReveal delay={0.1} className="lg:col-span-5 space-y-6">
              <div className="rounded-[2rem] border border-[#E2DAEE] bg-white p-7 sm:p-8 shadow-sm space-y-6">
                <div className="space-y-1.5 border-b border-[#E2DAEE] pb-4">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#4F3D85]">
                    Clinic Directory
                  </span>
                  <h2 className="font-display text-[1.9rem] font-medium text-[#1D1829]">
                    Reach us
                  </h2>
                </div>

                <ul className="space-y-5">
                  <li className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F1ECF8] text-[#4F3D85]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#6E6682]">
                        Address
                      </p>
                      <p className="mt-1 text-[0.95rem] leading-relaxed text-[#1D1829]">
                        {CLINIC_INFO.address}
                      </p>
                      <a
                        href={CLINIC_INFO.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-[0.84rem] font-medium text-[#2D66A3] hover:underline"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FAF0F3] text-[#C45B7A]">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#6E6682]">
                        Email
                      </p>
                      <a
                        href={`mailto:${CLINIC_INFO.email}`}
                        className="mt-1 block text-[0.95rem] font-medium text-[#1D1829] hover:text-[#4F3D85] break-all"
                      >
                        {CLINIC_INFO.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EDF3FA] text-[#2D66A3]">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#6E6682]">
                        Phone
                      </p>
                      <div className="mt-1 flex flex-col gap-1 font-mono text-[0.96rem] font-medium text-[#1D1829]">
                        <a href={CLINIC_INFO.phonesHref[0]} className="hover:text-[#4F3D85]">
                          {CLINIC_INFO.phones[0]}
                        </a>
                        <a href={CLINIC_INFO.phonesHref[1]} className="hover:text-[#4F3D85]">
                          {CLINIC_INFO.phones[1]}
                        </a>
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E8F4F1] text-[#2B7A69]">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#6E6682]">
                        Timings
                      </p>
                      <p className="mt-1 text-[0.95rem] font-bold text-[#1D1829]">
                        {CLINIC_INFO.contactTimings}
                      </p>
                      <p className="mt-1 text-[0.78rem] text-[#6E6682]">
                        Amenities section also mentions: {CLINIC_INFO.amenitiesHours}.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Quick facilities note */}
              <div className="rounded-[2rem] bg-[#F1ECF8] border border-[#E2DAEE] p-6 space-y-3">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#4F3D85]">
                  Visitor Comfort
                </p>
                <div className="grid grid-cols-1 gap-2.5">
                  {AMENITIES.map((a) => (
                    <div key={a.id} className="flex items-center gap-3 text-[0.88rem] text-[#1D1829]">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-[#4F3D85]">
                        <SoftIcon name={a.icon} className="h-4 w-4" />
                      </span>
                      <span>{a.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
