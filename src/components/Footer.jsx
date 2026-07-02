import { useState, useEffect } from 'react'
import { ChevronUp } from 'lucide-react'

export default function Footer() {
  const [showBackTop, setShowBackTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowBackTop(window.scrollY > window.innerHeight * 2)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <footer className="footer" id="footer">
        <div className="container">
          <div className="footer__inner">
            <div className="footer__brand">
              NEER<span>JHARNA</span>
            </div>
            <div className="footer__links">
              <a href="#about" className="footer__link"
                onClick={(e) => { e.preventDefault(); document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }) }}
              >About</a>
              <a href="#highlights" className="footer__link"
                onClick={(e) => { e.preventDefault(); document.querySelector('#highlights')?.scrollIntoView({ behavior: 'smooth' }) }}
              >Highlights</a>
              <a href="#seasons" className="footer__link"
                onClick={(e) => { e.preventDefault(); document.querySelector('#seasons')?.scrollIntoView({ behavior: 'smooth' }) }}
              >Visit</a>
              <a href="#activities" className="footer__link"
                onClick={(e) => { e.preventDefault(); document.querySelector('#activities')?.scrollIntoView({ behavior: 'smooth' }) }}
              >Explore</a>
            </div>
          </div>
          <div className="footer__copy">
            © {new Date().getFullYear()} Neerjharna Rishikesh · Where Himalayan Waters Meet Peaceful Adventure
          </div>
        </div>
      </footer>

      <button
        className={`footer__back-top ${showBackTop ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        id="back-to-top"
      >
        <ChevronUp size={20} />
      </button>
    </>
  )
}
