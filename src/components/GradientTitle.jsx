'use client'

import { useTranslate } from '@/utils/translating/translating'

export default function GradientTitle({
  text,
  startColor = '#F6C38B',
  endColor = '#2E2D2B',
}) {
  const translated = useTranslate(text)
  const baseText = translated || text
  const chars = Array.from(baseText)

  // утиліта для конвертації hex → rgb
  const hexToRgb = (hex) => {
    const clean = hex.replace('#', '')
    const bigint = parseInt(clean, 16)
    return {
      r: (bigint >> 16) & 255,
      g: (bigint >> 8) & 255,
      b: bigint & 255,
    }
  }

  const lerpColor = (a, b, t) => ({
    r: Math.round(a.r + (b.r - a.r) * t),
    g: Math.round(a.g + (b.g - a.g) * t),
    b: Math.round(a.b + (b.b - a.b) * t),
  })

  const startRGB = hexToRgb(startColor)
  const endRGB = hexToRgb(endColor)

  return (
    <h1
      style={{
        fontSize: 'clamp(1.5rem, 5vw, 2.5rem)',
        //мінімальний розмір: 1.5rem
        //рости пропорційно viewport: 5vw
        //але не більше ніж: 2.5rem
        fontWeight: 800,
        lineHeight: 1.15,
        textAlign: 'center',
        margin: 0,
      }}
    >
      {chars.map((char, i) => {
        if (char === ' ') {
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                width: '0.35em',
              }}
            >
              {'\u00A0'}
            </span>
          )
        }

        const t = chars.length > 1 ? i / (chars.length - 1) : 0
        const { r, g, b } = lerpColor(startRGB, endRGB, t)

        return (
          <span
            key={i}
            style={{
              color: `rgb(${r}, ${g}, ${b})`,
              display: 'inline-block',
            }}
          >
            {char}
          </span>
        )
      })}
    </h1>
  )
}
