'use client'

import { useRef, useState } from 'react'

export default function ImageCompareSlider({ leftSrc, rightSrc }) {
  const containerRef = useRef(null)
  const [position, setPosition] = useState(50) // в %, початково по центру

  const updatePosition = (clientX) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    let next = ((clientX - rect.left) / rect.width) * 100
    next = Math.max(0, Math.min(100, next)) // clamp 0–100
    setPosition(next)
  }

  const startDragging = (e) => {
    e.preventDefault()
    const move = (event) => {
      const clientX = event.touches?.[0]?.clientX ?? event.clientX
      updatePosition(clientX)
    }
    const stop = () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('touchmove', move)
      window.removeEventListener('mouseup', stop)
      window.removeEventListener('touchend', stop)
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('touchmove', move)
    window.addEventListener('mouseup', stop)
    window.addEventListener('touchend', stop)
  }

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '1200px',
        margin: '0px auto',
        aspectRatio: '16 / 9',
        borderRadius: '20px',
        overflow: 'hidden',
        cursor: 'ew-resize',
      }}
    >
      {/* Права картинка — фон, завжди 100% */}
      <img
        src={rightSrc}
        alt="Right image"
        draggable={false}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Ліва картинка — така ж 100%, але обрізана clip-path-ом */}
      <img
        src={leftSrc}
        alt="Left image"
        draggable={false}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          clipPath: `polygon(0 0, ${position}% 0, ${position}% 100%, 0 100%)`,
          WebkitClipPath: `polygon(0 0, ${position}% 0, ${position}% 100%, 0 100%)`,
        }}
      />

      {/* Лінія + хендл */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
        }}
      >
        {/* Вертикальна лінія */}
        <div
          style={{
            position: 'absolute',
            left: `${position}%`,
            top: 0,
            bottom: 0,
            transform: 'translateX(-50%)',
            width: '2px',
            background: 'white',
            boxShadow: '0 0 6px rgba(0,0,0,0.5)',
          }}
        />

        {/* Кнопка-хендл */}
        <button
          type="button"
          onMouseDown={startDragging}
          onTouchStart={startDragging}
          style={{
            position: 'absolute',
            left: `${position}%`,
            top: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'auto',
            width: '40px',
            height: '40px',
            borderRadius: '999px',
            border: '2px solid white',
            background: 'rgba(0,0,0,0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '18px',
          }}
        >
          ||
        </button>
      </div>
    </div>
  )
}
