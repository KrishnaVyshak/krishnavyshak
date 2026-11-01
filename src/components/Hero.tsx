import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, ArrowUpRight, Terminal } from 'lucide-react'
import {
  SiPython,
  SiTypescript,
  SiNextdotjs,
  SiReact,
  SiNodedotjs,
  SiSupabase,
  SiLinux,
  SiFigma,
  SiArduino,
} from 'react-icons/si'
import photoImg from '../assets/Krishnavyshak.jpg'
import ThreeDPhotoCard from './ThreeDPhotoCard'
import TechBadge from './TechBadge'
import Projects from './Projects'
import Footer from './Footer'
import BottomNav from './BottomNav'

interface HeroProps {
  onReplayIntro?: () => void
  // Shown only to returning visitors
  onSkipToMain?: () => void
}

type Stage = 0 | 1 | 2 | 3 | 4

export default function Hero({ onSkipToMain }: HeroProps) {
  const [stage, setStage] = useState<Stage>(0)
  const touchStartRef = useRef<number | null>(null)
  const isCooldownRef = useRef(false)

  // Enforce zero page scrolling across all stages
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
    }
  }, [])

  const triggerCooldown = () => {
    isCooldownRef.current = true
    setTimeout(() => {
      isCooldownRef.current = false
    }, 600)
  }

  const handleNext = () => {
    if (isCooldownRef.current) return
    triggerCooldown()
    setStage((prev) => (prev < 4 ? ((prev + 1) as Stage) : 4))
  }

  const handlePrev = () => {
    if (isCooldownRef.current) return
    triggerCooldown()
    setStage((prev) => (prev > 0 ? ((prev - 1) as Stage) : 0))
  }

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (isCooldownRef.current) return

      if (e.deltaY > 10) {
        if (stage < 4) {
          e.preventDefault()
          handleNext()
        }
      } else if (e.deltaY < -10) {
        if (stage > 0) {
          e.preventDefault()
          handlePrev()
        }
      }
    }

    const handleTouchStart = (e: TouchEvent) => {
      touchStartRef.current = e.touches[0].clientY
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (touchStartRef.current === null || isCooldownRef.current) return
      const touchEnd = e.touches[0].clientY
      const diff = touchStartRef.current - touchEnd

      if (diff > 20) {
        // Swiping UP -> Next stage
        if (stage < 4) {
          handleNext()
        }
      } else if (diff < -20) {
        // Swiping DOWN -> Prev stage
        if (stage > 0) {
          handlePrev()
        }
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: true })

    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchmove', handleTouchMove)
    }
  }, [stage])

  return (
    <div className="relative z-20 flex h-[100dvh] w-full flex-col items-center justify-center px-4 py-6 sm:px-8 selection:bg-accent selection:text-black overflow-hidden" style={{ perspective: '1200px', perspectiveOrigin: '50% 50%' }}>
      <AnimatePresence mode="wait">
        {stage === 0 && (
          <motion.div
            key="stage-0"
            initial={{ opacity: 0, filter: 'blur(48px)', scale: 1.1, y: 40, rotateX: 38, z: -140 }}
            animate={{ opacity: 1, filter: 'blur(0px)', scale: 1, y: 0, rotateX: 0, z: 0 }}
            exit={{ opacity: 0, filter: 'blur(30px)', scale: 0.92, y: -40, rotateX: -22, z: -80 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative text-center max-w-full cursor-pointer select-none px-2"
            onClick={handleNext}
          >
            <h1
              style={{ fontFamily: "'AwesomeSerif', serif" }}
              className="text-[clamp(2.2rem,5.5vw,5.25rem)] leading-none tracking-tight text-white drop-shadow-[0_20px_60px_rgba(0,0,0,0.95)] hover:scale-[1.015] transition-transform duration-700 whitespace-nowrap select-none px-1"
            >
              I'm Krishnavyshak
            </h1>
          </motion.div>
        )}

        {stage === 1 && (
          <motion.div
            key="stage-1"
            initial={{ opacity: 0, filter: 'blur(35px)', scale: 1.05, y: 30, rotateX: 28, z: -90 }}
            animate={{ opacity: 1, filter: 'blur(0px)', scale: 1, y: 0, rotateX: 0, z: 0 }}
            exit={{ opacity: 0, filter: 'blur(25px)', scale: 0.95, y: -25, rotateX: -18, z: -60 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative text-center max-w-2xl sm:max-w-2xl cursor-pointer select-none px-6 sm:px-8"
            onClick={handleNext}
          >
            <h2 className="font-sans text-lg sm:text-xl md:text-2xl lg:text-3xl leading-relaxed sm:leading-relaxed tracking-wide text-white/90 font-light drop-shadow-[0_10px_30px_rgba(0,0,0,0.85)]">
              A full-stack developer building web and mobile products that solve real problems for businesses and users.
            </h2>
          </motion.div>
        )}

        {stage === 2 && (
          <motion.div
            key="stage-2"
            initial={{ opacity: 0, filter: 'blur(35px)', scale: 1.04, y: 30, rotateX: 22, z: -70 }}
            animate={{ opacity: 1, filter: 'blur(0px)', scale: 1, y: 0, rotateX: 0, z: 0 }}
            exit={{ opacity: 0, filter: 'blur(25px)', scale: 0.95, y: -20, rotateX: -14, z: -50 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative w-full max-w-3xl px-4 sm:px-8 select-none flex flex-col justify-center my-auto py-2 overflow-y-auto max-h-[85vh] sm:max-h-none sm:overflow-visible scrollbar-none"
          >
            {/* Architectural Minimal Section Indicator */}
            <div className="flex items-center gap-3 font-sans text-xs uppercase tracking-[0.25em] mb-4 sm:mb-6 select-none">
              <span className="text-accent font-semibold">01</span>
              <span className="text-white/20">—</span>
              <span className="text-white/90 font-normal tracking-[0.25em]">ABOUT</span>
              <span className="flex-1 h-px bg-gradient-to-r from-white/15 via-white/5 to-transparent ml-2" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 items-start">

              {/* Photo: 3D Tilt Card */}
              <div className="sm:col-span-4 flex justify-start">
                <ThreeDPhotoCard
                  src={photoImg}
                  alt="Krishnavyshak"
                  className="w-20 sm:w-full max-w-[200px] aspect-[4/5]"
                />
              </div>

              {/* Bio Column */}
              <div className="sm:col-span-8 flex flex-col space-y-3 sm:space-y-4 text-left font-sans">

                {/* Paragraphs */}
                <div className="space-y-2.5 sm:space-y-3 text-[13px] sm:text-sm text-white/80 leading-relaxed sm:leading-loose font-light">
                  <p>
                    I am a Computer Science undergraduate and full-stack software developer based in India. I have been building software since 2017, starting with <TechBadge icon={SiPython} color="#3776AB" name="Python" /> and expanding into web, mobile, backend, and embedded development. I primarily work with <TechBadge icon={SiTypescript} color="#3178C6" name="TypeScript" />, <TechBadge icon={SiPython} color="#3776AB" name="Python" />, <TechBadge icon={SiNextdotjs} color="#FFFFFF" name="Next.js" />, <TechBadge icon={SiReact} color="#61DAFB" name="React Native" />, <TechBadge icon={SiNodedotjs} color="#5FA04E" name="Node.js" />, and <TechBadge icon={SiSupabase} color="#3FCF8E" name="Supabase" />. I also work with <TechBadge icon={SiFigma} color="#F24E1E" name="UI/UX Design" /> and enjoy <TechBadge icon={SiLinux} color="#FCC624" name="Linux" /> and <TechBadge icon={SiArduino} color="#00979D" name="Electronics" />.
                  </p>

                  <p>
                    I work across the development process, from designing interfaces and writing application logic to building databases, APIs, and deployment systems. I have built software for businesses, published mobile applications used by 1,000+ users, and worked with authentication, payments, messaging, and third-party integrations. I have also created my own programming language, <TechBadge icon={Terminal} color="var(--primary-accent)" name="Bird Script" />.
                  </p>
                </div>

                {/* Minimal Clean Text Links */}
                <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2 sm:pt-3 border-t border-white/10 text-xs sm:text-sm">
                  <a
                    href="https://github.com/Krishnavyshak"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-1.5 text-white/80 hover:text-accent transition-colors py-0.5 font-medium relative"
                  >
                    <span className="relative pb-0.5">
                      GitHub
                      <span className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[1.5px] bg-accent transition-all duration-300 ease-out" />
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>

                  <a
                    href="https://linkedin.com/in/krishnavyshak"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-1.5 text-white/80 hover:text-accent transition-colors py-0.5 font-medium relative"
                  >
                    <span className="relative pb-0.5">
                      LinkedIn
                      <span className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[1.5px] bg-accent transition-all duration-300 ease-out" />
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>

                  <a
                    href="mailto:contact@krishnavyshak.com"
                    className="group flex items-center gap-1.5 text-white/80 hover:text-accent transition-colors py-0.5 font-medium relative"
                  >
                    <span className="relative pb-0.5">
                      contact@krishnavyshak.com
                      <span className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[1.5px] bg-accent transition-all duration-300 ease-out" />
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>

              </div>
            </div>
          </motion.div>
        )}

        {stage === 3 && (
          <motion.div
            key="stage-3"
            initial={{ opacity: 0, filter: 'blur(35px)', scale: 1.04, y: 30, rotateX: 20, z: -60 }}
            animate={{ opacity: 1, filter: 'blur(0px)', scale: 1, y: 0, rotateX: 0, z: 0 }}
            exit={{ opacity: 0, filter: 'blur(25px)', scale: 0.95, y: -20, rotateX: -14, z: -50 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative w-full max-w-5xl px-2 sm:px-6 select-none flex flex-col justify-center my-auto py-2"
          >
            <Projects />
          </motion.div>
        )}

        {stage === 4 && (
          <motion.div
            key="stage-4"
            initial={{ opacity: 0, filter: 'blur(35px)', scale: 1.04, y: 30, rotateX: 20, z: -60 }}
            animate={{ opacity: 1, filter: 'blur(0px)', scale: 1, y: 0, rotateX: 0, z: 0 }}
            exit={{ opacity: 0, filter: 'blur(25px)', scale: 0.95, y: -20, rotateX: -14, z: -50 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative w-full max-w-3xl px-2 sm:px-6 select-none flex flex-col justify-center my-auto py-2"
          >
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Floating Chevron Indicator (No Info Text) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1 }}
        onClick={stage < 4 ? handleNext : handlePrev}
        className="absolute bottom-20 sm:bottom-22 md:bottom-20 flex flex-col items-center text-white/40 hover:text-white transition-colors duration-300 cursor-pointer group"
      >
        {stage < 4 ? (
          <ChevronDown className="w-4 h-4 animate-bounce text-accent" />
        ) : (
          <ChevronUp className="w-4 h-4 animate-bounce text-accent" />
        )}
      </motion.div>

      {/* Skip to main content — bottom middle, above the chevron, returning visitors only */}
      <AnimatePresence>
        {onSkipToMain && stage === 0 && (
          <motion.div
            key="skip-to-main"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="absolute inset-x-0 bottom-28 flex justify-center pointer-events-none"
          >
            <button
              onClick={onSkipToMain}
              className="group pointer-events-auto inline-flex items-center gap-1.5 text-white/35 hover:text-accent transition-colors duration-300 font-sans text-[10px] sm:text-[11px] tracking-[0.18em] uppercase cursor-pointer"
            >
              <span>Skip to main content</span>
              <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Floating Resume Link */}
      <AnimatePresence>
        {(stage === 2 || stage === 3) && (
          <motion.a
            key="mobile-resume-fab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            href="/krishnavyshak-resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-7 right-7 z-50 md:hidden flex items-center gap-1.5 text-white/40 hover:text-accent active:text-accent transition-colors group"
          >
            <ArrowUpRight className="w-3.5 h-3.5 transition-all duration-300 shrink-0 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-active:translate-x-0.5 group-active:-translate-y-0.5" />
            <span className="font-sans font-medium uppercase tracking-[0.18em] text-[10px]">Resume</span>
          </motion.a>
        )}
      </AnimatePresence>

      {/* Desktop bottom navigation bar */}
      <BottomNav stage={stage} onNavigate={(s) => setStage(s as Stage)} />
    </div>
  )
}








