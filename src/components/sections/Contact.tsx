import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMotion } from '../../context/MotionContext'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const NIGHT_PATTERN = 'https://midnightdesign.studio/wp-content/uploads/2023/12/pt-greenbynight.jpg'

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const emailRef = useRef<HTMLAnchorElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const { motionEnabled } = useMotion()
  const reduced = useReducedMotion()

  const shouldAnimate = motionEnabled && !reduced

  useEffect(() => {
    if (!shouldAnimate) return

    const ctx = gsap.context(() => {
      // Parallax background
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      // Content fade up
      if (contentRef.current) {
        const children = contentRef.current.querySelectorAll<HTMLElement>('.contact-line')
        gsap.from(children, {
          y: 30,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 80%',
            once: true,
          },
        })
      }
    }, sectionRef)

    // Magnetic email — outside gsap.context since it's a persistent mousemove
    const emailEl = emailRef.current
    if (!emailEl) return () => ctx.revert()

    const onMouseMove = (e: MouseEvent) => {
      const rect = emailEl.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.sqrt(dx * dx + dy * dy)

      if (dist < 120) {
        const s = (120 - dist) / 120
        gsap.to(emailEl, { x: dx * s * 0.45, y: dy * s * 0.45, duration: 0.3, ease: 'power2.out' })
      } else {
        gsap.to(emailEl, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' })
      }
    }

    window.addEventListener('mousemove', onMouseMove)
    return () => {
      ctx.revert()
      window.removeEventListener('mousemove', onMouseMove)
      if (emailEl) gsap.set(emailEl, { clearProps: 'x,y' })
    }
  }, [shouldAnimate])

  return (
    <section ref={sectionRef} id="contact" className="relative py-32 px-8 overflow-hidden bg-midnight">
      {/* Parallax BG */}
      <div
        ref={bgRef}
        className="absolute inset-0 -top-16 -bottom-16 opacity-[0.08] will-transform"
        style={{
          backgroundImage: `url(${NIGHT_PATTERN})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Content */}
      <div ref={contentRef} className="relative z-10 max-w-xl mx-auto text-center">
        <h2 className="contact-line font-serif text-4xl md:text-5xl text-bg font-light mb-4">
          Get In Touch
        </h2>
        <p className="contact-line text-bg/50 text-xs tracking-[0.25em] uppercase mb-12">
          Patterns for fabric · wallpaper · home décor
        </p>

        <a
          ref={emailRef}
          href="mailto:tomomi.tanikawa@gmail.com"
          className="contact-line block font-serif text-2xl md:text-3xl text-earth hover:text-bg transition-colors duration-400 will-transform mb-10"
          data-cursor="expand"
        >
          tomomi.tanikawa@gmail.com
        </a>

        <div className="contact-line flex justify-center gap-10">
          <a
            href="https://www.instagram.com/midnightdesign.studio"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] tracking-[0.3em] uppercase text-bg/50 hover:text-bg transition-colors duration-300"
          >
            Instagram
          </a>
          <a
            href="https://www.spoonflower.com/profiles/midnight_design_studio"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] tracking-[0.3em] uppercase text-bg/50 hover:text-bg transition-colors duration-300"
          >
            Spoonflower
          </a>
        </div>
      </div>
    </section>
  )
}
