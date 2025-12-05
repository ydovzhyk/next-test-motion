'use client'

import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect } from 'react'

export default function CursorBall() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // розмір шарика (px)
  const SIZE = 10

  // пружне згладжування руху
  const smoothX = useSpring(mouseX, {
    stiffness: 300,
    damping: 30,
    mass: 0.4,
  })
  const smoothY = useSpring(mouseY, {
    stiffness: 300,
    damping: 30,
    mass: 0.4,
  })

  useEffect(() => {
    const handleMove = (e) => {
      // віднімаємо половину розміру, щоб центр був під курсором
      mouseX.set(e.clientX - SIZE / 2)
      mouseY.set(e.clientY - SIZE / 2)
    }

    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [mouseX, mouseY])

  return (
    <motion.div
      style={{
        x: smoothX,
        y: smoothY,
        width: SIZE,
        height: SIZE,
      }}
      className="pointer-events-none fixed left-0 top-0 z-[60] rounded-full border border-red-400 bg-red-400/30 backdrop-blur-sm"
    />
  )
}
