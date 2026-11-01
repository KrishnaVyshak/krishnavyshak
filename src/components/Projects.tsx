import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import {
  ArrowUpRight,
  ExternalLink,
  Monitor,
} from 'lucide-react'
import {
  SiPython,
  SiReact,
  SiSupabase,
  SiLinux,
  SiCplusplus,
  SiGithub,
  SiWhatsapp,
  SiElectron,
  SiSqlite,
  SiStmicroelectronics,
  SiFirebase,
  SiOpenjdk,
  SiGitforwindows,
  SiAndroid,
  SiApple,
} from 'react-icons/si'

import lintraqImg from '../assets/projects/lintraq.png'
import omnifitImg from '../assets/projects/omnifit.png'
import sewmallImg from '../assets/projects/sewmall.png'
import pineconeImg from '../assets/projects/pinecone.png'
import kopyitImg from '../assets/projects/kopyit.png'

export interface Project {
  id: string
  index: string
  title: string
  subtitle: string
  year: string
  category: string
  description: string
  highlights: string[]
  tech: Array<{ name: string; icon: any; color: string }>
  image: string
  githubUrl?: string
  liveUrl?: string
}

const PROJECTS_DATA: Project[] = [
  {
    id: 'lintraq',
    index: '01',
    title: 'Lintraq',
    subtitle: 'Laundry Business Management',
    category: 'Product',
    year: '2026',
    description:
      'A laundry management platform that automates customer communication through WhatsApp, keeping customers updated throughout the order journey while helping businesses manage orders, payments, and deliveries.',
    highlights: [
      'Automated WhatsApp updates throughout the laundry workflow',
      'Order tracking and token-based laundry management',
      'Customer notifications without manual messaging',
      'Wallet, deposits, payments, and recharge system',
    ],
    tech: [
      { name: 'React Native', icon: SiReact, color: '#61DAFB' },
      { name: 'Supabase', icon: SiSupabase, color: '#3ECF8E' },
      { name: 'WhatsApp', icon: SiWhatsapp, color: '#25D366' },
    ],
    image: lintraqImg,
    githubUrl: '',
    liveUrl: 'https://lintraq.com',
  },
  {
    id: 'omnifit',
    index: '02',
    title: 'OmniFit',
    subtitle: 'Gym Management System',
    category: 'Product',
    year: '2025',
    description:
      'A complete gym management system used by 5+ fitness centers to manage memberships, members, plans, and daily operations, with an electronic gate system that allows access only to members with valid plans.',
    highlights: [
      'Used by 5+ fitness centers',
      'Electronic gate access based on membership validity',
      'Centralized member and membership management',
      'Automates day-to-day gym operations',
    ],
    tech: [
      { name: 'Electron', icon: SiElectron, color: '#E8EAED' },
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'SQLite', icon: SiSqlite, color: '#00332D' },
      { name: 'Electronics', icon: SiStmicroelectronics, color: '#009a55ff' },
    ],
    image: omnifitImg,
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'sew-mall',
    index: '03',
    title: 'Sew Mall',
    subtitle: 'Tailoring Learning Platform',
    category: 'EdTech',
    year: '2025',
    description:
      'A mobile and desktop learning platform for tailoring and fashion design, offering structured video courses with secure playback, course purchases, progress tracking, and personalized learning management.',
    highlights: [
      'Structured video courses for tailoring and fashion design',
      'Secure, watermarked video playback to protect course content',
      'Course purchases, coupons, and access management',
      'Progress tracking, bookmarks, and resume learning',
    ],
    tech: [
      // Add your actual technologies here
    ],
    image: sewmallImg,
    githubUrl: '',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.krishnavyshak.lmsapp',
  },
  {
    id: 'kopyit',
    index: '04',
    title: 'Kopy It',
    subtitle: 'Cross-Platform Clipboard',
    category: 'Utility',
    year: '2024',
    description:
      'A cross-platform clipboard utility that lets users instantly copy and transfer text and images between devices, making it easy to move content across different operating systems.',
    highlights: [
      'Instant text and image sharing across devices',
      'Built for seamless cross-platform communication',
      'Supports Android, Windows, Linux, and macOS',
      'Designed as a lightweight alternative to manual file transfers',
    ],
    tech: [
      { name: 'Java', icon: SiOpenjdk, color: '#ED8B00' },
      { name: 'C++', icon: SiCplusplus, color: '#00599C' },
      { name: 'Android', icon: SiAndroid, color: '#3DDC84' },
      { name: 'Windows', icon: SiGitforwindows, color: '#0078D4' },
      { name: 'Linux', icon: SiLinux, color: '#FCC624' },
      { name: 'macOS', icon: SiApple, color: '#FFFFFF' },
    ],
    image: kopyitImg,
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'pinecone',
    index: '05',
    title: 'PineCone POS',
    subtitle: 'Retail Management & Accounting',
    category: 'Business',
    year: '2023',
    description:
      'A retail point-of-sale and management system built for day-to-day store operations, combining billing, accounting, inventory management, GST compliance, and advanced business reporting.',
    highlights: [
      'Deployed across 15+ active retail locations',
      'Over 2 years of continuous production uptime',
      'Integrated accounting and automated GST compliance',
      'Advanced stock analytics and business reporting',
    ],
    tech: [
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'PyQt6', icon: Monitor, color: '#41CD52' },
      { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
      { name: 'SQLite', icon: SiSqlite, color: '#4479A1' },
    ],
    image: pineconeImg,
    githubUrl: '',
    liveUrl: '',
  },
]

