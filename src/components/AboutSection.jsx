import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { MapPin } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 50, filter: 'blur(4px)' },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 1.1,
      delay: i * 0.2,
      ease: [0.16, 1, 0.3, 1]
    }
  })
}

export default function AboutSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  // Subtle parallax on the feature text
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })
  const featureY = useTransform(scrollYProgress, [0, 1], [40, -40])
  const bodyY = useTransform(scrollYProgress, [0, 1], [20, -20])

  return (
    <section className="about section" id="about" ref={ref}>
      <div className="container">
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={0}
        >
          <div className="section-label">About</div>
        </motion.div>

        <div className="divider--short" />

        <div className="about__grid">
          <motion.div
            className="about__feature-text"
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={fadeUp}
            custom={1}
            style={{ y: featureY }}
          >
            Nestled in the foothills of the <em>Himalayas</em>, Neer Garh Waterfall is one of Rishikesh's most scenic natural attractions — a hidden cascade where crystal-clear mountain streams carve through ancient rock.
          </motion.div>

          <motion.div
            className="about__body"
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={fadeUp}
            custom={2}
            style={{ y: bodyY }}
          >
            <p>
              Also known as Neer Gaddu Waterfall, this enchanting destination is reached
              via a picturesque forest trail featuring rocky paths, small bridges, and
              multiple cascading pools — making it ideal for trekking, photography, and
              peaceful relaxation.
            </p>
            <p>
              Visitors can enjoy the cool mountain water, peaceful surroundings, and
              panoramic views of the surrounding forest while experiencing one of
              Uttarakhand's most beautiful hidden gems. Just a short trek from the road,
              this paradise offers cascading waterfalls, natural pools, and breathtaking
              scenery perfect for adventure seekers and nature lovers alike.
            </p>

            <div className="about__location">
              <MapPin size={16} />
              <span>Rishikesh, Uttarakhand · ~5 km from Lakshman Jhula</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
