'use client'

import { motion, useScroll, useTransform } from 'framer-motion'

export default function ShrinkingTitle() {
  // глобальний скрол по сторінці
  const { scrollY } = useScroll()

  // на яких межах хочемо анімацію (0 → 250px скролу, можна міняти)
  const scale = useTransform(scrollY, [0, 250], [1.8, 0.8])
  const translateY = useTransform(scrollY, [0, 250], [90, 0])
  // 90px нижче → до 0 (центр хедера) 90 відступ зверху при початковому скролі

  return (
    <div className="absolute inset-x-0 top-0 h-16 flex items-center justify-center pointer-events-none">
      <motion.h1
        style={{
          scale,
          y: translateY,
        }}
        className="text-6xl font-extrabold leading-none"
      >
        AWESOME
      </motion.h1>
    </div>
  )
}

