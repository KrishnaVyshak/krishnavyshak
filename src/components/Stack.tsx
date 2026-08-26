const stackGroups = [
  {
    category: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'Kotlin'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'React Native'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'SQL', 'Supabase'],
  },
  {
    category: 'Craft',
    items: ['UI/UX Design', 'System Design', 'Product Development'],
  },
]

export default function Stack() {
  return (
    <section
      id="stack"
      className="px-6 md:px-12 py-24 max-w-5xl mx-auto"
      aria-label="Technology stack"
    >
      <hr className="border-[#1e1e1e] mb-16" />

      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 md:gap-16">
        {/* Label column */}
        <div>
          <span className="text-xs text-[#555555] tracking-wider uppercase font-mono">
            Stack
          </span>
        </div>

        {/* Content column */}
        <div className="space-y-8">
          {stackGroups.map((group) => (
            <div key={group.category} className="flex flex-wrap items-baseline gap-3">
              <span className="text-xs text-[#555555] font-mono tracking-wider uppercase w-full mb-1">
                {group.category}
              </span>
              {group.items.map((item) => (
                <span
                  key={item}
                  data-cursor="hover"
                  className="text-sm text-[#999999] border border-[#1e1e1e] rounded-sm px-3 py-1 hover:border-[#555555] hover:text-[#e8e6e1] transition-all duration-200"
                >
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
