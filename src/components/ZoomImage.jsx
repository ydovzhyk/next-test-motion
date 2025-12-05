'use client'

import { motion } from 'framer-motion'

export default function ZoomImage() {
  return (
    <div
      style={{
        width: '300px',
        height: '200px',
        borderRadius: '16px',
        overflow: 'hidden', // ⬅️ важливо!
        border: '1px solid rgba(0,0,0,0.1)',
      }}
    >
      <motion.img
        src="https://picsum.photos/seed/99/600/400"
        alt="zoom"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
        whileHover={{
          scale: 1.15, // ⬅️ ефект наближення
        }}
        transition={{
          duration: 0.9,
          ease: 'easeOut',
        }}
      />
    </div>
  )
}
