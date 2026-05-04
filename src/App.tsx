import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ReactLenis, useLenis } from 'lenis/react'
import { useMotion } from './context/MotionContext'
import { Cursor } from './components/Cursor'
import { Nav } from './components/Nav'
import { BeforeAfterToggle } from './components/BeforeAfterToggle'
import { Hero } from './components/sections/Hero'
import { LatestAddition } from './components/sections/LatestAddition'
import { Gallery } from './components/sections/Gallery'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'

gsap.registerPlugin(ScrollTrigger)

function ScrollTriggerSync() {
  useLenis(() => {
    ScrollTrigger.update()
  })
  return null
}

function Sections() {
  const { motionEnabled } = useMotion()
  // Key change forces remount of all sections when toggling,
  // which cleanly resets all GSAP-modified DOM state.
  const key = motionEnabled ? 'motion' : 'static'

  return (
    <main key={key}>
      <Hero />
      <LatestAddition />
      <Gallery />
      <About />
      <Contact />
    </main>
  )
}

export function App() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    ScrollTrigger.refresh()
  }, [])

  return (
    <ReactLenis
      root
      options={{ duration: 1.2, smoothWheel: true, touchMultiplier: 2 }}
    >
      <ScrollTriggerSync />
      <Cursor />
      <Nav />
      <BeforeAfterToggle />
      <Sections />
      <footer className="bg-midnight text-bg/30 text-[10px] tracking-[0.25em] uppercase text-center py-6">
        © 2024 Midnight Design Studio · Tomomi Tanikawa · Brooklyn, NY
      </footer>
    </ReactLenis>
  )
}

export default App
