import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const tips = [
  'Wear trekking or sports shoes for the rocky trail.',
  'Carry drinking water — there are no shops on the trail.',
  'Bring an extra pair of clothes if planning to enter the water.',
  'Visit early morning to avoid crowds and enjoy the mist.',
  'Keep the area clean and avoid littering — respect nature.',
  'Follow local safety instructions during the trek.',
]

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
}

const item = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  }
}

export default function TipsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="tips section" id="tips" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="section-label">Visitor Tips</div>
          <h2 className="section-title">Before You Go</h2>
        </motion.div>

        <motion.div
          className="tips__list"
          variants={container}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {tips.map((tip, i) => (
            <motion.div key={i} className="tip-item" variants={item}>
              <span className="tip-item__number">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="tip-item__text">{tip}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
