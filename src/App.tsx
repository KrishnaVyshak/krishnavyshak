import { useEffect, useState } from 'react'
import './index.css'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Stack from './components/Stack'
import Work from './components/Work'
import Experiments from './components/Experiments'
import Contact from './components/Contact'
import Cursor from './components/Cursor'

function useHasPointer() {
  const [hasPointer, setHasPointer] = useState(false)
  useEffect(() => {
    setHasPointer(window.matchMedia('(pointer: fine)').matches)
  }, [])
  return hasPointer
}

function App() {
  const hasPointer = useHasPointer()

  return (
    <div className="relative">
      {hasPointer && <Cursor />}
      <Nav />
      <main>
        <Hero />
        <About />
        <Stack />
        <Work />
        <Experiments />
        <Contact />
      </main>
    </div>
  )
}

export default App
