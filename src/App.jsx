import { useState } from 'react';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EditorialMarquee from './components/EditorialMarquee';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import BeyondScreen from './components/BeyondScreen';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import DesignSystemDrawer from './components/DesignSystemDrawer';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [specOpen, setSpecOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#F4F1EA] text-[#161614]">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-[#FF4D00] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#FAF8F4]"
      >
        Skip to main content
      </a>

      {/* Subtle architectural film grain */}
      <div aria-hidden="true" className="grain-overlay" />

      {/* Top scroll progress indicator */}
      <ScrollProgress />

      {/* Desktop interactive custom cursor */}
      <CustomCursor />

      {/* Navigation */}
      <Navbar onOpenDesignSystem={() => setSpecOpen(true)} />

      {/* Primary Page Experience */}
      <main>
        <Hero />
        <EditorialMarquee />
        <About />
        <Skills />
        <Projects onSelectProject={setSelectedProject} />
        <BeyondScreen />
        <Contact />
      </main>

      <Footer onOpenDesignSystem={() => setSpecOpen(true)} />

      {/* Project Detail Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Interactive Design System Spec Drawer */}
      <DesignSystemDrawer
        open={specOpen}
        onClose={() => setSpecOpen(false)}
      />
    </div>
  );
}
