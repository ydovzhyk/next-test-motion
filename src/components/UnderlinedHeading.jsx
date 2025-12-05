'use client'

import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useTranslate } from '@/utils/translating/translating'

// Генеруємо криву типу "мазок пензля"
function generateWigglePath(width) {
  const waves = 3 + Math.floor(Math.random() * 3) // 3–5 хвиль
  const amplitude = 6 + Math.random() * 4 // 6–10px
  const step = width / waves

  let d = `M 0 0`
  for (let i = 1; i <= waves; i++) {
    const x = i * step
    const cpX = x - step / 2
    const dir = i % 2 === 0 ? -1 : 1
    const cpY = dir * amplitude * (0.6 + Math.random() * 0.4)

    d += ` Q ${cpX} ${cpY} ${x} 0`
  }

  return d
}

export default function UnderlinedHeading({
  text,
  strokeColor = '#FAD5AF',
  strokeWidth = 7,
  underlineIndex = 'last', // number (0-based) або 'last'
}) {
  // ❗ хук викликаємо ОДИН раз
  const translated = useTranslate(text)
  const baseText = translated || text

  const wordRef = useRef(null)
  const [path, setPath] = useState(null)
  const [width, setWidth] = useState(0)

  // Чи в видимій зоні слово з підкресленням
  const isInView = useInView(wordRef, {
    once: true,
    amount: 0.6, // >=60% в viewport
  })

  // Коли змінився текст (включно з перекладом) — перемірюємо слово
  useEffect(() => {
    if (!wordRef.current) return
    const rect = wordRef.current.getBoundingClientRect()
    const w = rect.width
    setWidth(w)
    setPath(generateWigglePath(w))
  }, [baseText])

  const words = baseText.split(' ').filter(Boolean)

  // Обираємо індекс слова для підкреслення
  let targetIndex
  if (typeof underlineIndex === 'number') {
    // clamp в межах 0..length-1
    targetIndex = Math.min(words.length - 1, Math.max(0, underlineIndex))
  } else {
    targetIndex = words.length - 1 // 'last'
  }

  return (
    <h2
      style={{
        fontSize: 'clamp(2rem, 4vw, 3rem)',
        fontWeight: 800,
        lineHeight: 1.1,
      }}
    >
      {words.map((word, i) => {
        const isTarget = i === targetIndex

        if (!isTarget) {
          return (
            <span key={i} style={{ marginRight: '0.25em' }}>
              {word}
            </span>
          )
        }

        return (
          <span
            key={i}
            ref={wordRef}
            style={{
              position: 'relative',
              display: 'inline-block',
              paddingBottom: '0.3em',
              marginRight: '0.25em',
            }}
          >
            {word}
            {path && (
              <motion.svg
                width={width}
                height={strokeWidth * 3}
                viewBox={`0 ${-strokeWidth} ${width} ${strokeWidth * 3}`}
                style={{
                  position: 'absolute',
                  left: 0,
                  bottom: -strokeWidth * 0.4,
                  pointerEvents: 'none',
                }}
              >
                <motion.path
                  d={path}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: isInView ? 1 : 0 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                />
              </motion.svg>
            )}
          </span>
        )
      })}
    </h2>
  )
}
