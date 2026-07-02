import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Landmark, Waves, Music, Mountain, Compass, Ship } from 'lucide-react'

const nearby = [
  { icon: Landmark, name: 'Lakshman Jhula', type: 'Iconic Suspension Bridge' },
  { icon: Waves, name: 'Triveni Ghat', type: 'Sacred Bathing Ghat' },
  { icon: Music, name: 'Beatles Ashram', type: 'Historic Meditation Center' },
  { icon: Mountain, name: 'Kunjapuri Temple', type: 'Hilltop Sunrise Temple' },
  { icon: Compass, name: 'Ram Jhula', type: 'Pedestrian Bridge' },
  { icon: Ship, name: 'White-Water Rafting', type: 'Ganges River Adventure' },
]

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.15 }
  }
}

const item = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  }
}

export default function NearbySection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="nearby section" id="nearby" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="section-label">Nearby</div>
          <h2 className="section-title">Explore the Region</h2>
          <p className="section-subtitle">
            Extend your journey with these iconic Rishikesh landmarks, all within easy reach.
          </p>
        </motion.div>

        <motion.div
          className="nearby__scroll"
          variants={container}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {nearby.map(({ icon: Icon, name, type }) => (
            <motion.div
              key={name}
              className="glass-card nearby-card"
              variants={item}
              whileHover={{ y: -4, transition: { duration: 0.3 } }}
            >
              <div className="nearby-card__icon">
                <Icon size={20} strokeWidth={1.5} />
              </div>
              <div className="nearby-card__name">{name}</div>
              <div className="nearby-card__type">{type}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
