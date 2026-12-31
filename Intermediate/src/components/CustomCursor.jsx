import { useEffect, useRef, useState } from 'react'

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

/**
 * Subtle luxury custom cursor for precise pointing devices only.
 * - Inner dot tracks pointer instantly for exact precision.
 * - Outer champagne-gold ring smoothly trails with lerp inside rAF.
 * - Fails safely: native cursor is ONLY hidden after mount confirms fine pointer.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [mode, setMode] = useState('default') // default | pointer | product | quickview | cta | add | image | text
  const [onDark, setOnDark] = useState(false)
  const [pressed, setPressed] = useState(false)

  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const targetPos = useRef({ x: -100, y: -100 })
  const ringPos = useRef({ x: -100, y: -100 })
  const rafRef = useRef(null)
  const activatedRef = useRef(false)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return

    const pointerMq = window.matchMedia(FINE_POINTER_QUERY)
    const motionMq = window.matchMedia(REDUCED_MOTION_QUERY)

    const evaluate = () => {
      const shouldEnable = pointerMq.matches && !motionMq.matches
      setEnabled(shouldEnable)
      if (!shouldEnable) {
        document.documentElement.classList.remove('has-custom-cursor')
        activatedRef.current = false
        setVisible(false)
      }
    }

    evaluate()
    pointerMq.addEventListener?.('change', evaluate)
    motionMq.addEventListener?.('change', evaluate)

    return () => {
      pointerMq.removeEventListener?.('change', evaluate)
      motionMq.removeEventListener?.('change', evaluate)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [])

  useEffect(() => {
    if (!enabled) return

    const detectContext = (target) => {
      if (!target || !(target instanceof Element)) {
        setMode('default')
        setOnDark(false)
        return
      }

      // Contrast awareness on dark forest sections
      setOnDark(Boolean(target.closest('[data-surface="dark"]')))

      // Form text inputs keep natural caret behavior
      if (target.closest('input, textarea, select, [contenteditable="true"]')) {
        setMode('text')
        return
      }

      const explicit = target.closest('[data-cursor]')
      if (explicit) {
        const nextMode = explicit.getAttribute('data-cursor') || 'pointer'
        setMode(nextMode)
        return
      }

      if (target.closest('a, button, [role="button"], [role="tab"]')) {
        setMode('pointer')
        return
      }

      setMode('default')
    }

    const onMove = (e) => {
      // Only handle real mouse/pen fine pointers, never stray touch events
      if (e.pointerType && e.pointerType === 'touch') return

      const { clientX: x, clientY: y } = e
      targetPos.current.x = x
      targetPos.current.y = y

      // Activate hiding native cursor only after we confirm live movement
      if (!activatedRef.current) {
        activatedRef.current = true
        ringPos.current.x = x
        ringPos.current.y = y
        document.documentElement.classList.add('has-custom-cursor')
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      }

      setVisible(true)
      detectContext(e.target)
    }

    const onDown = (e) => {
      if (e.pointerType === 'touch') return
      setPressed(true)
    }

    const onUp = () => setPressed(false)

    const onLeave = () => {
      setVisible(false)
      setPressed(false)
    }

    const onEnter = () => setVisible(true)

    // Keyboard navigation accessibility: briefly reveal ringless focus state
    const onKeyDown = (e) => {
      if (e.key === 'Tab') {
        document.documentElement.classList.remove('has-custom-cursor')
        activatedRef.current = false
        setVisible(false)
      }
    }

    const tick = () => {
      const ease = 0.16
      ringPos.current.x += (targetPos.current.x - ringPos.current.x) * ease
      ringPos.current.y += (targetPos.current.y - ringPos.current.y) * ease

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    window.addEventListener('keydown', onKeyDown)
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      window.removeEventListener('keydown', onKeyDown)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [enabled])

  if (!enabled) return null

  const isExpandedLabel = mode === 'product' || mode === 'quickview' || mode === 'add'
  const isCta = mode === 'cta'
  const isPointer = mode === 'pointer'
  const isImage = mode === 'image'
  const isText = mode === 'text'

  // Outer ring dimensions & luxury visual treatment per state
  let ringClasses = 'h-9 w-9 border border-gold/90 bg-transparent'
  if (onDark && !isExpandedLabel) {
    ringClasses = 'h-9 w-9 border border-gold-light/95 bg-transparent'
  }
  if (isPointer) {
    ringClasses = onDark
      ? 'h-12 w-12 border border-gold-light bg-gold-light/10'
      : 'h-12 w-12 border border-gold bg-gold/10'
  } else if (isImage) {
    ringClasses =
      'h-16 w-16 border border-ivory/85 bg-forest-dark/20 backdrop-blur-[2px] shadow-soft'
  } else if (isCta) {
    ringClasses = onDark
      ? 'h-14 w-14 border border-gold-light bg-ivory/95 text-forest shadow-soft'
      : 'h-14 w-14 border border-gold bg-forest/95 text-ivory shadow-soft'
  } else if (mode === 'product') {
    ringClasses =
      'h-[94px] w-[94px] border border-gold bg-forest/92 text-ivory backdrop-blur-[4px] shadow-elevated'
  } else if (mode === 'quickview') {
    ringClasses =
      'h-[84px] w-[84px] border border-gold bg-ivory/95 text-forest backdrop-blur-[4px] shadow-elevated'
  } else if (mode === 'add') {
    ringClasses =
      'h-[54px] w-[54px] border border-gold bg-gold/20 backdrop-blur-[2px]'
  } else if (isText) {
    ringClasses = 'h-6 w-6 border border-gold/40 opacity-30'
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Trailing Champagne-Gold Outer Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      >
        <div
          className={`flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity,transform] duration-300 ease-luxury ${ringClasses} ${
            pressed ? 'scale-[0.86]' : 'scale-100'
          }`}
        >
          {mode === 'product' && (
            <span className="px-2 text-center text-[9px] font-medium uppercase leading-[1.25] tracking-[0.2em] text-ivory animate-fade-in">
              View
              <br />
              Product
            </span>
          )}
          {mode === 'quickview' && (
            <span className="px-2 text-center text-[9px] font-medium uppercase leading-[1.25] tracking-[0.18em] text-forest animate-fade-in">
              Quick
              <br />
              View
            </span>
          )}
          {isCta && (
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              className="animate-fade-in transition-transform duration-300"
            >
              <path
                d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="square"
              />
            </svg>
          )}
          {mode === 'add' && (
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              className="text-gold-dark animate-fade-in"
            >
              <path
                d="M8 3V13M3 8H13"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="square"
              />
            </svg>
          )}
          {isImage && (
            <span className="text-[8px] font-medium uppercase tracking-[0.22em] text-ivory animate-fade-in">
              Zoom
            </span>
          )}
        </div>
      </div>

      {/* Precise Center Pointer Dot (zero lag) */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      >
        <div
          className={`rounded-full transition-[transform,opacity,background-color] duration-200 ${
            onDark ? 'bg-gold-light' : 'bg-forest'
          } ${
            isExpandedLabel || isCta || isImage || isText
              ? 'h-1 w-1 opacity-0 scale-50'
              : pressed
              ? 'h-1.5 w-1.5 opacity-100 scale-150'
              : 'h-1.5 w-1.5 opacity-100 scale-100'
          }`}
        />
      </div>
    </div>
  )
}
