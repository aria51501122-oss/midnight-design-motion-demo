import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ReactLenis, useLenis } from 'lenis/react'
import { Cursor } from './components/Cursor'
import { Nav } from './components/Nav'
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

export function App() {
  useEffect(() => {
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
      <main>
        <Hero />
        <LatestAddition />
        <Gallery />
        <About />
        <Contact />
      </main>
      <footer className="bg-midnight text-bg/30 text-[10px] tracking-[0.25em] uppercase text-center py-6">
        © 2024 Midnight Design Studio · Tomomi Tanikawa · Brooklyn, NY
      </footer>
    </ReactLenis>
  )
}

export default App
