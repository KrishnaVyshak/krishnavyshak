import { useEffect, useRef } from 'react'

export default function NoiseCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let timeoutId: ReturnType<typeof setTimeout>

    // 1:1 screen resolution for fine micro-grain
    const updateSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    updateSize()
    window.addEventListener('resize', updateSize)

    const renderNoise = () => {
      const w = canvas.width
      const h = canvas.height
      if (w === 0 || h === 0) return

      const imgData = ctx.createImageData(w, h)
      const buffer = new Uint32Array(imgData.data.buffer)
      const totalPixels = buffer.length

      for (let i = 0; i < totalPixels; i++) {
        if (Math.random() < 0.28) {
          // Mid-grey centered noise values (128 +- 45) for true overlay film grain blending
          const noiseVal = Math.min(255, Math.max(0, 128 + Math.floor((Math.random() - 0.5) * 90)))
          const alpha = Math.floor(Math.random() * 45) + 25
          // ABGR byte order for 32-bit canvas buffer
          buffer[i] = (alpha << 24) | (noiseVal << 16) | (noiseVal << 8) | noiseVal
        }
      }

      ctx.putImageData(imgData, 0, 0)

      // 20fps frame loop
      timeoutId = setTimeout(() => {
        animationFrameId = requestAnimationFrame(renderNoise)
      }, 50)
    }

    renderNoise()

    return () => {
      window.removeEventListener('resize', updateSize)
      clearTimeout(timeoutId)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 h-full w-full z-15 pointer-events-none opacity-45 mix-blend-overlay"
    />
  )
}
