import { motion } from 'framer-motion'
import { ArrowUpRight, Terminal } from 'lucide-react'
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

interface AboutProps {
  id?: string
}

export default function About({ id = 'about' }: AboutProps) {
  return (
    <section
      id={id}
      className="relative z-20 min-h-screen w-full flex flex-col justify-center px-4 py-16 sm:px-12 lg:px-20 selection:bg-accent selection:text-black"
    >
      <div className="w-full max-w-4xl mx-auto">
        {/* Architectural Minimal Section Indicator */}
        <div className="flex items-center gap-3 font-sans text-xs uppercase tracking-[0.25em] mb-8 select-none">
          <span className="text-accent font-semibold">01</span>
          <span className="text-white/20">—</span>
          <span className="text-white/90 font-normal tracking-[0.25em]">ABOUT</span>
          <span className="flex-1 h-px bg-gradient-to-r from-white/15 via-white/5 to-transparent ml-2" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-10 items-start">

          {/* Photo: 3D Tilt Card */}
          <motion.div
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="sm:col-span-4 flex justify-start"
          >
            <ThreeDPhotoCard
              src={photoImg}
              alt="Krishnavyshak"
              className="w-20 sm:w-full max-w-[210px] aspect-[4/5]"
            />
          </motion.div>

          {/* Bio Column */}
          <motion.div
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="sm:col-span-8 flex flex-col space-y-4 text-left font-sans"
          >
            {/* Detailed Bio Paragraphs */}
            <div className="space-y-4 text-sm sm:text-base text-white/80 leading-relaxed sm:leading-loose font-light">
              <p>
                I am a Computer Science undergraduate and full-stack software developer based in India, building software from the ground up since 2017. What began with <TechBadge icon={SiPython} color="#3776AB" name="Python" /> has evolved into a multi-disciplinary practice spanning modern web platforms, cross-platform mobile apps, distributed backends, <TechBadge icon={SiFigma} color="#F24E1E" name="UI/UX Design" />, and low-level engineering. My primary tech stack centers on <TechBadge icon={SiTypescript} color="#3178C6" name="TypeScript" />, <TechBadge icon={SiPython} color="#3776AB" name="Python" />, <TechBadge icon={SiNextdotjs} color="#FFFFFF" name="Next.js" />, <TechBadge icon={SiReact} color="#61DAFB" name="React Native" />, <TechBadge icon={SiNodedotjs} color="#5FA04E" name="Node.js" />, and <TechBadge icon={SiSupabase} color="#3FCF8E" name="Supabase" />, driven by a passion for <TechBadge icon={SiLinux} color="#FCC624" name="Linux" /> systems and embedded <TechBadge icon={SiArduino} color="#00979D" name="Electronics" />.
              </p>
              <p>
                I take end-to-end ownership of the product lifecycle—architecting intuitive interfaces, modeling resilient database schemas, and engineering performant backend solutions from concept to deployment. Over the years, I have developed custom operational software for private enterprises, launched mobile applications with 1,000+ active users, and designed and authored my own custom programming language, <TechBadge icon={Terminal} color="var(--primary-accent)" name="Bird Script" />.
              </p>
            </div>

            {/* Minimal Clean Text Links */}
            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-white/10 text-xs sm:text-sm">
              <a
                href="https://github.com/Krishnavyshak"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-1.5 text-white/80 hover:text-accent transition-colors py-1 font-medium relative"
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
                className="group flex items-center gap-1.5 text-white/80 hover:text-accent transition-colors py-1 font-medium relative"
              >
                <span className="relative pb-0.5">
                  LinkedIn
                  <span className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[1.5px] bg-accent transition-all duration-300 ease-out" />
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href="mailto:contact@krishnavyshak.com"
                className="group flex items-center gap-1.5 text-white/80 hover:text-accent transition-colors py-1 font-medium relative"
              >
                <span className="relative pb-0.5">
                  contact@krishnavyshak.com
                  <span className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[1.5px] bg-accent transition-all duration-300 ease-out" />
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  )
}


