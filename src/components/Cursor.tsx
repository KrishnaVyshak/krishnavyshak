import { useEffect, useRef, useState } from 'react'

type CursorVariant = 'default' | 'link' | 'expand' | 'hover'

const SIZE: Record<CursorVariant, number> = {
  default: 7,
  link: 11,
  expand: 13,
  hover: 10,
}

const COLOR: Record<CursorVariant, string> = {
  default: '#e8e6e1',
  link: '#c9b99a',
  expand: '#c9b99a',
  hover: '#c9b99a',
}

export default function Cursor() {
  const squareRef = useRef<HTMLDivElement>(null)
  const mouse = useRef({ x: -200, y: -200 })
  const raf = useRef<number | undefined>(undefined)

  const [variant, setVariant] = useState<CursorVariant>('default')
  const [pressing, setPressing] = useState(false)

  const variantRef = useRef<CursorVariant>('default')
  variantRef.current = variant

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }
    }

    const onOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor]')
      if (el) {
        setVariant((el.dataset.cursor as CursorVariant) ?? 'hover')
      }
    }

    const onOut = (e: MouseEvent) => {
      const from = e.target as HTMLElement
      const to = e.relatedTarget as HTMLElement | null
      if (from.closest('[data-cursor]') && !to?.closest('[data-cursor]')) {
        setVariant('default')
      }
    }

    const onDown = () => setPressing(true)
    const onUp = () => setPressing(false)

    document.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver, { passive: true })
    document.addEventListener('mouseout', onOut, { passive: true })
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup', onUp)

    const animate = () => {
      if (squareRef.current) {
        squareRef.current.style.transform = `translate(${mouse.current.x}px, ${mouse.current.y}px) translate(-50%, -50%)`
      }
      raf.current = requestAnimationFrame(animate)
    }

    raf.current = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup', onUp)
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [])

  const size = SIZE[variant]
  const color = COLOR[variant]

  return (
    <div
      ref={squareRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[99999] pointer-events-none"
      style={{ willChange: 'transform' }}
    >
      <div
        style={{
          width: pressing ? size * 0.7 + 'px' : size + 'px',
          height: pressing ? size * 0.7 + 'px' : size + 'px',
          backgroundColor: color,
          opacity: pressing ? 0.7 : 1,
          transition: 'width 0.2s ease, height 0.2s ease, background-color 0.2s ease, opacity 0.15s ease',
        }}
      />
    </div>
  )
}
