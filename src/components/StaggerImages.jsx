'use client'

import { motion } from 'framer-motion'

const images = [
  'https://picsum.photos/seed/1/300/200',
  'https://picsum.photos/seed/2/300/200',
  'https://picsum.photos/seed/3/300/200',
  'https://picsum.photos/seed/4/300/200',
]

const imageVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.15, // кожне наступне трохи пізніше
      duration: 0.5,
      ease: 'easeOut',
    },
  }),
}

export default function StaggerImages() {
  return (
    <section style={{ padding: '2rem 0' }}>
      <h2 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>
        2. Картинки зʼявляються зліва направо
      </h2>

      <div
        style={{
          display: 'flex',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        {images.map((src, index) => (
          <motion.div
            key={src}
            custom={index}
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            style={{
              overflow: 'hidden',
              borderRadius: '14px',
              border: '1px solid rgba(0,0,0,0.06)',
            }}
          >
            <img
              src={src}
              alt={`test-${index}`}
              style={{
                display: 'block',
                width: '200px',
                height: '140px',
                objectFit: 'cover',
              }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
