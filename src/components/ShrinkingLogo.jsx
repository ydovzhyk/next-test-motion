'use client'

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion'
import Image from 'next/image'
import { useEffect, useState } from 'react'

const clamp = (v, min, max) => Math.max(min, Math.min(max, v))

export default function ShrinkingLogo() {
  const { scrollY } = useScroll()

  const y = useMotionValue(0)
  const scale = useMotionValue(1)

  const [ready, setReady] = useState(false)

  const applyFromScroll = (sy) => {
    const t = clamp(sy / 250, 0, 1) // 0..1
    const nextScale = 1.8 + (0.8 - 1.8) * t // [1.8 -> 0.8]
    const nextY = 90 + (0 - 90) * t // [90 -> 0]
    scale.set(nextScale)
    y.set(nextY)
  }

  useEffect(() => {
    requestAnimationFrame(() => {
      applyFromScroll(window.scrollY || 0)
      setReady(true)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useMotionValueEvent(scrollY, 'change', (latest) => {
    applyFromScroll(latest)
  })

  return (
    <div className="absolute inset-x-0 top-0 h-16 flex items-center justify-center pointer-events-none">
      <motion.div
        style={{ scale, y, opacity: ready ? 1 : 0 }}
        className="relative w-[260px] h-[80px]"
      >
        <Image
          src="/images/logo/logo.svg"
          alt="FLEUR logo"
          fill
          className="object-contain"
          priority
        />
      </motion.div>
    </div>
  )
}

