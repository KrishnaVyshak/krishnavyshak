const experiments = [
  {
    name: 'Hobby Programming Language',
    note: 'Custom lexer, parser, and interpreter written from scratch.',
  },
  {
    name: 'Game Development',
    note: 'Exploring game mechanics and rendering outside standard toolchains.',
  },
  {
    name: 'SaaS Products',
    note: 'End-to-end product experiments — from idea to deployed application.',
  },
  {
    name: 'New Technology Exploration',
    note: 'Continuous experimentation with emerging languages, frameworks, and patterns.',
  },
]

export default function Experiments() {
  return (
    <section
      id="experiments"
      className="px-6 md:px-12 py-24 max-w-5xl mx-auto"
      aria-label="Experiments and side projects"
    >
      <hr className="border-[#1e1e1e] mb-16" />

      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 md:gap-16">
        {/* Label column */}
        <div>
          <span className="text-xs text-[#555555] tracking-wider uppercase font-mono">
            Experiments
          </span>
        </div>

        {/* Content column */}
        <div className="space-y-0">
          {experiments.map((exp, i) => (
            <div
              key={i}
              data-cursor="hover"
              className="py-4 border-b border-[#1e1e1e] last:border-b-0 group cursor-default"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[#e8e6e1] text-sm font-medium group-hover:text-[#c9b99a] transition-colors duration-200">
                    {exp.name}
                  </p>
                  <p className="text-[#555555] text-sm mt-1 leading-relaxed">
                    {exp.note}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
