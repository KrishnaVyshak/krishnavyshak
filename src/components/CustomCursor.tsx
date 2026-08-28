import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false)
  const [isClicked, setIsClicked] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [tooltipText, setTooltipText] = useState('')

  // Direct mouse tracking values
  const rawX = useMotionValue(-100)
  const rawY = useMotionValue(-100)

  // Fast responsive physics for cursor tracking
  const springConfig = { damping: 30, stiffness: 500, mass: 0.1 }
  const cursorX = useSpring(rawX, springConfig)
  const cursorY = useSpring(rawY, springConfig)

  useEffect(() => {
    // Only active on desktop fine pointer devices
    const mediaQuery = window.matchMedia('(pointer: fine)')
    if (!mediaQuery.matches) return

    const handleMouseMove = (e: MouseEvent) => {
      rawX.set(e.clientX)
      rawY.set(e.clientY)
      if (!isVisible) setIsVisible(true)
    }

    const handleMouseDown = () => setIsClicked(true)
    const handleMouseUp = () => setIsClicked(false)
    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    // Detect hover strictly on explicit action links (<a> tags)
    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target) return

      const link = target.closest('a')

      if (link) {
        setIsHovered(true)
        const href = link.getAttribute('href') || ''
        const text = link.textContent?.trim().toLowerCase() || ''

        if (href.includes('github') || text.includes('github')) {
          setTooltipText('GitHub ↗')
        } else if (href.includes('linkedin') || text.includes('linkedin')) {
          setTooltipText('LinkedIn ↗')
        } else if (href.includes('mailto') || text.includes('contact') || text.includes('@')) {
          setTooltipText('Send Mail ✉')
        } else {
          setTooltipText('Open Link ↗')
        }
      } else {
        setIsHovered(false)
        setTooltipText('')
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    window.addEventListener('mouseover', handleOver)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('mouseover', handleOver)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [rawX, rawY, isVisible])

  if (!isVisible) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[999999] overflow-hidden hidden md:block">
      {/* 1. Pure Hardware Backdrop Inverting Lens */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          backdropFilter: 'invert(100%)',
          WebkitBackdropFilter: 'invert(100%)',
        }}
        animate={{
          scale: isClicked ? 0.7 : 1,
        }}
        transition={{
          scale: { type: 'spring', stiffness: 500, damping: 25 },
        }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border border-white/40 bg-transparent pointer-events-none shadow-sm"
      />

      {/* 2. Floating Action Link Tooltip Label (Action Links Only) */}
      <AnimatePresence>
        {isHovered && tooltipText && (
          <motion.div
            style={{
              x: cursorX,
              y: cursorY,
            }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.12, ease: 'easeOut' }}
            className="fixed top-0 left-0 pointer-events-none translate-x-[14px] -translate-y-[12px] px-2 py-0.5 rounded-md bg-black/90 backdrop-blur-md border border-white/20 text-accent font-sans text-[10px] tracking-wider font-medium shadow-2xl whitespace-nowrap select-none"
          >
            {tooltipText}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
