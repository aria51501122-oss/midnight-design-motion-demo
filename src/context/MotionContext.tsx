import { createContext, useContext, useState, type ReactNode } from 'react'

interface MotionContextType {
  motionEnabled: boolean
  toggle: () => void
}

const MotionContext = createContext<MotionContextType>({
  motionEnabled: true,
  toggle: () => {},
})

export function MotionProvider({ children }: { children: ReactNode }) {
  const [motionEnabled, setMotionEnabled] = useState(true)
  return (
    <MotionContext.Provider value={{ motionEnabled, toggle: () => setMotionEnabled(p => !p) }}>
      {children}
    </MotionContext.Provider>
  )
}

export const useMotion = () => useContext(MotionContext)
