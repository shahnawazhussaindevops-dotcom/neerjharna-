import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { AlertTriangle } from 'lucide-react'

const seasons = [
  {
    id: 'autumn',
    badge: 'Best Season',
    months: 'September – November',
    title: 'Post Monsoon',
    desc: 'Fresh waterfalls at their fullest, lush greenery, pleasant weather, and ideal trekking conditions. The landscape is at its most vibrant after the rains.',
    className: 'season-card--autumn',
  },
  {
    id: 'spring',
    badge: 'Great Choice',
    months: 'March – June',
    title: 'Spring & Summer',
    desc: 'Perfect for escaping the summer heat and enjoying the cool natural pools. Wildflowers bloom along the trail and the forest canopy provides welcome shade.',
    className: 'season-card--spring',
  },
  {
    id: 'winter',
    badge: 'Peaceful',
    months: 'October – February',
    title: 'Winter Season',
    desc: 'Excellent for photography, peaceful walks, and clear Himalayan views. Fewer crowds allow for a more contemplative experience by the falls.',
    className: 'season-card--winter',
  },
]

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 }
  }
}

const item = {
  hidden: { opacity: 0, y: 50, scale: 0.95, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.9,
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

export default function SeasonsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="seasons section" id="seasons" ref={ref}>
      <div className="container">
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={headerFade}
        >
          <div className="section-label">Best Time to Visit</div>
          <h2 className="section-title">Choose Your Season</h2>
          <p className="section-subtitle">
            Each season reveals a different face of Neerjharna — from monsoon-fed torrents
            to serene winter cascades.
          </p>
        </motion.div>

        <motion.div
          className="seasons__grid"
          variants={container}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {seasons.map((season) => (
            <motion.div
              key={season.id}
              className={`glass-card season-card ${season.className}`}
              variants={item}
              whileHover={{
                y: -8,
                transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
              }}
            >
              <span className="season-card__badge">{season.badge}</span>
              <div style={{
                fontSize: 'var(--fs-xs)',
                color: 'var(--color-text-muted)',
                letterSpacing: '0.1em',
                marginBottom: 'var(--space-sm)',
                fontFamily: 'var(--font-accent)'
              }}>
                {season.months}
              </div>
              <h3 className="season-card__title">{season.title}</h3>
              <p className="season-card__desc">{season.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="seasons__warning"
          initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <AlertTriangle size={18} strokeWidth={1.5} />
          <span>
            Avoid visiting during heavy monsoon rains (July–August) due to slippery trails
            and stronger water flow.
          </span>
        </motion.div>
      </div>
    </section>
  )
}
