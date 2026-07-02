import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Droplets, Mountain, TreePine, Camera, Users,
  Waves, Sun, Flower2, Eye, Sparkles
} from 'lucide-react'

const highlights = [
  { icon: Droplets, title: 'Crystal-Clear Waterfall', desc: 'Pure Himalayan water cascading over ancient rock formations' },
  { icon: Mountain, title: 'Trekking Trail', desc: 'Easy-to-moderate trek through scenic mountain paths' },
  { icon: Waves, title: 'Natural Pools', desc: 'Freshwater pools perfect for a refreshing dip' },
  { icon: TreePine, title: 'Dense Forest', desc: 'Lush green Himalayan forest surroundings' },
  { icon: Camera, title: 'Photography Paradise', desc: 'Stunning landscapes and macro opportunities' },
  { icon: Users, title: 'Family Friendly', desc: 'Safe and enjoyable for all age groups' },
  { icon: Sun, title: 'Swimming Spots', desc: 'Refreshing natural pools in season' },
  { icon: Flower2, title: 'Rich Flora', desc: 'Himalayan plants, ferns, and butterflies' },
  { icon: Eye, title: 'Beautiful Viewpoints', desc: 'Panoramic views of the surrounding valley' },
  { icon: Sparkles, title: 'Peaceful Escape', desc: 'Perfect for meditation and relaxation' },
]

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.15,
    }
  }
}

const item = {
  hidden: { opacity: 0, y: 40, scale: 0.95, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.8,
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

export default function HighlightsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="highlights section" id="highlights" ref={ref}>
      <div className="container">
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={headerFade}
        >
          <div className="section-label">Highlights</div>
          <h2 className="section-title">What Makes It Special</h2>
          <p className="section-subtitle">
            A tapestry of natural wonders waiting to be discovered, from cascading
            waterfalls to peaceful forest trails.
          </p>
        </motion.div>

        <motion.div
          className="highlights__grid"
          variants={container}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {highlights.map(({ icon: Icon, title, desc }) => (
            <motion.div
              key={title}
              className="glass-card highlight-card"
              variants={item}
              whileHover={{
                y: -6,
                transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
              }}
            >
              <div className="highlight-card__icon">
                <Icon size={22} strokeWidth={1.5} />
              </div>
              <div className="highlight-card__content">
                <h4>{title}</h4>
                <p>{desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
