import { useRef, useEffect, useState } from 'react'
import './index.css'
import bgVideo from './assets/background.mp4'
import NoiseCanvas from './NoiseCanvas'
import Preloader from './components/Preloader'
import Hero from './components/Hero'
import MainContent from './components/MainContent'
import CustomCursor from './components/CustomCursor'

function getColorForTime(t: number): string {
  const keyframes = [
    { time: 0, color: { r: 255, g: 255, b: 255 } }, // #ffffff
    { time: 5, color: { r: 255, g: 255, b: 255 } }, // #ffffff
    { time: 7, color: { r: 226, g: 209, b: 179 } }, // #e2d1b3
    { time: 11, color: { r: 226, g: 209, b: 179 } }, // #e2d1b3
    { time: 13, color: { r: 158, g: 181, b: 222 } }, // #9eb5de
    { time: 19, color: { r: 158, g: 181, b: 222 } }, // #9eb5de
    { time: 21, color: { r: 226, g: 209, b: 179 } }, // #e2d1b3
    { time: 24, color: { r: 226, g: 209, b: 179 } }, // #e2d1b3
    { time: 26, color: { r: 255, g: 255, b: 255 } }, // #ffffff
    { time: 30.5, color: { r: 255, g: 255, b: 255 } }, // #ffffff
  ]

  if (t <= keyframes[0].time) {
    const c = keyframes[0].color
    return `rgb(${c.r}, ${c.g}, ${c.b})`
  }
  if (t >= keyframes[keyframes.length - 1].time) {
    const c = keyframes[keyframes.length - 1].color
    return `rgb(${c.r}, ${c.g}, ${c.b})`
  }

  for (let i = 0; i < keyframes.length - 1; i++) {
    const k1 = keyframes[i]
    const k2 = keyframes[i + 1]
    if (t >= k1.time && t <= k2.time) {
      const ratio = (t - k1.time) / (k2.time - k1.time)
      const r = Math.round(k1.color.r + (k2.color.r - k1.color.r) * ratio)
      const g = Math.round(k1.color.g + (k2.color.g - k1.color.g) * ratio)
      const b = Math.round(k1.color.b + (k2.color.b - k1.color.b) * ratio)
      return `rgb(${r}, ${g}, ${b})`
    }
  }

  return 'rgb(255, 255, 255)'
}

const INTRO_SEEN_KEY = 'introSeen'

// Dev-only: set VITE_ALWAYS_SHOW_PRELOADER=true in .env.development to replay the
// preloader on every load. Ignored in production builds.
const ALWAYS_SHOW_PRELOADER =
  import.meta.env.DEV && import.meta.env.VITE_ALWAYS_SHOW_PRELOADER === 'true'

function hasSeenIntro(): boolean {
  try {
    return localStorage.getItem(INTRO_SEEN_KEY) === '1'
  } catch {
    return false
  }
}

export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null)
  // Only show the intro on the first visit from this device
  const [isLoading, setIsLoading] = useState(() => ALWAYS_SHOW_PRELOADER || !hasSeenIntro())
  const [showHero, setShowHero] = useState(() => !ALWAYS_SHOW_PRELOADER && hasSeenIntro())
  // Captured once on mount so the skip link only appears from the second load onwards
  const [isReturningVisitor] = useState(() => hasSeenIntro())
  const [showMain, setShowMain] = useState(false)
  const CONSTANT_SPEED = 0.65

  const applySpeed = () => {
    if (videoRef.current) {
      videoRef.current.playbackRate = CONSTANT_SPEED
    }
  }

  useEffect(() => {
    applySpeed()

    let animationFrameId: number
    const updateColor = () => {
      if (videoRef.current) {
        const t = videoRef.current.currentTime
        const color = getColorForTime(t)
        document.documentElement.style.setProperty('--primary-accent', color)
      }
      animationFrameId = requestAnimationFrame(updateColor)
    }

    animationFrameId = requestAnimationFrame(updateColor)
    return () => {
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  const handlePreloaderComplete = () => {
    try {
      localStorage.setItem(INTRO_SEEN_KEY, '1')
    } catch {
      // Storage unavailable (private mode etc.) — intro will just show again next time
    }
    setIsLoading(false)
    setShowHero(true)
  }

  const handleReplayIntro = () => {
    setShowHero(false)
    setIsLoading(true)
  }

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black text-white font-sans selection:bg-accent selection:text-black">
      {/* Background Video - slightly blurred with constant 0.65 speed */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        onPlay={applySpeed}
        onLoadedData={applySpeed}
        onLoadedMetadata={applySpeed}
        style={{
          willChange: 'transform, filter',
          transform: 'translate3d(0, 0, 0) scale(1.04)',
        }}
        className="fixed inset-0 h-full w-full object-cover z-0 opacity-85 blur-[5px] transition-opacity duration-1000 pointer-events-none"
      >
        <source src={bgVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Blended 35mm Animated Film Grain Overlay */}
      <NoiseCanvas />

      {/* CSS Keyframe Flickering Film Grain Overlay */}
      <div className="animate-grain z-16 pointer-events-none" />

      {/* Cinematic Dark Overlay Gradients for Vignette */}
      <div className="fixed inset-0 z-10 bg-gradient-to-t from-black/85 via-black/30 to-black/75 pointer-events-none" />

      {/* Logo stroke-draw Preloader Overlay */}
      {isLoading && (
        <Preloader onComplete={handlePreloaderComplete} />
      )}

      {/* Single 100vh Multi-Stage Interactive Canvas */}
      {showHero && !showMain && (
        <Hero
          onReplayIntro={handleReplayIntro}
          onSkipToMain={isReturningVisitor ? () => setShowMain(true) : undefined}
        />
      )}

      {showMain && (
        <MainContent onBack={() => setShowMain(false)} />
      )}

      {/* Custom Cursor placed at bottom of DOM tree so mix-blend-mode blends with all elements underneath */}
      <CustomCursor />
    </div>
  )
}



