import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useMotion } from '../../context/MotionContext'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const HERO_BG = 'https://midnightdesign.studio/wp-content/uploads/2022/12/senecio_herreianus_forspoonflower-1.jpg'
const LOGO = 'https://midnightdesign.studio/wp-content/uploads/2023/02/mds-logo-without-tomomi.png'

export function Hero() {
  const bgRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLImageElement>(null)
  const bylineRef = useRef<HTMLParagraphElement>(null)
  const arrowRef = useRef<HTMLDivElement>(null)
  const { motionEnabled } = useMotion()
  const reduced = useReducedMotion()

  const shouldAnimate = motionEnabled && !reduced

  useEffect(() => {
    if (!shouldAnimate) return

    const ctx = gsap.context(() => {
      // Ken Burns
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          scale: 1.06,
          duration: 22,
          ease: 'none',
          repeat: -1,
          yoyo: true,
        })
      }

      // Logo entrance
      if (logoRef.current) {
        gsap.from(logoRef.current, {
          y: 40,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',
          delay: 0.2,
        })
      }

      // Byline — split text character stagger
      const byline = bylineRef.current
      if (byline) {
        const text = byline.textContent || ''
        byline.innerHTML = text
          .split('')
          .map(c => `<span class="char" style="display:inline-block">${c === ' ' ? '&nbsp;' : c}</span>`)
          .join('')

        gsap.from(byline.querySelectorAll('.char'), {
          y: 30,
          opacity: 0,
          duration: 0.7,
          stagger: 0.035,
          ease: 'power3.out',
          delay: 0.9,
        })
      }

      // Scroll arrow
      if (arrowRef.current) {
        gsap.from(arrowRef.current, { opacity: 0, y: -10, duration: 0.8, delay: 2.2 })
        gsap.to(arrowRef.current, {
          y: 8,
          duration: 1.1,
          ease: 'power1.inOut',
          repeat: -1,
          yoyo: true,
          delay: 2.4,
        })
      }
    })

    return () => ctx.revert()
  }, [shouldAnimate])

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 origin-center will-transform"
      >
        <img
          src={HERO_BG}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-midnight/50 via-midnight/20 to-midnight/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-8 text-center">
        <img
          ref={logoRef}
          src={LOGO}
          alt="Midnight Design Studio"
          className="w-56 md:w-72 lg:w-80 object-contain mb-6 will-transform"
        />
        <p
          ref={bylineRef}
          className="font-sans text-xs md:text-sm tracking-[0.45em] uppercase text-bg/70"
        >
          by Tomomi Tanikawa
        </p>
      </div>

      {/* Scroll indicator */}
      <div
        ref={arrowRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-bg/50 will-transform"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <line x1="12" y1="5" x2="12" y2="19" />
          <polyline points="5 12 12 19 19 12" />
        </svg>
      </div>
    </section>
  )
}
