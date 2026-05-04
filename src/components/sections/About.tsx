import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const PROFILE = 'https://midnightdesign.studio/wp-content/uploads/2023/01/img_0894.jpg'

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return

    const ctx = gsap.context(() => {
      if (imgRef.current) {
        gsap.from(imgRef.current, {
          x: -40,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        })
      }

      const lines = textRef.current?.querySelectorAll<HTMLElement>('.bio-line')
      if (lines?.length) {
        gsap.from(lines, {
          y: 36,
          opacity: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 75%',
            once: true,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={sectionRef} id="about" className="py-24 px-8 bg-bg">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl text-ink mb-16 text-center font-light">
          About
        </h2>

        <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-center">
          <div ref={imgRef} className="flex-shrink-0 will-transform">
            <img
              src={PROFILE}
              alt="Tomomi Tanikawa"
              className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full"
              style={{ objectPosition: 'center top' }}
            />
          </div>

          <div ref={textRef} className="max-w-lg space-y-5">
            <p className="bio-line font-sans text-ink-soft text-sm leading-relaxed">
              Originally from Japan, Tomomi Tanikawa loves creating patterns using paper cutouts or her drawings of observation.
            </p>
            <p className="bio-line font-sans text-ink-soft text-sm leading-relaxed">
              She has studied art history and worked in various arts roles before finding her niche in surface pattern design. She holds a Master's in Illustration from the School of Visual Arts and has resided in Brooklyn, New York for 20 years.
            </p>
            <p className="bio-line font-sans text-ink-soft text-sm leading-relaxed">
              Her brand name{' '}
              <span
                className="font-medium"
                style={{
                  color: '#6B5B95',
                  textShadow: '0 0 14px rgba(107,91,149,0.45)',
                }}
              >
                Midnight Design Studio
              </span>{' '}
              comes from the fact that Tomomi works on her design around midnight, after her kids go to sleep.
            </p>

            <div className="bio-line flex gap-6 pt-2">
              <a
                href="https://www.instagram.com/midnightdesign.studio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] tracking-[0.25em] uppercase text-ink-soft border-b border-ink-soft/30 pb-0.5 hover:text-botanical hover:border-botanical transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://www.spoonflower.com/profiles/midnight_design_studio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] tracking-[0.25em] uppercase text-ink-soft border-b border-ink-soft/30 pb-0.5 hover:text-botanical hover:border-botanical transition-colors"
              >
                Spoonflower
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
