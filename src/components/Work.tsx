import { useState } from 'react'

type Project = {
  index: string
  name: string
  tags: string[]
  year: string
  description: string
  link?: string
}

const projects: Project[] = [
  {
    index: '01',
    name: 'Project Alpha',
    tags: ['Next.js', 'Supabase', 'TypeScript'],
    year: '2024',
    description:
      'A full-stack SaaS application with authentication, real-time data sync, and a custom dashboard. Built end-to-end as a solo project.',
  },
  {
    index: '02',
    name: 'Mobile App',
    tags: ['React Native', 'Node.js', 'SQL'],
    year: '2024',
    description:
      'Cross-platform mobile application with offline-first architecture, custom UI components, and REST API integration.',
  },
  {
    index: '03',
    name: 'Business Tool',
    tags: ['React', 'Python', 'PostgreSQL'],
    year: '2023',
    description:
      'Internal dashboard and workflow management tool for a small business, with custom reporting and real-time notifications.',
  },
  {
    index: '04',
    name: 'Developer Utility',
    tags: ['TypeScript', 'Node.js'],
    year: '2023',
    description:
      'A command-line tool and companion web interface that automates repetitive development tasks and generates boilerplate code.',
  },
]

function ProjectRow({ project }: { project: Project }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      data-cursor="expand"
      className="group border-b border-[#1e1e1e] last:border-b-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="py-5 grid grid-cols-[2rem_1fr_auto] md:grid-cols-[2rem_1fr_auto_auto] items-start gap-4">
        {/* Index */}
        <span className="text-xs font-mono text-[#555555] pt-[3px]">
          {project.index}
        </span>

        {/* Name + tags + description */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3 mb-1">
            <span className="text-[#e8e6e1] font-medium text-base group-hover:text-[#c9b99a] transition-colors duration-200">
              {project.name}
            </span>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-mono text-[#555555] tracking-wide"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Expandable description */}
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              hovered ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <p className="text-sm text-[#999999] leading-relaxed pt-1 pr-4">
              {project.description}
            </p>
          </div>
        </div>

        {/* Year — hidden on very small screens */}
        <span className="text-xs font-mono text-[#555555] hidden md:block pt-[3px] text-right">
          {project.year}
        </span>

        {/* Arrow */}
        <span
          className={`text-[#555555] pt-[2px] transition-all duration-200 shrink-0 ${
            hovered ? 'text-[#c9b99a] translate-x-1' : ''
          }`}
          aria-hidden="true"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2 7H12M12 7L7.5 2.5M12 7L7.5 11.5"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </div>
  )
}

export default function Work() {
  return (
    <section
      id="work"
      className="px-6 md:px-12 py-24 max-w-5xl mx-auto"
      aria-label="Selected work"
    >
      <hr className="border-[#1e1e1e] mb-16" />

      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 md:gap-16">
        {/* Label column */}
        <div className="shrink-0">
          <span className="text-xs text-[#555555] tracking-wider uppercase font-mono">
            Work
          </span>
        </div>

        {/* Projects list */}
        <div className="w-full">
          <div className="mb-8">
            <p className="text-[#555555] text-sm">
              Selected projects — placeholder entries. Update with real work.
            </p>
          </div>

          <div>
            {projects.map((project) => (
              <ProjectRow key={project.index} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
