// 'use client'

// import { useRef } from 'react'
// import { motion, useScroll, useTransform } from 'framer-motion'

// export default function StickySplitSection({
//   title = 'MY BEST MENTOR',
//   paragraphs = [
//     'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus id dignissimos nemo minus perspiciatis ullam itaque voluptas iure vero, nesciunt unde odit aspernatur distinctio, maiores facere officiis. Cum, esse, iusto?',
//     'Minus perspiciatis ullam itaque voluptas iure vero, nesciunt unde odit aspernatur distinctio, maiores facere officiis. Cum, esse, iusto?',
//   ],
//   bullets = [
//     'Lorem ipsum dolor.',
//     'Quod, amet. Provident.',
//     'Quo, adipisci, quis.',
//     'Cumque perspiciatis, blanditiis?',
//   ],
//   imageSrc = '/images/skater-1.png',
// }) {
//   const sectionRef = useRef(null)

//   /**
//    * Прогрес скролу всередині секції:
//    * - 0 коли верх секції торкнувся низу в’юпорта
//    * - 1 коли середина секції в центрі в’юпорта
//    */
//   const { scrollYProgress } = useScroll({
//     target: sectionRef,
//     offset: ['start end', 'center center'],
//   })

//   // Лівий блок: зліва -> 0 (і далі "тримається" 0)
//   const leftX = useTransform(scrollYProgress, [0, 1], [-120, 0])
//   const leftOpacity = useTransform(scrollYProgress, [0, 0.35, 1], [0, 1, 1])

//   // Правий блок: справа -> 0
//   const rightX = useTransform(scrollYProgress, [0, 1], [120, 0])
//   const rightOpacity = useTransform(scrollYProgress, [0, 0.35, 1], [0, 1, 1])

//   return (
//     <section
//       ref={sectionRef}
//       className="relative bg-neutral-900 text-neutral-200"
//     >
//       {/* Висота секції більша за 100vh, щоб було де "sticky" потримати */}
//       <div className="relative mx-auto max-w-6xl px-6 py-20 min-h-[180vh]">
//         {/* Sticky контейнер: фіксує дві колонки разом */}
//         <div className="sticky top-16">
//           <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14 items-start">
//             {/* LEFT */}
//             <motion.div
//               style={{ x: leftX, opacity: leftOpacity }}
//               className="max-w-xl"
//             >
//               <h2 className="text-orange-500 font-extrabold tracking-wide text-3xl md:text-4xl">
//                 {title}
//               </h2>

//               <div className="mt-6 space-y-5 text-neutral-400 leading-relaxed">
//                 {paragraphs.map((p, i) => (
//                   <p key={i}>{p}</p>
//                 ))}
//               </div>

//               <ul className="mt-10 space-y-4 text-neutral-300">
//                 {bullets.map((b, i) => (
//                   <li key={i} className="flex items-start gap-3">
//                     <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-orange-500/15 text-orange-400">
//                       ✓
//                     </span>
//                     <span className="text-neutral-400">{b}</span>
//                   </li>
//                 ))}
//               </ul>
//             </motion.div>

//             {/* RIGHT */}
//             <motion.div
//               style={{ x: rightX, opacity: rightOpacity }}
//               className="w-full"
//             >
//               <div className="relative overflow-hidden rounded-2xl bg-neutral-800/40 shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
//                 {/* Важливо: звичайний img, щоб не морочитись із next/image */}
//                 <img
//                   src={imageSrc}
//                   alt="Skater"
//                   className="h-[520px] w-full object-cover md:h-[640px]"
//                   draggable="false"
//                 />
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

'use client'

import { useMemo, useRef } from 'react'
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion'

const clamp01 = (v) => Math.max(0, Math.min(1, v))
const lerp = (a, b, t) => a + (b - a) * t

export default function StickySplitSection({
  allowReverse = true, // ✅ true: сходяться/розходяться, false: зійшлись 1 раз і назавжди "заблокувались"
  lockAt = 0.98, // ✅ коли вважаємо що "зійшлись" (0..1). Можеш ставити 1

  title = 'MY BEST MENTOR',
  paragraphs = [
    'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus id dignissimos nemo minus perspiciatis ullam itaque voluptas iure vero, nesciunt unde odit aspernatur distinctio, maiores facere officiis. Cum, esse, iusto?',
    'Minus perspiciatis ullam itaque voluptas iure vero, nesciunt unde odit aspernatur distinctio, maiores facere officiis. Cum, esse, iusto?',
  ],
  bullets = [
    'Lorem ipsum dolor.',
    'Quod, amet. Provident.',
    'Quo, adipisci, quis.',
    'Cumque perspiciatis, blanditiis?',
  ],
  imageSrc = '/images/skater-1.png',
  spread = 120,
  fadeInAt = 0.35,
}) {
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  })

  const leftX = useMotionValue(-spread)
  const rightX = useMotionValue(spread)
  const leftOpacity = useMotionValue(0)
  const rightOpacity = useMotionValue(0)

  // ✅ “заблоковано назавжди” (коли allowReverse=false)
  const lockedRef = useRef(false)

  const compute = useMemo(() => {
    return (p) => {
      const t = clamp01(p)
      const lx = lerp(-spread, 0, t)
      const rx = lerp(spread, 0, t)
      const o = t <= 0 ? 0 : t >= fadeInAt ? 1 : lerp(0, 1, t / fadeInAt)
      return { lx, rx, o, t }
    }
  }, [spread, fadeInAt])

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    // Якщо вже заблокували — нічого не міняємо (завжди центр)
    if (!allowReverse && lockedRef.current) {
      leftX.set(0)
      rightX.set(0)
      leftOpacity.set(1)
      rightOpacity.set(1)
      return
    }

    const { lx, rx, o, t } = compute(p)

    // Оновлюємо значення як зазвичай
    leftX.set(lx)
    rightX.set(rx)
    leftOpacity.set(o)
    rightOpacity.set(o)

    // ✅ Якщо allowReverse=false і ми дійшли до "центру" — лочимо назавжди
    if (!allowReverse && t >= lockAt) {
      lockedRef.current = true
      leftX.set(0)
      rightX.set(0)
      leftOpacity.set(1)
      rightOpacity.set(1)
    }
  })

  return (
    <section
      ref={sectionRef}
      className="relative bg-neutral-900 text-neutral-200"
    >
      <div className="relative mx-auto max-w-6xl px-6 py-20 min-h-[180vh]">
        <div className="sticky top-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14 items-start">
            {/* LEFT */}
            <motion.div
              style={{ x: leftX, opacity: leftOpacity }}
              className="max-w-xl"
            >
              <h2 className="text-orange-500 font-extrabold tracking-wide text-3xl md:text-4xl">
                {title}
              </h2>

              <div className="mt-6 space-y-5 text-neutral-400 leading-relaxed">
                {paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <ul className="mt-10 space-y-4 text-neutral-300">
                {bullets.map((b, i) => (
                  <li key={`${b}-${i}`} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-orange-500/15 text-orange-400">
                      ✓
                    </span>
                    <span className="text-neutral-400">{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* RIGHT */}
            <motion.div
              style={{ x: rightX, opacity: rightOpacity }}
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
      </div>
    </section>
  )
}
