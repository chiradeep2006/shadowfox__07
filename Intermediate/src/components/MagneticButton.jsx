import { useEffect, useRef, useState } from 'react'

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

/**
 * Subtle magnetic pull wrapper for important CTA buttons on fine-pointer desktops.
 * Automatically stays static on touchscreens and when prefers-reduced-motion is set.
 */
export default function MagneticButton({
  children,
  strength = 0.22,
  maxOffset = 8,
  className = '',
}) {
  const ref = useRef(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [hovering, setHovering] = useState(false)
  const canMagnet = useRef(false)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const check = () => {
      canMagnet.current =
        window.matchMedia(FINE_POINTER_QUERY).matches &&
        !window.matchMedia(REDUCED_MOTION_QUERY).matches
    }
    check()
    const mq = window.matchMedia(FINE_POINTER_QUERY)
    mq.addEventListener?.('change', check)
    return () => mq.removeEventListener?.('change', check)
  }, [])

  const handleMove = (e) => {
    if (!canMagnet.current || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    const clamp = (v) => Math.max(-maxOffset, Math.min(maxOffset, v))
    setOffset({
      x: clamp(relX * strength),
      y: clamp(relY * strength),
    })
  }

  const handleEnter = () => {
    if (!canMagnet.current) return
    setHovering(true)
  }

  const handleLeave = () => {
    setHovering(false)
    setOffset({ x: 0, y: 0 })
  }

  return (
    <span
      ref={ref}
      onPointerMove={handleMove}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      className={`inline-flex will-change-transform ${className}`}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: hovering
          ? 'transform 0.14s cubic-bezier(0.22, 1, 0.36, 1)'
          : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {children}
    </span>
  )
}
