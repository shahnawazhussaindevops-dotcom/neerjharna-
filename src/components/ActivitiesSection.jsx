import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Footprints, Waves, Camera, TreePine, Bird,
  Users, Brain, Compass, Sparkles
} from 'lucide-react'

const activities = [
  { icon: Footprints, title: 'Forest Trekking' },
  { icon: Waves, title: 'Waterfall Bathing' },
  { icon: Compass, title: 'Freshwater Pools' },
  { icon: Camera, title: 'Landscape Photography' },
  { icon: TreePine, title: 'Nature Walks' },
  { icon: Bird, title: 'Wildlife Observation' },
  { icon: Users, title: 'Family Outings' },
  { icon: Brain, title: 'Meditation & Peace' },
  { icon: Sparkles, title: 'Drone Photography' },
]

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.1 }
  }
}

const item = {
  hidden: { opacity: 0, scale: 0.85, y: 30, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1]
    }
  }
}

const headerFade = {
  hidden: { opacity: 0, y: 40, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
  }
}

export default function ActivitiesSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="activities section" id="activities" ref={ref}>
      <div className="container">
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={headerFade}
        >
          <div className="section-label">Things to Do</div>
          <h2 className="section-title">Your Adventure Awaits</h2>
          <p className="section-subtitle">
            From peaceful meditation by the falls to thrilling forest treks — there's
            something for every explorer.
          </p>
        </motion.div>

        <motion.div
          className="activities__grid"
          variants={container}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {activities.map(({ icon: Icon, title }) => (
            <motion.div
              key={title}
              className="glass-card activity-card"
              variants={item}
              whileHover={{
                y: -8,
                scale: 1.03,
                transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
              }}
            >
              <div className="activity-card__icon">
                <Icon size={26} strokeWidth={1.5} />
              </div>
              <div className="activity-card__title">{title}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
