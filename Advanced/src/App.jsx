import React, { useCallback, useEffect, useState } from "react";
import { MotionConfig, AnimatePresence, motion } from "framer-motion";
import { Phone } from "lucide-react";
import { CustomCursor } from "./components/CustomCursor";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { AppointmentModal } from "./components/AppointmentModal";
import { EmergencyDrawer } from "./components/EmergencyDrawer";
import { TreatmentModal } from "./components/TreatmentModal";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { TreatmentsPage } from "./pages/TreatmentsPage";
import { FaqsPage } from "./pages/FaqsPage";
import { ContactPage } from "./pages/ContactPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { CLINIC_INFO } from "./data/clinicData";
import { SANCTUARY_EASE } from "./components/MotionPrimitives";

const VALID_PAGES = ["home", "about", "treatments", "faqs", "contact", "privacy"];

function getPageFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, "").toLowerCase();
  return VALID_PAGES.includes(raw) ? raw : "home";
}

export function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromHash);
  const [apptOpen, setApptOpen] = useState(false);
  const [apptTreatment, setApptTreatment] = useState("");
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState(null);

  useEffect(() => {
    const onHash = () => setCurrentPage(getPageFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigate = useCallback((page) => {
    const next = VALID_PAGES.includes(page) ? page : "home";
    window.location.hash = next === "home" ? "" : `/${next}`;
    setCurrentPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const openAppointment = useCallback((treatmentName = "") => {
    setApptTreatment(treatmentName);
    setApptOpen(true);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case "about":
        return (
          <AboutPage
            onOpenAppointment={openAppointment}
            onNavigate={navigate}
          />
        );
      case "treatments":
        return (
          <TreatmentsPage
            onSelectTreatment={setSelectedTreatment}
            onOpenAppointment={openAppointment}
          />
        );
      case "faqs":
        return (
          <FaqsPage
            onOpenAppointment={openAppointment}
            onNavigate={navigate}
          />
        );
      case "contact":
        return <ContactPage />;
      case "privacy":
        return <PrivacyPage />;
      case "home":
      default:
        return (
          <HomePage
            onNavigate={navigate}
            onOpenAppointment={openAppointment}
            onOpenEmergency={() => setEmergencyOpen(true)}
            onSelectTreatment={setSelectedTreatment}
          />
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col bg-[#FAF9FC] text-[#1D1829]">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#4F3D85] focus:px-5 focus:py-2.5 focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        {/* Desktop-only custom cursor */}
        <CustomCursor />

        <Header
          currentPage={currentPage}
          onNavigate={navigate}
          onOpenAppointment={openAppointment}
          onOpenEmergency={() => setEmergencyOpen(true)}
        />

        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: SANCTUARY_EASE }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          onNavigate={navigate}
          onSelectTreatment={setSelectedTreatment}
          onOpenAppointment={openAppointment}
        />

        {/* Subtle mobile sticky call button for senior/parent ease */}
        <a
          href={CLINIC_INFO.phonesHref[0]}
          aria-label={`Quick call Sakthi Dental Clinic at ${CLINIC_INFO.phones[0]}`}
          className="fixed bottom-5 right-5 z-30 flex h-13 w-13 items-center justify-center rounded-full bg-[#4F3D85] text-white shadow-[0_12px_28px_-6px_rgba(79,61,133,0.55)] ring-4 ring-white/85 sm:hidden"
        >
          <Phone className="h-5 w-5" />
        </a>

        {/* Modals & Drawers */}
        <AppointmentModal
          open={apptOpen}
          onClose={() => setApptOpen(false)}
          initialTreatment={apptTreatment}
        />
        <EmergencyDrawer
          open={emergencyOpen}
          onClose={() => setEmergencyOpen(false)}
        />
        <TreatmentModal
          treatment={selectedTreatment}
          onClose={() => setSelectedTreatment(null)}
          onBook={(name) => openAppointment(name)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
