import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { stiffness: 420, damping: 32, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const enabledRef = useRef(false);
  const visibleRef = useRef(false);

  useEffect(() => {
    const canUseCursor =
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!canUseCursor) return;

    enabledRef.current = true;
    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = e.target;
      if (!(target instanceof Element)) return;

      const labelEl = target.closest('[data-cursor]');
      const interactiveEl = target.closest('a, button, [role="button"], input, textarea');

      if (labelEl) {
        setCursorText(labelEl.getAttribute('data-cursor') || '');
        setIsHoveringInteractive(true);
      } else if (interactiveEl) {
        setCursorText('');
        setIsHoveringInteractive(true);
      } else {
        setCursorText('');
        setIsHoveringInteractive(false);
      }
    };

    const handleLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };
    const handleEnter = () => {
      visibleRef.current = true;
      setVisible(true);
    };
    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('pointerdown', handleDown);
    window.addEventListener('pointerup', handleUp);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      {/* Exact center dot */}
      <motion.div
        className="fixed top-0 left-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF4D00]"
        style={{
          x: mouseX,
          y: mouseY,
          opacity: visible ? 1 : 0,
          scale: isPressed ? 0.6 : cursorText ? 0 : 1,
        }}
      />

      {/* Spring follower ring / pill */}
      <motion.div
        className="fixed top-0 left-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-colors duration-200"
        style={{
          x: smoothX,
          y: smoothY,
          opacity: visible ? 1 : 0,
        }}
        animate={{
          width: cursorText ? 76 : isHoveringInteractive ? 42 : 24,
          height: cursorText ? 76 : isHoveringInteractive ? 42 : 24,
          backgroundColor: cursorText
            ? '#FF4D00'
            : isHoveringInteractive
              ? 'rgba(255, 77, 0, 0.08)'
              : 'rgba(22, 22, 20, 0)',
          borderColor: cursorText
            ? '#FF4D00'
            : isHoveringInteractive
              ? '#FF4D00'
              : 'rgba(22, 22, 20, 0.35)',
          scale: isPressed ? 0.88 : 1,
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        {cursorText && (
          <span className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#FAF8F4]">
            {cursorText}
          </span>
        )}
      </motion.div>
    </div>
  );
}
