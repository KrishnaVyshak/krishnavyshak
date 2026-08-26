import React from 'react'
import profileImg from '../assets/Krishnavyshak-removebg-preview.png'

const corner = (pos: React.CSSProperties): React.CSSProperties => ({
  position: 'absolute',
  width: 8,
  height: 8,
  background: '#c9b99a',
  zIndex: 3,
  ...pos,
})

export default function About() {
  return (
    <section
      id="about"
      className="px-6 md:px-12 py-24 max-w-5xl mx-auto"
      aria-label="About"
    >
      <hr className="border-[#1e1e1e] mb-16" />

      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 md:gap-16">
        {/* Label column: tag + portrait */}
        <div className="flex flex-col gap-8">
          <span className="text-xs text-[#555555] tracking-wider uppercase font-mono">
            About
          </span>

          {/* Portrait — framed with dashed border + corner accents */}
          <div style={{ position: 'relative', width: '160px', height: '220px', border: '1.5px dashed rgba(201,185,154,0.35)', background: 'transparent', clipPath: 'inset(-600px -4px -4px -4px)' }}>
            <span style={corner({ top: -4, left: -4 })} />
            <span style={corner({ top: -4, right: -4 })} />
            <span style={corner({ bottom: -4, left: -4 })} />
            <span style={corner({ bottom: -4, right: -4 })} />
            <img
              src={profileImg}
              alt="Krishnavyshak — Full-Stack Developer from Kerala"
              draggable={false}
              style={{
                position: 'absolute',
                bottom: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                height: '120%',
                width: '100%',
                objectFit: 'cover',
                objectPosition: 'top center',
                filter: 'grayscale(1)',
                zIndex: 2,
              }}
            />
          </div>
        </div>

        {/* Content column: bio text only */}
        <div>

          {/* Bio text */}
          <div className="space-y-6 flex-1">
            <p className="text-[#e8e6e1] text-lg leading-[1.75] max-w-2xl">
              I'm a self-taught developer who started programming in 2018 and
              never stopped. What began as curiosity grew into a disciplined
              practice spanning web development, mobile apps, UI/UX design,
              backend systems, and product thinking.
            </p>

            <p className="text-[#999999] leading-[1.75] max-w-2xl">
              I care about software that feels intentional — products that are
              fast, look considered, and solve something real. My stack covers
              the full range: from designing interfaces and structuring databases
              to building APIs and deploying applications. I'm comfortable
              wherever the problem takes me.
            </p>

            <p className="text-[#999999] leading-[1.75] max-w-2xl">
              I also push beyond typical projects. I've built a hobby programming
              language, explored game development, built SaaS-style tools, and
              consistently experiment with new approaches. The goal is always to
              understand the craft more deeply.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}
