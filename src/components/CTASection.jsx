import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Compass } from 'lucide-react'

export default function CTASection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })
  const titleY = useTransform(scrollYProgress, [0, 1], [60, -30])

  return (
    <section className="cta-section section" id="cta" ref={ref}>
      <div className="container" style={{ position: 'relative' }}>
        <motion.div
          initial={{ opacity: 0, y: 30, filter: 'blur(4px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="section-label" style={{ justifyContent: 'center' }}>
            Plan Your Visit
          </div>
        </motion.div>

        <motion.h2
          className="cta-section__tagline"
          initial={{ opacity: 0, y: 60, filter: 'blur(8px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 1.2, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          style={{ y: titleY }}
        >
          Where Himalayan Waters<br />
          Meet Peaceful Adventure
        </motion.h2>

        <motion.p
          className="cta-section__desc"
          initial={{ opacity: 0, y: 30, filter: 'blur(4px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          Escape into the serene beauty of Neer Garh Waterfall. Your Himalayan
          adventure begins just a short trek away.
        </motion.p>

        <motion.div
          className="cta-section__buttons"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <a
            href="https://maps.google.com/?q=Neer+Garh+Waterfall+Rishikesh"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <span>Get Directions</span>
            <ArrowRight size={18} />
          </a>
          <a href="#hero" className="btn-outline"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            <Compass size={16} />
            <span>Back to Top</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
