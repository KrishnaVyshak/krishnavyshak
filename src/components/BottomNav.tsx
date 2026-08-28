import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

interface BottomNavProps {
  stage: number
  onNavigate: (stage: number) => void
}

const NAV_ITEMS = [
  { label: 'Home', index: 0 },
  { label: 'About', index: 2 },
  { label: 'Projects', index: 3 },
  { label: 'Contact', index: 4 },
]

export default function BottomNav({ stage, onNavigate }: BottomNavProps) {
  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.4, duration: 0.8 }}
      aria-label="Page navigation"
      className="fixed bottom-7 left-1/2 -translate-x-1/2 z-50 hidden md:flex items-center gap-3 select-none"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = stage === item.index
        return (
          <button
            key={item.index}
            id={`bottom-nav-${item.label.toLowerCase()}`}
            onClick={() => onNavigate(item.index)}
            aria-label={item.label}
            aria-current={isActive ? 'page' : undefined}
            className="group flex items-center gap-2 px-1 py-2 transition-opacity duration-300"
            style={{ opacity: isActive ? 1 : 0.3 }}
          >
            <motion.span
              animate={{ scale: isActive ? 1 : 0.7 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              className="block rounded-full shrink-0"
              style={{
                width: isActive ? 5 : 4,
                height: isActive ? 5 : 4,
                backgroundColor: isActive ? 'var(--primary-accent)' : '#ffffff',
                boxShadow: isActive ? '0 0 7px var(--primary-accent)' : 'none',
              }}
            />
            <span
              className="font-sans text-[10px] tracking-[0.18em] uppercase font-medium transition-colors duration-300"
              style={{ color: isActive ? 'var(--primary-accent)' : '#ffffff' }}
            >
              {item.label}
            </span>
          </button>
        )
      })}

      {/* Resume Link */}
      <a
        href="/krishnavyshak-resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-1.5 px-1 py-2 opacity-30 hover:opacity-100 transition-opacity duration-300"
        id="bottom-nav-resume"
      >
        <ArrowUpRight
          className="w-3.5 h-3.5 text-white group-hover:text-accent transition-all duration-300 shrink-0 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
        <span
          className="font-sans text-[10px] tracking-[0.18em] uppercase font-medium text-white group-hover:text-accent transition-colors duration-300"
        >
          Resume
        </span>
      </a>
    </motion.nav>
  )
}

