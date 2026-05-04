import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'motion/react'
import { latestAdditions } from '../../data/patterns'
import { useMotion } from '../../context/MotionContext'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function LatestAddition() {
  const sectionRef = useRef<HTMLElement>(null)
  const { motionEnabled } = useMotion()
  const reduced = useReducedMotion()

  const shouldAnimate = motionEnabled && !reduced

  useEffect(() => {
    if (!shouldAnimate || !sectionRef.current) return

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('.lat-item')

      items.forEach(item => {
        const mainImg = item.querySelector<HTMLElement>('.lat-main-img')
        const textLines = item.querySelectorAll<HTMLElement>('.lat-line')

        if (mainImg) {
          gsap.from(mainImg, {
            clipPath: 'inset(0 100% 0 0)',
            duration: 1.3,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: item,
              start: 'top 78%',
              once: true,
            },
          })
        }

        gsap.from(textLines, {
          y: 32,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 72%',
            once: true,
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [shouldAnimate])

  return (
    <section ref={sectionRef} id="latest" className="py-24 px-8 bg-bg">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl text-ink mb-6 text-center font-light">
          Latest Addition
        </h2>
        <p className="text-ink-soft text-xs tracking-[0.25em] uppercase text-center mb-20">
          New patterns — available on Spoonflower
        </p>

        <div className="space-y-28">
          {latestAdditions.map((pattern, i) => (
            <article
              key={pattern.id}
              className={`lat-item flex flex-col gap-10 items-center ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Main image */}
              <div className="flex-1 w-full">
                <motion.div
                  className="overflow-hidden rounded-sm"
                  whileHover={shouldAnimate ? { scale: 1.03, rotate: 0.5 } : {}}
                  transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                >
                  <img
                    src={pattern.image}
                    alt={pattern.title}
                    className="lat-main-img w-full aspect-square object-cover"
                    data-cursor="view"
                    style={{ clipPath: shouldAnimate ? undefined : 'inset(0 0% 0 0)' }}
                  />
                </motion.div>
              </div>

              {/* Text + product images */}
              <div className="flex-1 space-y-6">
                <div>
                  <p className="lat-line text-ink-soft text-[10px] tracking-[0.3em] uppercase mb-3">
                    {pattern.tags.join(' · ')}
                  </p>
                  <h3 className="lat-line font-serif text-3xl md:text-4xl text-ink font-light mb-4">
                    {pattern.title}
                  </h3>
                  <p className="lat-line text-ink-soft text-sm leading-relaxed">
                    {pattern.description}
                  </p>
                </div>

                {pattern.productImages && (
                  <div className="lat-line grid grid-cols-3 gap-2">
                    {pattern.productImages.map((img, j) => (
                      <motion.div
                        key={j}
                        className="overflow-hidden rounded-sm"
                        whileHover={shouldAnimate ? { scale: 1.06 } : {}}
                        transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                      >
                        <img
                          src={img}
                          alt={`${pattern.title} — product ${j + 1}`}
                          className="w-full aspect-square object-cover"
                        />
                      </motion.div>
                    ))}
                  </div>
                )}

                <a
                  href={pattern.spoonflowerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lat-line inline-block text-[10px] tracking-[0.25em] uppercase border-b border-ink/40 pb-0.5 hover:border-botanical hover:text-botanical transition-colors duration-300"
                >
                  Shop on Spoonflower →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
