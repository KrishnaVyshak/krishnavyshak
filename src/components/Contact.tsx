const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/krishnavyshak',
    ariaLabel: 'GitHub profile',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/krishnavyshak',
    ariaLabel: 'LinkedIn profile',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'X',
    href: 'https://x.com/krishnavyshak',
    ariaLabel: 'X (Twitter) profile',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
]

export default function Contact() {
  return (
    <section
      id="contact"
      className="px-6 md:px-12 pt-24 pb-16 max-w-5xl mx-auto"
      aria-label="Contact"
    >
      <hr className="border-[#1e1e1e] mb-16" />

      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 md:gap-16 mb-24">
        {/* Label column */}
        <div>
          <span className="text-xs text-[#555555] tracking-wider uppercase font-mono">
            Contact
          </span>
        </div>

        {/* Content column */}
        <div className="space-y-6">
          <p className="text-[#999999] leading-relaxed max-w-md">
            If you have a project in mind, want to collaborate, or just want
            to talk about something interesting — reach out.
          </p>

          <a
            href="mailto:hello@krishnavyshak.dev"
            id="contact-email-link"
            data-cursor="link"
            className="group inline-flex items-center gap-2 text-[#e8e6e1] text-lg font-medium hover:text-[#c9b99a] transition-colors duration-200"
            aria-label="Send email to Krishnavyshak"
          >
            hello@krishnavyshak.dev
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
              aria-hidden="true"
            >
              <path
                d="M3 13L13 3M13 3H6M13 3V10"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <div className="flex items-center gap-6 pt-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                id={`contact-${social.label.toLowerCase()}-link`}
                data-cursor="link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.ariaLabel}
                className="text-[#555555] hover:text-[#e8e6e1] transition-colors duration-200"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Footer line */}
      <div className="border-t border-[#1e1e1e] pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <span className="text-xs font-mono text-[#555555]">
          Krishnavyshak — {new Date().getFullYear()}
        </span>
        <span className="text-xs font-mono text-[#333333]">
          Built with React + Tailwind
        </span>
      </div>
    </section>
  )
}
