import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useMotion } from '../context/MotionContext'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const { motionEnabled } = useMotion()
  const reduced = useReducedMotion()

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor || !motionEnabled || reduced) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    gsap.set(cursor, { xPercent: -50, yPercent: -50, x: -100, y: -100 })

    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3.out' })
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3.out' })

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX)
      yTo(e.clientY)
    }

    const onOver = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor], a, button')
      if (!t) return
      if (t.dataset.cursor === 'view') {
        gsap.to(cursor, { scale: 4, duration: 0.3, ease: 'power2.out' })
        if (labelRef.current) gsap.to(labelRef.current, { opacity: 1, duration: 0.2 })
      } else {
        gsap.to(cursor, { scale: 2, duration: 0.3, ease: 'power2.out' })
      }
    }

    const onOut = () => {
      gsap.to(cursor, { scale: 1, duration: 0.4, ease: 'power2.out' })
      if (labelRef.current) gsap.to(labelRef.current, { opacity: 0, duration: 0.15 })
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
    }
  }, [motionEnabled, reduced])

  if (reduced) return null

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 z-[9999] pointer-events-none hidden md:flex items-center justify-center rounded-full border border-ink/30 bg-bg/10"
      style={{ width: 40, height: 40, backdropFilter: 'blur(2px)' }}
    >
      <span
        ref={labelRef}
        className="text-[7px] font-medium tracking-[0.2em] text-ink uppercase opacity-0"
      >
        VIEW
      </span>
    </div>
  )
}
