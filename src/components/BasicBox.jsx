'use client'

import { motion } from 'framer-motion'

export default function BasicBox() {
  return (
    <section style={{ padding: '2rem 0' }}>
      <h2 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>
        1. Простий блок з анімацією
      </h2>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        whileHover={{ scale: 1.05 }}
        style={{
          width: '260px',
          padding: '1.5rem',
          borderRadius: '16px',
          border: '1px solid rgba(0,0,0,0.1)',
          boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
          cursor: 'pointer',
          background: 'white',
        }}
      >
        <p style={{ margin: 0 }}>
          Я зʼявляюся знизу вгору і трохи збільшуюсь при наведенні ✨
        </p>
      </motion.div>
    </section>
  )
}
