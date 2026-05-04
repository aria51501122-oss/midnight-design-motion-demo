import { useEffect, useRef, useState, useCallback } from 'react'
import { createPortal } from 'react-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence, LayoutGroup } from 'motion/react'
import { morePatterns } from '../../data/patterns'
import { useMotion } from '../../context/MotionContext'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const { motionEnabled } = useMotion()
  const reduced = useReducedMotion()

  const shouldAnimate = motionEnabled && !reduced

  useEffect(() => {
    if (!shouldAnimate || !gridRef.current) return

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.gallery-card')
      gsap.from(cards, {
        y: 56,
        opacity: 0,
        duration: 0.8,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 82%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [shouldAnimate])

  const close = useCallback(() => setSelectedId(null), [])

  const selected = morePatterns.find(p => p.id === selectedId)

  const modal = selectedId && selected
    ? createPortal(
        <AnimatePresence>
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-[200] bg-midnight/75"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <div className="fixed inset-0 z-[201] flex items-center justify-center px-4 pointer-events-none">
            <motion.div
              layoutId={`card-${selectedId}`}
              className="bg-bg rounded overflow-hidden max-w-md w-full shadow-2xl pointer-events-auto"
            >
              <div className="relative overflow-hidden">
                <motion.img
                  layoutId={`img-${selectedId}`}
                  src={selected.image}
                  alt={selected.title}
                  className="w-full aspect-square object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-[10px] tracking-[0.25em] uppercase text-ink-soft mb-1">
                  {selected.tags.join(' · ')}
                </p>
                <h3 className="font-serif text-2xl text-ink font-light mb-3">{selected.title}</h3>
                <p className="text-ink-soft text-sm mb-5 leading-relaxed">{selected.description}</p>
                <div className="flex justify-between items-center">
                  <a
                    href={selected.spoonflowerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] tracking-[0.2em] uppercase border-b border-ink/40 pb-0.5 hover:text-botanical hover:border-botanical transition-colors"
                  >
                    Shop on Spoonflower →
                  </a>
                  <button
                    onClick={close}
                    className="text-ink-soft hover:text-ink transition-colors text-sm font-light"
                    aria-label="Close"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </AnimatePresence>,
        document.body
      )
    : null

  return (
    <section ref={sectionRef} id="gallery" className="py-24 px-8 bg-[#F2F0EB]">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl text-ink mb-6 text-center font-light">
          More Patterns
        </h2>
        <p className="text-ink-soft text-xs tracking-[0.25em] uppercase text-center mb-16">
          31 designs · fabric · wallpaper · home décor
        </p>

        <LayoutGroup>
          <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {morePatterns.map(pattern => (
              <motion.div
                key={pattern.id}
                layoutId={`card-${pattern.id}`}
                className="gallery-card cursor-pointer overflow-hidden rounded-sm bg-bg"
                onClick={() => setSelectedId(pattern.id)}
                whileHover={shouldAnimate ? {
                  y: -8,
                  scale: 1.05,
                  boxShadow: '0 24px 48px rgba(15,15,26,0.14)',
                } : {}}
                transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
                data-cursor="view"
              >
                <div className="overflow-hidden aspect-square">
                  <motion.img
                    layoutId={`img-${pattern.id}`}
                    src={pattern.image}
                    alt={pattern.title}
                    className="w-full h-full object-cover"
                    whileHover={shouldAnimate ? { scale: 1.1 } : {}}
                    transition={{ duration: 0.4 }}
                  />
                </div>
                <div className="px-3 py-2.5">
                  <p className="font-serif text-sm text-ink font-light truncate">{pattern.title}</p>
                  <p className="text-[10px] text-ink-soft truncate mt-0.5">{pattern.tags[0]}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </LayoutGroup>
      </div>

      {modal}
    </section>
  )
}
