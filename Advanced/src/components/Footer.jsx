import React from "react";
import { MapPin, Mail, Phone, Clock, ArrowUpRight, Instagram, Facebook, Youtube } from "lucide-react";
import { ClinicLogo } from "./ClinicLogo";
import { CLINIC_INFO, TREATMENTS } from "../data/clinicData";

export function Footer({ onNavigate, onSelectTreatment, onOpenAppointment }) {
  const keyTreatments = TREATMENTS.slice(0, 6);

  return (
    <footer className="relative bg-[#191326] text-[#F7F5FB] overflow-hidden">
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-[#4F3D85]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-0 h-72 w-72 rounded-full bg-[#C45B7A]/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 xl:px-12 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 pb-14 border-b border-white/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="text-left cursor-pointer"
              aria-label="Return to Home"
            >
              <ClinicLogo light />
            </button>
            <p className="max-w-sm text-[0.94rem] leading-relaxed text-[#CBC3DC]">
              Trusted dental care in Hosur since 2004, led by Dr. Anupriya. Thoughtful, modern dentistry tailored especially for women, children, and families.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onOpenAppointment()}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-white px-5 text-[0.86rem] font-medium text-[#1D1829] hover:bg-[#F1ECF8] transition-colors cursor-pointer"
                data-cursor="Book"
              >
                <span>Fix an Appointment</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
            {/* Social Media Icons */}
            <div className="pt-2">
              <p className="mb-2.5 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-[#9E94B8]">
                Connect (official links pending)
              </p>
              <div className="flex items-center gap-2.5">
                {[
                  { name: "Instagram", icon: Instagram },
                  { name: "Facebook", icon: Facebook },
                  { name: "YouTube", icon: Youtube },
                ].map(({ name, icon: Icon }) => (
                  <a
                    key={name}
                    href={`#${name.toLowerCase()}-pending`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("contact");
                    }}
                    title={`${name} — official clinic handle to be added by Sakthi Dental Clinic`}
                    aria-label={`${name} (official handle pending — opens Contact page)`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#E5DDF2] hover:bg-white/14 hover:border-white/30 transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em] text-[#CBC3DC]">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[0.93rem]">
              {[
                { id: "home", label: "Home" },
                { id: "about", label: "About Us" },
                { id: "treatments", label: "Treatments" },
                { id: "faqs", label: "FAQs" },
                { id: "contact", label: "Contact" },
                { id: "privacy", label: "Privacy Policy" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-[#E5DDF2] hover:text-white transition-colors cursor-pointer nav-link-underline"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Treatments */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em] text-[#CBC3DC]">
              Key Treatments
            </h3>
            <ul className="space-y-2.5 text-[0.93rem]">
              {keyTreatments.map((t) => (
                <li key={t.id}>
                  <button
                    type="button"
                    onClick={() => onSelectTreatment(t)}
                    className="text-left text-[#E5DDF2] hover:text-white transition-colors cursor-pointer nav-link-underline"
                  >
                    {t.title}
                  </button>
                </li>
              ))}
              <li className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate("treatments")}
                  className="inline-flex items-center gap-1.5 text-[0.87rem] font-medium text-[#E9A6BA] hover:text-white transition-colors cursor-pointer"
                >
                  <span>View all 15 treatments</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </li>
            </ul>
          </div>

          {/* Address & Contact Info */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em] text-[#CBC3DC]">
              Reach Us
            </h3>
            <ul className="space-y-3.5 text-[0.9rem] text-[#E5DDF2]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9EC6F2]" aria-hidden="true" />
                <a
                  href={CLINIC_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed hover:text-white transition-colors"
                >
                  {CLINIC_INFO.address}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#E9A6BA]" aria-hidden="true" />
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {CLINIC_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#9EC6F2]" aria-hidden="true" />
                <div className="flex flex-col gap-0.5 font-mono text-[0.84rem]">
                  <a href={CLINIC_INFO.phonesHref[0]} className="hover:text-white transition-colors">
                    {CLINIC_INFO.phones[0]}
                  </a>
                  <a href={CLINIC_INFO.phonesHref[1]} className="hover:text-white transition-colors">
                    {CLINIC_INFO.phones[1]}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E9A6BA]" aria-hidden="true" />
                <div>
                  <span className="font-semibold text-white">{CLINIC_INFO.contactTimings}</span>
                  <p className="text-[0.76rem] text-[#AFA5C8] mt-0.5">
                    Amenities note: 9 AM – 9 PM (confirm at booking)
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom legal & project credit */}
        <div className="flex flex-col gap-3 pt-7 text-[0.82rem] text-[#ABA0C6] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Sakthi Dental Clinic, Hosur. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => onNavigate("privacy")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span className="hidden sm:inline opacity-40">·</span>
            <span>ShadowFox Advanced UI/UX Design Challenge</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
