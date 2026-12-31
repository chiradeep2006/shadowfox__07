import React from "react";
import { MapPin, Mail, Phone, Shield } from "lucide-react";
import { PRIVACY_SECTIONS, CLINIC_INFO } from "../data/clinicData";
import { EditorialReveal, SectionEyebrow } from "../components/MotionPrimitives";

export function PrivacyPage() {
  return (
    <div className="bg-[#FAF9FC] min-h-screen">
      <section className="bg-clinic-grid border-b border-[#E2DAEE] py-16 lg:py-20">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
          <EditorialReveal className="space-y-4">
            <SectionEyebrow index="01" label="Legal & Patient Trust" />
            <h1 className="font-display text-[clamp(2.3rem,4.5vw,3.6rem)] font-medium leading-[1.08] text-[#1D1829]">
              Privacy Policy
            </h1>
            <p className="max-w-2xl text-[1rem] leading-[1.72] text-[#514A63]">
              At Sakthi Dental Clinic, we are committed to protecting your privacy. This Privacy Policy outlines how we collect, use, store, and disclose information from visitors and users of our website.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E2DAEE] bg-white px-4 py-1.5 text-[0.78rem] text-[#514A63]">
              <Shield className="h-3.5 w-3.5 text-[#2B7A69]" />
              <span>Verbatim policy content from official Sakthi Dental Clinic brief</span>
            </div>
          </EditorialReveal>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-8 space-y-6">
          {PRIVACY_SECTIONS.map((sec) => (
            <article
              key={sec.number}
              id={`privacy-${sec.number}`}
              className="rounded-[1.75rem] border border-[#E2DAEE] bg-white p-7 sm:p-9 space-y-4"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[0.78rem] font-medium text-[#4F3D85]">
                  0{sec.number}
                </span>
                <h2 className="font-display text-[1.45rem] sm:text-[1.6rem] font-medium text-[#1D1829]">
                  {sec.title}
                </h2>
              </div>

              {sec.content?.map((para, i) => (
                <p key={i} className="text-[0.95rem] leading-[1.78] text-[#514A63]">
                  {para}
                </p>
              ))}

              {sec.bullets && (
                <ul className="list-disc pl-5 space-y-1.5 text-[0.94rem] leading-[1.7] text-[#514A63]">
                  {sec.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}

              {sec.secondaryText && (
                <p className="text-[0.95rem] leading-[1.78] text-[#514A63] pt-1">
                  {sec.secondaryText}
                </p>
              )}

              {sec.secondaryBullets && (
                <ul className="list-disc pl-5 space-y-1.5 text-[0.94rem] leading-[1.7] text-[#514A63]">
                  {sec.secondaryBullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}

              {sec.closing?.map((para, i) => (
                <p key={i} className="text-[0.95rem] leading-[1.78] text-[#514A63]">
                  {para}
                </p>
              ))}

              {sec.contactDetails && (
                <div className="rounded-2xl bg-[#F1ECF8]/65 p-5 space-y-2.5 text-[0.93rem] text-[#1D1829]">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#4F3D85]" />
                    <span>
                      <strong>Address:</strong> {CLINIC_INFO.address}
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#C45B7A]" />
                    <span>
                      <strong>Email:</strong>{" "}
                      <a href={`mailto:${CLINIC_INFO.email}`} className="text-[#4F3D85] hover:underline">
                        {CLINIC_INFO.email}
                      </a>
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#2D66A3]" />
                    <span>
                      <strong>Phone:</strong> {CLINIC_INFO.phones[0]} / {CLINIC_INFO.phones[1]}
                    </span>
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
