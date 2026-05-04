import { motion } from 'motion/react'
import { useMotion } from '../context/MotionContext'

export function BeforeAfterToggle() {
  const { motionEnabled, toggle } = useMotion()

  return (
    <motion.button
      className="fixed top-4 right-4 z-[9998] flex items-center gap-2 bg-midnight/90 backdrop-blur-sm text-bg text-[10px] tracking-[0.18em] uppercase px-4 py-2.5 rounded-full shadow-lg border border-bg/10"
      onClick={toggle}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.15 }}
    >
      <span
        className="w-2 h-2 rounded-full transition-colors duration-400"
        style={{ backgroundColor: motionEnabled ? '#4A7C59' : '#6B6B6B' }}
      />
      {motionEnabled ? 'After — motion on' : 'Before — static'}
    </motion.button>
  )
}
