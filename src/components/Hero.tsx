import React, { useEffect, useState } from 'react'

/* ─── Animation helpers ─────────────────────────────────────────── */

type RevealStyle = React.CSSProperties

/**
 * Clip-path wipe: reveals each element by expanding a rect from the
 * bottom up. Gives a typographic "stamp" feel rather than a fade-slide.
 */
function useReveal(delay: number, ready: boolean): RevealStyle {
  return {
    clipPath: ready
      ? 'inset(0% 0% 0% 0%)'
      : 'inset(100% 0% 0% 0%)',
    transition: `clip-path 0.9s cubic-bezier(0.76, 0, 0.24, 1) ${delay}ms`,
    willChange: 'clip-path',
  }
}

/**
 * Fade-in with a very slight upward nudge — used sparingly for
 * secondary elements so the clip reveals don't compete.
 */
function useFade(delay: number, ready: boolean): RevealStyle {
  return {
    opacity: ready ? 1 : 0,
    transform: ready ? 'translateY(0)' : 'translateY(6px)',
    transition: `opacity 1.1s ease ${delay}ms, transform 1.1s ease ${delay}ms`,
  }
}

/* ─── Component ────────────────────────────────────────────────── */

export default function Hero() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // Two rAF frames ensure paint has happened before we trigger CSS.
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => setReady(true))
    )
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <section
      id="hero"
      aria-label="Introduction"
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >

      {/* ── Accessible heading (screen readers only) ── */}
      <h1 className="sr-only">Krishnavyshak — Full-Stack Developer</h1>

      {/* ── Main content: centred vertically ── */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '8rem 3.5rem 2rem',
        }}
      >

        {/* Status pill */}
        <div style={{ overflow: 'hidden', marginBottom: '2.5rem' }}>
          <p style={useReveal(0, ready)}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '9px',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: '#444',
              }}
            >
              {/* Breathing dot */}
              <span
                style={{
                  width: '5px',
                  height: '5px',
                  borderRadius: '50%',
                  background: '#c9b99a',
                  display: 'inline-block',
                  animation: 'heroPulse 3s ease-in-out infinite',
                }}
              />
              Available for projects
            </span>
          </p>
        </div>

        {/* Role line */}
        <div style={{ overflow: 'hidden', marginBottom: '1rem' }}>
          <p
            style={{
              ...useReveal(80, ready),
              fontFamily: 'var(--font-mono)',
              fontSize: 'clamp(0.65rem, 1vw, 0.75rem)',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#363636',
            }}
          >
            Full-Stack Developer · Kerala, India
          </p>
        </div>

        {/* One-liner / elevator pitch — the centrepiece of the hero */}
        <div style={{ overflow: 'hidden', marginBottom: '3rem' }}>
          <p
            style={{
              ...useReveal(180, ready),
              fontSize: 'clamp(1.55rem, 4.2vw, 2.6rem)',
              fontWeight: 500,
              letterSpacing: '-0.025em',
              lineHeight: 1.2,
              color: '#e8e6e1',
              maxWidth: '680px',
            }}
          >
            I build things for the web —<br />
            <span style={{ color: '#555' }}>
              carefully considered, obsessively refined.
            </span>
          </p>
        </div>

        {/* CTAs */}
        <div style={{ ...useFade(520, ready), display: 'flex', gap: '2.5rem' }}>
          {(['#work', 'Work'] as const) && null /* TS trick — use map below */}
          {[['#work', 'Work'], ['#contact', 'Contact']] .map(([href, label]) => (
            <a
              key={href}
              href={href}
              data-cursor="hover"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#4a4a4a',
                transition: 'color 0.25s ease',
                position: 'relative',
              }}
              className="hero-cta"
            >
              {label} ↗
            </a>
          ))}
        </div>
      </div>

      {/* ── Large typographic name — horizontal scan reveal ── */}
      <div
        aria-hidden="true"
        style={{
          overflow: 'hidden',
          borderTop: '1px solid #161616',
        }}
      >
        <div
          style={{
            fontSize: '13.5vw',
            fontWeight: 600,
            letterSpacing: '-0.045em',
            lineHeight: 0.82,
            color: '#e8e6e1',
            paddingLeft: '0.04em',
            paddingBottom: '0.06em',
            whiteSpace: 'nowrap',
            userSelect: 'none',
            /* Horizontal left→right clip reveal — unique feel */
            clipPath: ready ? 'inset(0% 0% 0% 0%)' : 'inset(0% 100% 0% 0%)',
            transition: 'clip-path 1.4s cubic-bezier(0.76, 0, 0.24, 1) 300ms',
            willChange: 'clip-path',
          }}
        >
          Krishnavyshak
          <span style={{ color: '#c9b99a', fontWeight: 300 }}>.</span>
        </div>
      </div>

      {/* ── Left-edge vertical label ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '12px',
          top: '50%',
          writingMode: 'vertical-rl',
          textOrientation: 'mixed',
          transform: 'translateY(-50%) rotate(180deg)',
          fontFamily: 'var(--font-mono)',
          fontSize: '7.5px',
          letterSpacing: '0.28em',
          color: '#1e1e1e',
          ...useFade(1000, ready),
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        KRISHNAVYSHAK · 2025 · KL/IN
      </div>

      {/* ── Keyframes injected once ── */}
      <style>{`
        @keyframes heroPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.35; transform: scale(0.7); }
        }
        .hero-cta:hover { color: #e8e6e1 !important; }
        .hero-cta::after {
          content: '';
          position: absolute;
          left: 0; bottom: -2px;
          width: 0; height: 1px;
          background: #c9b99a;
          transition: width 0.35s cubic-bezier(0.76, 0, 0.24, 1);
        }
        .hero-cta:hover::after { width: 100%; }
      `}</style>

    </section>
  )
}
