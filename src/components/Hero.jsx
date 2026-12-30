import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Compass } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

export default function Hero() {
  const containerRef = useRef(null);
  const [coords, setCoords] = useState({ x: '000', y: '000' });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.6 });

  const artX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const artY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);
  const tagX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const tagY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(nx);
      mouseY.set(ny);

      const px = String(Math.max(0, Math.round(e.clientX - rect.left))).padStart(3, '0');
      const py = String(Math.max(0, Math.round(e.clientY - rect.top))).padStart(3, '0');
      setCoords({ x: px, y: py });
    };

    const handleLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    el.addEventListener('pointermove', handleMove, { passive: true });
    el.addEventListener('pointerleave', handleLeave);
    return () => {
      el.removeEventListener('pointermove', handleMove);
      el.removeEventListener('pointerleave', handleLeave);
    };
  }, [mouseX, mouseY]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="editorial-grid-bg relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-20 md:pt-24"
    >
      {/* Subtle architectural vertical center hairline on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 left-[58%] hidden w-px bg-[#D4D0C5]/60 lg:block"
      />

      {/* Top editorial index strip */}
      <div className="mx-auto w-full max-w-[1440px] px-5 pt-2 md:px-10 lg:px-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D4D0C5] pb-3.5">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF4D00] opacity-65" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF4D00]" />
            </span>
            <span className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#161614] uppercase sm:text-[11px]">
              {PROFILE.statusLabel}
            </span>
            <span className="hidden text-[#9A9890] sm:inline">/</span>
            <span className="hidden font-mono text-[10px] tracking-[0.1em] text-[#7E7C74] sm:inline">
              {PROFILE.statusDetail}
            </span>
          </div>

          <div className="flex items-center gap-5 font-mono text-[10px] tracking-[0.14em] text-[#7E7C74] uppercase">
            <span className="hidden md:inline">VOL. 01 — {PROFILE.concept}</span>
            <span className="tabular-nums text-[#161614]">
              PTR [{coords.x}, {coords.y}]
            </span>
          </div>
        </div>
      </div>

      {/* Main asymmetric hero stage */}
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 px-5 py-10 md:px-10 md:py-14 lg:grid-cols-12 lg:gap-8 lg:px-14 lg:py-10">
        {/* Left — Typography & Brand Statement */}
        <div className="relative z-10 flex flex-col justify-center lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 flex items-center gap-3 md:mb-6"
          >
            <span className="h-[1px] w-8 bg-[#FF4D00]" />
            <span className="font-display text-sm font-semibold tracking-[0.18em] text-[#161614] uppercase md:text-base">
              {PROFILE.name}
            </span>
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#7E7C74] uppercase">
              / CSE
            </span>
          </motion.div>

          <h1 className="font-display text-[clamp(2.2rem,7.2vw,6.6rem)] font-bold leading-[0.92] tracking-[-0.045em] text-[#161614]">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              BUILDING
            </motion.span>
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="font-serif font-normal italic tracking-[-0.015em] text-[#FF4D00]">
                IDEAS
              </span>
              <span>.</span>
            </motion.span>
            <motion.span
              className="mt-1 block"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              ENGINEERING
            </motion.span>
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              POSSIBILITIES.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#4A4944] md:mt-8 md:text-lg"
          >
            {PROFILE.heroIntro}
          </motion.p>

          {/* Magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center md:mt-10"
          >
            <MagneticButton
              as="a"
              href="#projects"
              data-cursor="GO"
              className="group inline-flex items-center justify-center gap-2.5 bg-[#161614] px-6 py-4 text-xs font-semibold tracking-[0.14em] text-[#FAF8F4] uppercase transition-colors duration-250 hover:bg-[#FF4D00] sm:px-7"
            >
              <Compass className="h-4 w-4 text-[#FF4D00] transition-colors group-hover:text-[#FAF8F4]" />
              <span>Explore My Universe</span>
            </MagneticButton>

            <MagneticButton
              as="a"
              href="#contact"
              data-cursor="CHAT"
              className="group inline-flex items-center justify-center gap-2 border border-[#161614] bg-transparent px-6 py-4 text-xs font-semibold tracking-[0.14em] text-[#161614] uppercase transition-colors duration-250 hover:bg-[#161614] hover:text-[#FAF8F4] sm:px-7"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right — 3D Orbital Astrolabe Sculpture + Floating Technical Annotations */}
        <div
          className="relative flex items-center justify-center lg:col-span-5"
          style={{ perspective: '1000px' }}
        >
          {/* Decorative rotating precision SVG orbital guides */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 500 500"
            className="pointer-events-none absolute h-[112%] w-[112%] max-w-[580px] opacity-40"
            animate={{ rotate: 360 }}
            transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
          >
            <circle
              cx="250"
              cy="250"
              r="224"
              fill="none"
              stroke="#161614"
              strokeWidth="0.6"
              strokeDasharray="3 9"
            />
            <circle cx="250" cy="26" r="3" fill="#FF4D00" />
            <circle cx="474" cy="250" r="2.2" fill="#161614" />
          </motion.svg>

          {/* Subtle crosshair ticks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 font-mono text-[11px] text-[#7E7C74]"
          >
            +
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-4 bottom-4 font-mono text-[11px] text-[#7E7C74]"
          >
            +
          </div>

          {/* Interactive sculptural frame */}
          <motion.div
            style={{ x: artX, y: artY, rotateX, rotateY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-square w-full max-w-[440px] lg:max-w-[500px]"
          >
            {/* Soft radial warm glow to anchor depth */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-10 rounded-full bg-[#FF4D00]/[0.04] blur-3xl"
            />

            <img
              src={`${import.meta.env.BASE_URL}images/hero-artifact.jpg`}
              alt="Minimalist matte graphite orbital astrolabe sculpture with a frosted glass cube core and thin electric orange inner ring"
              className="h-full w-full rounded-none object-cover mix-blend-multiply"
              style={{
                maskImage: 'radial-gradient(circle at center, black 62%, transparent 98%)',
                WebkitMaskImage: 'radial-gradient(circle at center, black 62%, transparent 98%)',
              }}
            />
          </motion.div>

          {/* Floating Annotation 01 */}
          <motion.div
            style={{ x: tagX, y: tagY }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.58 }}
            className="absolute top-3 left-0 hidden border border-[#D4D0C5] bg-[#FAF8F4]/90 px-3 py-2 backdrop-blur-sm sm:block lg:-left-6"
          >
            <p className="font-mono text-[9px] tracking-[0.14em] text-[#FF4D00] uppercase">
              FIG. 01 — ORBITAL
            </p>
            <p className="mt-0.5 font-mono text-[10px] text-[#161614]">AI × SYSTEMS × WEB</p>
          </motion.div>

          {/* Floating Annotation 02 */}
          <motion.div
            style={{ x: tagX, y: tagY }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.68 }}
            className="absolute right-0 bottom-5 hidden border border-[#D4D0C5] bg-[#161614] px-3 py-2 text-[#FAF8F4] sm:block lg:-right-2"
          >
            <p className="font-mono text-[9px] tracking-[0.14em] text-[#FF4D00] uppercase">
              NODE // CAMPUS
            </p>
            <p className="mt-0.5 font-mono text-[10px]">AMRITA, CHENNAI</p>
          </motion.div>
        </div>
      </div>

      {/* Bottom meta & scroll anchor */}
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-6 md:px-10 lg:px-14">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#D4D0C5] pt-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 font-mono text-[10px] tracking-[0.13em] text-[#4A4944] uppercase">
            <span>{PROFILE.degree}</span>
            <span className="hidden text-[#9A9890] sm:inline">•</span>
            <span>{PROFILE.university}</span>
          </div>

          <a
            href="#about"
            className="group inline-flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.16em] text-[#161614] uppercase transition-colors hover:text-[#FF4D00]"
          >
            <span>Scroll to decode</span>
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
