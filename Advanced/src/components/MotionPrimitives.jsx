import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  Layers,
  Stethoscope,
  HeartHandshake,
  Sparkles,
  Droplets,
  ShieldCheck,
  HeartPulse,
  Smile,
  Sun,
  AlignCenter,
  Anchor,
  Zap,
  ShieldPlus,
  Scissors,
  Link2,
  Gem,
  Baby,
  Activity,
  Scan,
  MapPin,
  Car,
  Clock,
  Navigation,
  Accessibility,
} from "lucide-react";

const ICON_MAP = {
  Layers,
  Stethoscope,
  HeartHandshake,
  Sparkles,
  Droplets,
  ShieldCheck,
  HeartPulse,
  Smile,
  Sun,
  AlignCenter,
  Anchor,
  Zap,
  ShieldPlus,
  Scissors,
  Link2,
  Gem,
  Baby,
  Activity,
  Scan,
  MapPin,
  Car,
  Clock,
  Navigation,
  Accessibility,
};

export const SANCTUARY_EASE = [0.22, 1, 0.36, 1];

/**
 * Explicit Lucide icon lookup so Vite tree-shakes unused icons cleanly.
 */
export function SoftIcon({ name, className = "h-5 w-5", strokeWidth = 1.75 }) {
  const Icon = ICON_MAP[name] || Sparkles;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}

/**
 * Subtle magnetic button interaction for primary CTAs on desktop pointers.
 * Always remains crisp and stationary on touch devices.
 */
export function MagneticButton({
  children,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  className = "",
  cursorLabel = "",
  disabled = false,
  ...rest
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 22, mass: 0.4 });

  const handleMove = (e) => {
    if (disabled || !ref.current) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.14);
    y.set(dy * 0.18);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const variants = {
    primary:
      "bg-[#4F3D85] text-white hover:bg-[#3C2C6B] shadow-[0_12px_28px_-10px_rgba(79,61,133,0.48)] border border-transparent",
    secondary:
      "bg-white text-[#1D1829] hover:bg-[#F1ECF8] border border-[#CFC3E2] hover:border-[#4F3D85]/40",
    rose:
      "bg-[#C45B7A] text-white hover:bg-[#AC4A67] shadow-[0_12px_26px_-10px_rgba(196,91,122,0.45)] border border-transparent",
    light:
      "bg-white text-[#1D1829] hover:bg-[#F1ECF8] shadow-[0_14px_34px_-12px_rgba(0,0,0,0.3)] border border-transparent",
    ghost:
      "bg-transparent text-[#4F3D85] hover:bg-[#F1ECF8] border border-transparent",
  };

  const sizes = {
    sm: "min-h-[42px] px-4 py-2 text-[0.875rem] gap-2",
    md: "min-h-[48px] px-6 py-3 text-[0.9375rem] gap-2.5",
    lg: "min-h-[54px] px-7 py-3.5 text-[0.98rem] gap-3",
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.97 }}
      data-cursor={cursorLabel || undefined}
      className={`group inline-flex items-center justify-center rounded-full font-medium tracking-[-0.005em] transition-colors duration-250 cursor-pointer disabled:opacity-55 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </motion.button>
  );
}

/**
 * Editorial section reveal with gentle upward entrance.
 */
export function EditorialReveal({
  children,
  delay = 0,
  y = 22,
  className = "",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay, ease: SANCTUARY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Structured editorial eyebrow with subtle hairline rule.
 */
export function SectionEyebrow({ index, label, light = false, className = "" }) {
  return (
    <div
      className={`inline-flex items-center gap-3 font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em] ${
        light ? "text-[#CBC3DC]" : "text-[#4F3D85]"
      } ${className}`}
    >
      {index && <span className="opacity-70">{index}</span>}
      <span
        className={`h-px w-8 ${light ? "bg-white/30" : "bg-[#4F3D85]/35"}`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  );
}
