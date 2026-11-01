import { motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Terminal } from 'lucide-react'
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

interface MainContentProps {
  onBack: () => void
}

const LINKS = [
  { label: 'GitHub', href: 'https://github.com/Krishnavyshak' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/krishnavyshak' },
  { label: 'contact@krishnavyshak.com', href: 'mailto:contact@krishnavyshak.com' },
  { label: 'Resume', href: '/krishnavyshak-resume.pdf' },
]

export default function MainContent({ onBack }: MainContentProps) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(24px)', y: 30 }}
      animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-20 overflow-y-auto scrollbar-none selection:bg-accent selection:text-black"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 sm:py-12">

        {/* Top bar */}
        <div className="flex items-center justify-between mb-10 sm:mb-14">
          <button
            onClick={onBack}
            className="group flex items-center gap-1.5 text-white/40 hover:text-accent transition-colors font-sans text-[10px] sm:text-[11px] tracking-[0.18em] uppercase cursor-pointer"
          >
            <ArrowLeft className="w-3 h-3 group-hover:-translate-x-0.5 transition-transform duration-300" />
            <span>Back</span>
          </button>
          <span
            style={{ fontFamily: "'AwesomeSerif', serif" }}
            className="text-xl sm:text-2xl text-white tracking-tight"
          >
            Krishnavyshak
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">

          {/* About — stays pinned beside the project list on large screens */}
          <section className="lg:col-span-5 lg:sticky lg:top-12 font-sans">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] mb-6 select-none">
              <span className="text-accent font-semibold">01</span>
              <span className="text-white/20">—</span>
              <span className="text-white/90 font-normal tracking-[0.25em]">About</span>
              <span className="flex-1 h-px bg-gradient-to-r from-white/15 via-white/5 to-transparent ml-2" />
            </div>

            <ThreeDPhotoCard
              src={photoImg}
              alt="Krishnavyshak"
              className="w-24 sm:w-32 aspect-[4/5] mb-6"
            />

            <div className="space-y-3 text-[13px] sm:text-sm text-white/80 leading-relaxed sm:leading-loose font-light">
              <p>
                I am a Computer Science undergraduate and full-stack software developer based in India. I have been building software since 2017, starting with <TechBadge icon={SiPython} color="#3776AB" name="Python" /> and expanding into web, mobile, backend, and embedded development. I primarily work with <TechBadge icon={SiTypescript} color="#3178C6" name="TypeScript" />, <TechBadge icon={SiNextdotjs} color="#FFFFFF" name="Next.js" />, <TechBadge icon={SiReact} color="#61DAFB" name="React Native" />, <TechBadge icon={SiNodedotjs} color="#5FA04E" name="Node.js" />, and <TechBadge icon={SiSupabase} color="#3FCF8E" name="Supabase" />. I also work with <TechBadge icon={SiFigma} color="#F24E1E" name="UI/UX Design" /> and enjoy <TechBadge icon={SiLinux} color="#FCC624" name="Linux" /> and <TechBadge icon={SiArduino} color="#00979D" name="Electronics" />.
              </p>
              <p>
                I have built software for businesses, published mobile applications used by 1,000+ users, and created my own programming language, <TechBadge icon={Terminal} color="var(--primary-accent)" name="Bird Script" />.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 mt-5 border-t border-white/10 text-xs sm:text-sm">
              {LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-1.5 text-white/80 hover:text-accent transition-colors py-0.5 font-medium"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="lg:col-span-7">
            <Projects scrollable={false} />
          </section>
        </div>
      </div>
    </motion.div>
  )
}
