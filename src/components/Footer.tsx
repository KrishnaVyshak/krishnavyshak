import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import { SiGithub, SiX } from 'react-icons/si'

/* Inline LinkedIn SVG — react-icons v5 si bundle omits SiLinkedin */
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

/* ─── Social card with 3D tilt hover ─── */
interface SocialCardProps {
  href: string
  label: string
  sub: string
  Icon: React.ElementType
}
function SocialCard({ href, label, sub, Icon }: SocialCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const springX = useSpring(rawX, { stiffness: 260, damping: 22 })
  const springY = useSpring(rawY, { stiffness: 260, damping: 22 })

  const rotateX = useTransform(springY, [-0.5, 0.5], [10, -10])
  const rotateY = useTransform(springX, [-0.5, 0.5], [-10, 10])
  const scale = useTransform(springX, [-0.5, 0, 0.5], [1.01, 1.03, 1.01])

  // Specular glare that follows the cursor
  const glareX = useTransform(springX, [-0.5, 0.5], [10, 90])
  const glareY = useTransform(springY, [-0.5, 0.5], [10, 90])
  const glareOp = useTransform(springX, [-0.5, 0, 0.5], [0.14, 0.0, 0.14])

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    rawX.set((e.clientX - rect.left) / rect.width - 0.5)
    rawY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <div style={{ perspective: 800 }}>
      <motion.a
        ref={cardRef}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          scale,
          transformStyle: 'preserve-3d',
        }}
        className="group relative flex items-center gap-3 px-4 py-3 rounded-xl border border-white/[0.07] hover:border-accent/25 bg-white/[0.03] hover:bg-white/[0.05] transition-colors duration-300 overflow-hidden"
      >
        {/* Specular glare overlay */}
        <motion.div
          aria-hidden
          className="absolute inset-0 pointer-events-none rounded-xl"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([gx, gy]) =>
                `radial-gradient(circle at ${gx}% ${gy}%, color-mix(in srgb, var(--primary-accent) 22%, transparent) 0%, transparent 65%)`
            ),
            opacity: glareOp,
            translateZ: 10,
          }}
        />

        <span
          className="flex items-center justify-center w-8 h-8 rounded-lg border border-white/[0.10] group-hover:border-accent/40 bg-white/[0.03] group-hover:bg-accent/[0.06] transition-all duration-300 shrink-0"
          style={{ transform: 'translateZ(14px)' }}
        >
          <Icon className="w-3.5 h-3.5 text-white/40 group-hover:text-accent transition-colors duration-300" />
        </span>

        <div
          className="flex flex-col min-w-0"
          style={{ transform: 'translateZ(10px)' }}
        >
          <span className="font-sans text-sm text-white/85 group-hover:text-white transition-colors duration-300 font-medium leading-snug truncate">
            {label}
          </span>
          <span className="font-sans text-[10px] text-white/30 font-light leading-snug truncate">
            {sub}
          </span>
        </div>

        <ArrowUpRight
          className="w-3.5 h-3.5 text-white/20 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0 ml-auto"
          style={{ transform: 'translateZ(14px)' }}
        />
      </motion.a>
    </div>
  )
}

/* ─── Main Footer ─── */
export default function Footer() {
  const yearRef = useRef(new Date().getFullYear())

  return (
    <div className="relative w-full max-w-3xl px-4 sm:px-8 select-none flex flex-col">

      {/* Section indicator */}
      <div className="flex items-center gap-3 font-sans text-[10px] sm:text-xs uppercase tracking-[0.25em] mb-5 sm:mb-6 select-none">
        <span className="text-accent font-semibold">03</span>
        <span className="text-white/20">—</span>
        <span className="text-white/90 font-normal tracking-[0.25em]">Contact</span>
        <span className="flex-1 h-px bg-gradient-to-r from-white/15 via-white/5 to-transparent ml-2" />
      </div>

      {/* Heading + descriptor */}
      <div className="relative mb-5 sm:mb-6">
        {/* Ambient glow */}
        <div
          aria-hidden
          className="absolute -top-6 left-0 w-56 h-24 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, color-mix(in srgb, var(--primary-accent) 7%, transparent) 0%, transparent 70%)',
            filter: 'blur(28px)',
          }}
        />
        <h2
          style={{ fontFamily: "'AwesomeSerif', serif" }}
          className="text-[clamp(2.2rem,6vw,4.5rem)] leading-none tracking-tight text-white drop-shadow-[0_20px_60px_rgba(0,0,0,0.9)] select-none"
        >
          Let's{' '}
          <span className="relative inline-block" style={{ color: 'var(--primary-accent)' }}>
            Connect
            <span
              aria-hidden
              className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full"
              style={{ background: 'linear-gradient(90deg, var(--primary-accent) 0%, transparent 100%)' }}
            />
          </span>
          .
        </h2>
        <p className="font-sans text-xs sm:text-sm text-white/35 font-light tracking-wide mt-2 leading-relaxed max-w-md">
          Whether it's a project, a role, or just a conversation — I'm always open.
        </p>
      </div>

      {/* Social cards — 2-column grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-x-4 sm:gap-y-2.5">
        <SocialCard
          href="mailto:contact@krishnavyshak.com"
          label="contact@krishnavyshak.com"
          sub="Preferred channel · replies fast"
          Icon={Mail}
        />
        <SocialCard
          href="https://github.com/Krishnavyshak"
          label="GitHub"
          sub="@Krishnavyshak · Source & projects"
          Icon={SiGithub}
        />
        <SocialCard
          href="https://linkedin.com/in/krishnavyshak"
          label="LinkedIn"
          sub="@krishnavyshak · Professional updates"
          Icon={LinkedInIcon}
        />
        <SocialCard
          href="https://twitter.com/krishnavyshakr"
          label="Twitter / X"
          sub="@krishnavyshakr · Thoughts & builds"
          Icon={SiX}
        />
      </div>

      {/* Bottom bar */}
      <div className="flex items-center justify-between mt-5 sm:mt-6 pt-4 border-t border-white/[0.07]">
        <span className="font-sans text-[10px] sm:text-xs text-white/20 font-light tracking-wide">
          © {yearRef.current} Krishnavyshak. All rights reserved.
        </span>

        <div className="flex items-center gap-3 sm:gap-5">
          <a
            href="/krishnavyshak-resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-0.5 font-sans text-[10px] sm:text-xs text-white/40 hover:text-accent active:text-accent transition-colors font-medium"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3 h-3 text-white/30 group-hover:text-accent group-active:text-accent transition-all duration-300 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-active:translate-x-0.5 group-active:-translate-y-0.5" />
          </a>
          {/* Status badge */}
          <span className="hidden sm:flex items-center gap-1.5 text-[10px] font-sans text-white/30 tracking-wider">
            Open to work
          </span>
          <span className="font-sans text-[10px] sm:text-xs text-white/15 font-light tracking-wide">
            Designed &amp; built by me
          </span>
        </div>
      </div>
    </div>
  )
}
