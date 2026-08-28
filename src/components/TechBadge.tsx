import React from 'react'
import { ArrowUpRight } from 'lucide-react'

interface TechBadgeProps {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>
  color: string
  name: string
  url?: string
}

const TECH_URLS: Record<string, string> = {
  'Python': 'https://www.python.org',
  'TypeScript': 'https://www.typescriptlang.org',
  'Next.js': 'https://nextjs.org',
  'React Native': 'https://reactnative.dev',
  'Node.js': 'https://nodejs.org',
  'Supabase': 'https://supabase.com',
  'UI/UX Design': 'https://www.figma.com',
  'Linux': 'https://www.linux.org',
  'Electronics': 'https://www.arduino.cc',
  'Bird Script': 'https://github.com/Krishnavyshak/bird-script',
}

export default function TechBadge({ icon: Icon, color, name, url }: TechBadgeProps) {
  const targetUrl = url || TECH_URLS[name]

  const children = (
    <>
      <span className="relative inline-block w-3.5 h-3.5 sm:w-[15px] sm:h-[15px] shrink-0 align-[-0.18em] mr-1 overflow-hidden">
        <Icon
          className="absolute inset-0 w-full h-full transition-all duration-300 ease-out transform group-hover:opacity-0 group-hover:scale-50 group-hover:-translate-y-1 group-hover:translate-x-1"
          style={{ color }}
        />
        <ArrowUpRight
          className="absolute inset-0 w-full h-full transition-all duration-300 ease-out transform opacity-0 scale-50 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-0 group-hover:translate-y-0"
          style={{ color }}
        />
      </span>
      <span className="relative inline text-white/95 font-medium text-xs sm:text-sm">
        {name}
        <span className="absolute -bottom-0.5 left-0 w-0 group-hover:w-full h-[1.5px] bg-accent transition-all duration-300 ease-out" />
      </span>
    </>
  )

  const className = "group inline cursor-pointer mx-0.5 relative select-none whitespace-nowrap"

  if (targetUrl) {
    return (
      <a
        href={targetUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className={className}
      >
        {children}
      </a>
    )
  }

  return (
    <span className={className}>
      {children}
    </span>
  )
}
