'use client'

import { motion } from 'framer-motion'

export default function WhileInView({ imageSrc = '/images/skater-1.png' }) {
  const leftVariants = {
    hidden: { opacity: 0, x: -120, filter: 'blur(6px)' },
    show: { opacity: 1, x: 0, filter: 'blur(0px)' },
  }

  const rightVariants = {
    hidden: { opacity: 0, x: 120, filter: 'blur(6px)' },
    show: { opacity: 1, x: 0, filter: 'blur(0px)' },
  }

  return (
    <section className="bg-neutral-900 text-neutral-200">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14 items-start">
          {/* LEFT */}
          <motion.div
            variants={leftVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="max-w-xl"
          >
            <h2 className="text-orange-500 font-extrabold tracking-wide text-3xl md:text-4xl">
              MY BEST MENTOR
            </h2>

            <div className="mt-6 space-y-5 text-neutral-400 leading-relaxed">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Ducimus id dignissimos nemo minus perspiciatis ullam itaque
                voluptas iure vero, nesciunt unde odit aspernatur distinctio,
                maiores facere officiis. Cum, esse, iusto?
              </p>
              <p>
                Minus perspiciatis ullam itaque voluptas iure vero, nesciunt
                unde odit aspernatur distinctio, maiores facere officiis. Cum,
                esse, iusto?
              </p>
            </div>

            <ul className="mt-10 space-y-4 text-neutral-300">
              {[
                'Lorem ipsum dolor.',
                'Quod, amet. Provident.',
                'Quo, adipisci, quis.',
                'Cumque perspiciatis, blanditiis?',
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-orange-500/15 text-orange-400">
                    ✓
                  </span>
                  <span className="text-neutral-400">{t}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            variants={rightVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: 1.35,
              ease: [0.25, 0.1, 0.25, 1],
              delay: 0.05,
            }}
            className="w-full"
          >
            <div className="relative overflow-hidden rounded-2xl bg-neutral-800/40 shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
              <img
                src={imageSrc}
                alt="Skater"
                className="h-[520px] w-full object-cover md:h-[640px]"
                draggable="false"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