const CATEGORY_COLORS: Record<string, string> = {
  'Systems': '#a3a3a3',
  'Mobile': '#86efac',
  'Full-Stack': '#93c5fd',
  'Design': '#f9a8d4',
}

interface ProjectsProps {
  // When false, the list renders at full height and lets the page scroll instead
  scrollable?: boolean
}

export default function Projects({ scrollable = true }: ProjectsProps) {
  const [openId, setOpenId] = useState<string | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [previewProject, setPreviewProject] = useState<Project | null>(null)

  // Smooth spring-lagged mouse position for floating image
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 600, damping: 35, mass: 0.4 })
  const y = useSpring(rawY, { stiffness: 600, damping: 35, mass: 0.4 })

  // Track global mouse position via window — bypasses any parent transform context
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX)
      rawY.set(e.clientY)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  // Close on Escape — the image preview first, then the open project
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (previewProject) setPreviewProject(null)
      else setOpenId(null)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [previewProject])

  const toggle = (id: string) => setOpenId(prev => (prev === id ? null : id))

  const hoveredProject = PROJECTS_DATA.find(p => p.id === hoveredId) ?? null

  return (
    <div className="relative w-full max-w-4xl px-0 sm:px-2 select-none flex flex-col">

      {/* Floating image — rendered via portal into document.body to escape parent transform stacking context */}
      {createPortal(
        <AnimatePresence>
          {hoveredProject && (
            <motion.div
              key={hoveredProject.id}
              style={{ x, y, translateX: '12px', translateY: '-50%' }}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="fixed z-[9999] top-0 left-0 pointer-events-none hidden sm:block"
            >
              <div className="relative w-[220px] aspect-[16/10] rounded-xl overflow-hidden border border-white/[0.1] shadow-[0_20px_60px_rgba(0,0,0,0.85)] bg-black/60">
                <img
                  src={hoveredProject.image}
                  alt={hoveredProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* Full-screen image preview — click anywhere or press Escape to close */}
      {createPortal(
        <AnimatePresence>
          {previewProject && (
            <motion.div
              key="image-preview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setPreviewProject(null)}
              onWheel={e => e.stopPropagation()}
              className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-4 p-4 sm:p-10 bg-black/85 backdrop-blur-md cursor-zoom-out"
            >
              <motion.img
                src={previewProject.image}
                alt={previewProject.title}
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-full max-h-[80vh] rounded-xl border border-white/[0.1] shadow-[0_30px_80px_rgba(0,0,0,0.9)] object-contain"
              />
              <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-white/40">
                {previewProject.title} · Click to close
              </span>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* Section Header */}
      <div className="flex items-center gap-3 font-sans text-[10px] sm:text-xs uppercase tracking-[0.28em] mb-6 sm:mb-8 select-none">
        <span className="text-accent font-semibold tabular-nums">02</span>
        <span className="text-white/20">—</span>
        <span className="text-white/90 font-medium">Projects</span>
        <span className="flex-1 h-px bg-gradient-to-r from-white/12 via-white/4 to-transparent ml-1" />
        <span className="text-white/25 text-[10px] font-light tracking-widest hidden sm:block">
          {PROJECTS_DATA.length} works
        </span>
      </div>

      {/* Project List */}
      <div
        className={`flex flex-col divide-y divide-white/[0.07] pr-0.5 ${scrollable ? 'overflow-y-auto max-h-[70vh] sm:max-h-[68vh] scrollbar-none' : ''}`}
        onWheel={e => {
          if (!scrollable) return
          const el = e.currentTarget
          const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2
          const atTop = el.scrollTop <= 0
          // At boundary → let the event bubble up so Hero can advance/retreat stage
          if ((e.deltaY > 0 && atBottom) || (e.deltaY < 0 && atTop)) return
          // Otherwise consume it for internal list scrolling
          e.stopPropagation()
        }}
      >
        {PROJECTS_DATA.map((project) => {
          const isOpen = openId === project.id
          const categoryColor = CATEGORY_COLORS[project.category] ?? '#a3a3a3'

          return (
            <div key={project.id}>
              {/* Row */}
              <motion.button
                onClick={() => toggle(project.id)}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="w-full text-left group flex items-center gap-3 sm:gap-5 py-3.5 sm:py-4 transition-colors duration-200 hover:bg-white/[0.025] px-2 sm:px-3 rounded-lg -mx-2 sm:-mx-3"
                whileTap={{ scale: 0.995 }}
              >
                {/* Index */}
                <span
                  className="font-sans text-[10px] sm:text-[11px] tabular-nums tracking-widest shrink-0 transition-colors duration-200"
                  style={{ color: isOpen ? 'var(--primary-accent)' : 'rgba(255,255,255,0.2)' }}
                >
                  {project.index}
                </span>

                {/* Title + Subtitle */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2 sm:gap-3 flex-wrap">
                    <span
                      className="font-sans font-medium text-sm sm:text-base transition-colors duration-200 leading-none"
                      style={{ color: isOpen ? 'var(--primary-accent)' : '#f3f3f3' }}
                    >
                      {project.title}
                    </span>
                    <span className="hidden sm:block text-white/35 text-[11px] font-light font-sans truncate">
                      {project.subtitle}
                    </span>
                  </div>
                  <span className="sm:hidden block text-white/35 text-[11px] font-light font-sans mt-0.5 truncate">
                    {project.subtitle}
                  </span>
                </div>

                {/* Category pill */}
                <span
                  className="hidden sm:block shrink-0 text-[10px] font-sans font-medium tracking-wider uppercase px-2 py-0.5 rounded-full border"
                  style={{
                    color: categoryColor,
                    borderColor: `${categoryColor}33`,
                    backgroundColor: `${categoryColor}0d`,
                  }}
                >
                  {project.category}
                </span>

                {/* Year */}
                <span className="shrink-0 text-white/25 text-[10px] sm:text-[11px] font-sans font-light tabular-nums">
                  {project.year}
                </span>

                {/* Expand icon */}
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="shrink-0 w-5 h-5 flex items-center justify-center rounded-full border border-white/[0.12] group-hover:border-white/25 transition-colors"
                >
                  <ArrowUpRight
                    className="w-2.5 h-2.5 transition-colors duration-200"
                    style={{ color: isOpen ? 'var(--primary-accent)' : 'rgba(255,255,255,0.4)' }}
                  />
                </motion.span>
              </motion.button>

              {/* Expandable Detail Panel */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="detail"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-2 sm:px-3 pb-5 pt-1">
                      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-4 sm:gap-8 items-start">

                        {/* Left: Description + Highlights + Tech + Links */}
                        <div className="space-y-3.5">
                          {/* Description */}
                          <p className="text-white/65 text-[12px] sm:text-[13px] leading-relaxed font-sans font-light max-w-xl">
                            {project.description}
                          </p>

                          {/* Highlights */}
                          <ul className="space-y-1">
                            {project.highlights.map((h, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-[11px] sm:text-[12px] text-white/50 font-sans font-light"
                              >
                                <span
                                  className="mt-[5px] w-1 h-1 rounded-full shrink-0"
                                  style={{ backgroundColor: categoryColor }}
                                />
                                {h}
                              </li>
                            ))}
                          </ul>

                          {/* Tech + Links row */}
                          <div className="flex items-center justify-between gap-3 pt-1 border-t border-white/[0.07]">
                            {/* Tech pills */}
                            <div className="flex items-center gap-1.5 flex-wrap">
                              {project.tech.map((item) => {
                                const Icon = item.icon
                                return (
                                  <span
                                    key={item.name}
                                    className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-sans font-medium border border-white/[0.1] bg-white/[0.04] text-white/60"
                                  >
                                    <Icon className="w-2.5 h-2.5 shrink-0" style={{ color: item.color }} />
                                    {item.name}
                                  </span>
                                )
                              })}
                            </div>

                            {/* Action links */}
                            <div className="flex items-center gap-2 shrink-0">
                              {project.githubUrl && (
                                <a
                                  href={project.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={e => e.stopPropagation()}
                                  className="flex items-center gap-1.5 text-[11px] font-sans text-white/50 hover:text-white transition-colors py-1 px-2.5 rounded-md border border-white/[0.1] hover:border-white/25"
                                >
                                  <SiGithub className="w-3 h-3" />
                                  <span className="hidden sm:block">Source</span>
                                </a>
                              )}
                              {project.liveUrl && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={e => e.stopPropagation()}
                                  className="flex items-center gap-1.5 text-[11px] font-sans font-medium text-black bg-accent hover:bg-white transition-colors py-1 px-2.5 rounded-md"
                                >
                                  <ExternalLink className="w-3 h-3" />
                                  <span className="hidden sm:block">Live</span>
                                </a>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Right: Project Image */}
                        <div className="hidden sm:block w-[180px] shrink-0">
                          <button
                            onClick={() => setPreviewProject(project)}
                            aria-label={`Open ${project.title} image`}
                            className="group/img relative block w-full aspect-[16/10] rounded-lg overflow-hidden border border-white/[0.08] hover:border-white/25 bg-black/40 cursor-zoom-in transition-colors"
                          >
                            <img
                              src={project.image}
                              alt={project.title}
                              className="w-full h-full object-cover opacity-75 group-hover/img:opacity-100 group-hover/img:scale-[1.03] transition-all duration-300"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
                          </button>
                        </div>

                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </div>
  )
}
