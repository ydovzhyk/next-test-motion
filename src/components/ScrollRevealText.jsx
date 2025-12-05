'use client'

import { motion } from 'framer-motion'

export default function ScrollRevealText() {
  return (
    <section style={{ padding: '4rem 0' }}>
      <h2 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>
        3. Текст підʼїжджає вгору при скролі
      </h2>

      <p style={{ marginBottom: '2rem', maxWidth: '600px' }}>
        Прокрути сторінку трохи вниз, щоб побачити, як цей блок плавно
        з’являється.
      </p>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        style={{
          maxWidth: '600px',
          padding: '1.5rem',
          borderRadius: '18px',
          border: '1px solid rgba(0,0,0,0.1)',
          background:
            'linear-gradient(135deg, rgba(0,0,0,0.03), rgba(0,0,0,0.08))',
        }}
      >
        <h3 style={{ marginTop: 0, marginBottom: '0.75rem' }}>Scroll reveal</h3>
        <p style={{ margin: 0, lineHeight: 1.6 }}>
          Я зʼявляюся тільки тоді, коли блок заходить у видиму область. Ефект:
          легкий підʼїзд вгору + плавний fade-in — те, що часто роблять у
          hero-секціях.
        </p>
      </motion.div>
    </section>
  )
}
