'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'

export default function ShrinkingLogo() {
  // глобальний скрол по сторінці
  const { scrollY } = useScroll()

  // як змінюємо розмір і позицію логотипа при скролі
  const scale = useTransform(scrollY, [0, 250], [1.8, 0.8])
  const translateY = useTransform(scrollY, [0, 250], [90, 0])
  // 90px нижче → до 0 (центр хедера)

  return (
    <div className="absolute inset-x-0 top-0 h-16 flex items-center justify-center pointer-events-none">
      <motion.div
        style={{ scale, y: translateY }}
        className="relative w-[260px] h-[80px]" // підлаштуй під розмір свого лого
      >
        <Image
          src="/images/logo/logo.svg" // або .svg — твій шлях до лого
          alt="FLEUR logo"
          fill
          className="object-contain"
          priority
        />
      </motion.div>
    </div>
  )
}
