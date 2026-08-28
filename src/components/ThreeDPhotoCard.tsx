import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import React, { useRef } from 'react'

interface ThreeDPhotoCardProps {
  src: string
  alt: string
  className?: string
}

export default function ThreeDPhotoCard({ src, alt, className = '' }: ThreeDPhotoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  // Motion values for normalized cursor position (-0.5 to 0.5)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  // Smooth springs for liquid-smooth tilt movement
  const springX = useSpring(rawX, { stiffness: 220, damping: 20 })
  const springY = useSpring(rawY, { stiffness: 220, damping: 20 })

  // Max 3D tilt angles (±16 degrees)
  const rotateX = useTransform(springY, [-0.5, 0.5], [16, -16])
  const rotateY = useTransform(springX, [-0.5, 0.5], [-16, 16])

  // Specular light glare position & intensity (very subtle)
  const glareX = useTransform(springX, [-0.5, 0.5], [15, 85])
  const glareY = useTransform(springY, [-0.5, 0.5], [15, 85])
  const glareOpacity = useTransform(springX, [-0.5, 0, 0.5], [0.18, 0, 0.18])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const mouseXPos = (e.clientX - rect.left) / rect.width - 0.5
    const mouseYPos = (e.clientY - rect.top) / rect.height - 0.5

    rawX.set(mouseXPos)
    rawY.set(mouseYPos)
  }

  const handleMouseLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative group select-none cursor-pointer ${className}`}
      style={{ perspective: 1000 }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: 1.035 }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        className="w-full h-full relative rounded-xl"
      >
        {/* Card Container - No outer shadow */}
        <div className="w-full h-full rounded-xl overflow-hidden border border-white/15 relative bg-neutral-900">
          {/* Main Photo - Grayscaled, crisp */}
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover grayscale pointer-events-none transition-transform duration-700 group-hover:scale-105"
            style={{
              transform: 'translateZ(10px)',
            }}
          />

          {/* Dynamic Specular Primary Accent Light Sweep Overlay - Soft & Subtle */}
          <motion.div
            className="absolute inset-0 pointer-events-none rounded-xl"
            style={{
              background: useTransform(
                [glareX, glareY],
                ([gx, gy]) =>
                  `radial-gradient(circle at ${gx}% ${gy}%, color-mix(in srgb, var(--primary-accent) 20%, transparent) 0%, transparent 70%)`
              ),
              opacity: glareOpacity,
              transform: 'translateZ(25px)',
            }}
          />

          {/* Clean architectural primary color inner border & subtle soft inner glow */}
          <div className="absolute inset-0 rounded-xl border border-white/10 pointer-events-none group-hover:border-accent/35 group-hover:shadow-[inset_0_0_16px_color-mix(in_srgb,var(--primary-accent)_14%,transparent)] transition-all duration-500" />
        </div>
      </motion.div>
    </div>
  )
}
