import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

/**
 * Refined desktop-only custom cursor tailored to Sakthi Dental Clinic's
 * Architectural Sanctuary identity. Disables itself automatically on
 * touch devices and when prefers-reduced-motion is active.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [cursorState, setCursorState] = useState({ mode: "default", label: "" });

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Inner dot follows briskly; outer ring trails with calm clinical damping
  const dotX = useSpring(rawX, { stiffness: 750, damping: 42, mass: 0.35 });
  const dotY = useSpring(rawY, { stiffness: 750, damping: 42, mass: 0.35 });
  const ringX = useSpring(rawX, { stiffness: 260, damping: 28, mass: 0.65 });
  const ringY = useSpring(rawY, { stiffness: 260, damping: 28, mass: 0.65 });

  useEffect(() => {
    const mqPointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateEnabled = () => {
      const ok = mqPointer.matches && !mqMotion.matches;
      setEnabled(ok);
      document.body.classList.toggle("custom-cursor-active", ok);
    };

    updateEnabled();
    mqPointer.addEventListener("change", updateEnabled);
    mqMotion.addEventListener("change", updateEnabled);

    return () => {
      mqPointer.removeEventListener("change", updateEnabled);
      mqMotion.removeEventListener("change", updateEnabled);
      document.body.classList.remove("custom-cursor-active");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target;
      if (!target || typeof target.closest !== "function") return;

      // Defer to native text beam inside text inputs
      if (target.closest("input, textarea, [contenteditable='true']")) {
        setCursorState({ mode: "text", label: "" });
        return;
      }

      const labeled = target.closest("[data-cursor]");
      if (labeled) {
        const label = labeled.getAttribute("data-cursor") || "";
        setCursorState({ mode: label ? "label" : "hover", label });
        return;
      }

      const interactive = target.closest("a, button, [role='button'], select, summary");
      if (interactive) {
        setCursorState({ mode: "hover", label: "" });
        return;
      }

      setCursorState({ mode: "default", label: "" });
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [enabled, rawX, rawY, visible]);

  if (!enabled) return null;

  const isLabel = cursorState.mode === "label" && cursorState.label;
  const isHover = cursorState.mode === "hover";
  const isText = cursorState.mode === "text";

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Outer trailing iris halo / contextual pill */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible && !isText ? 1 : 0,
          width: isLabel ? 78 : isHover ? 48 : 30,
          height: isLabel ? 36 : isHover ? 48 : 30,
          scale: isPressed ? 0.88 : 1,
          backgroundColor: isLabel
            ? "rgba(79, 61, 133, 0.94)"
            : isHover
              ? "rgba(79, 61, 133, 0.09)"
              : "rgba(79, 61, 133, 0)",
          borderColor: isLabel
            ? "rgba(79, 61, 133, 0.94)"
            : isHover
              ? "rgba(79, 61, 133, 0.45)"
              : "rgba(79, 61, 133, 0.35)",
        }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        <AnimatePresence mode="wait">
          {isLabel && (
            <motion.span
              key={cursorState.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.16 }}
              className="font-mono text-[0.625rem] font-medium uppercase tracking-[0.14em] text-white"
            >
              {cursorState.label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Crisp inner focal dot */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible && !isLabel && !isText ? 1 : 0,
          scale: isPressed ? 0.6 : isHover ? 1.4 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4F3D85]"
      />
    </div>
  );
}
