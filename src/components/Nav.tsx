import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMotion } from '../context/MotionContext'

gsap.registerPlugin(ScrollTrigger)

const LOGO_ICON = 'https://midnightdesign.studio/wp-content/uploads/2023/01/cropped-mds-logo-only.png'

export function Nav() {
  const navRef = useRef<HTMLElement>(null)
  const { motionEnabled } = useMotion()

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    if (!motionEnabled) {
      gsap.set(nav, { backgroundColor: 'rgba(28,28,46,0.92)', backdropFilter: 'blur(8px)' })
      return () => { gsap.set(nav, { clearProps: 'all' }) }
    }

    gsap.set(nav, { backgroundColor: 'transparent', backdropFilter: 'blur(0px)' })

    const trigger = ScrollTrigger.create({
      start: 'top+=60 top',
      onEnter: () => gsap.to(nav, {
        backgroundColor: 'rgba(28,28,46,0.92)',
        backdropFilter: 'blur(10px)',
        duration: 0.5,
        ease: 'power2.out',
      }),
      onLeaveBack: () => gsap.to(nav, {
        backgroundColor: 'transparent',
        backdropFilter: 'blur(0px)',
        duration: 0.5,
        ease: 'power2.out',
      }),
    })

    return () => {
      trigger.kill()
      gsap.set(nav, { clearProps: 'all' })
    }
  }, [motionEnabled])

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4"
    >
      <a href="#home" className="flex items-center gap-3 group">
        <img
          src={LOGO_ICON}
          alt="MDS"
          className="w-8 h-8 object-contain opacity-90"
        />
        <span className="font-serif text-base text-bg hidden sm:block tracking-wide">
          Midnight Design Studio
        </span>
      </a>

      <ul className="flex gap-8">
        {[
          { label: 'Work', href: '#latest' },
          { label: 'About', href: '#about' },
          { label: 'Contact', href: '#contact' },
        ].map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              className="relative text-xs tracking-[0.2em] uppercase font-light text-bg/80 hover:text-bg transition-colors duration-200 group"
            >
              {label}
              <span className="absolute -bottom-0.5 left-0 h-px bg-bg/60 w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
