import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Clock, Ticket, Timer } from 'lucide-react'

const facts = [
  {
    icon: MapPin,
    label: 'Location',
    value: 'Rishikesh, Uttarakhand',
    sub: '~5 km from Lakshman Jhula',
  },
  {
    icon: Clock,
    label: 'Timings',
    value: '8:00 AM – 6:00 PM',
    sub: 'Open daily',
  },
  {
    icon: Ticket,
    label: 'Entry Fee',
    value: '₹30 per person',
    sub: 'Approximate',
  },
  {
    icon: Timer,
    label: 'Duration',
    value: '2 – 3 Hours',
    sub: 'Recommended visit',
  },
]

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 }
  }
}

const item = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
  }
}

export default function QuickFacts() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="quick-facts section" id="quick-facts" ref={ref}>
      <div className="container">
        <div className="divider" />
        <motion.div
          className="quick-facts__grid"
          variants={container}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {facts.map(({ icon: Icon, label, value, sub }) => (
            <motion.div key={label} className="glass-card fact-card" variants={item}>
              <div className="fact-card__icon">
                <Icon size={22} strokeWidth={1.5} />
              </div>
              <div className="fact-card__label">{label}</div>
              <div className="fact-card__value">{value}</div>
              {sub && (
                <div style={{
                  fontSize: 'var(--fs-xs)',
                  color: 'var(--color-text-muted)',
                  marginTop: '0.35rem'
                }}>
                  {sub}
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
        <div className="divider" />
      </div>
    </section>
  )
}
