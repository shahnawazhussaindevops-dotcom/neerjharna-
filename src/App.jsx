import { useState, useCallback, useEffect } from 'react'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import HeroCanvas from './components/HeroCanvas'
import AboutSection from './components/AboutSection'
import HighlightsSection from './components/HighlightsSection'
import QuickFacts from './components/QuickFacts'
import SeasonsSection from './components/SeasonsSection'
import ActivitiesSection from './components/ActivitiesSection'
import TipsSection from './components/TipsSection'
import NearbySection from './components/NearbySection'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

export default function App() {
  const [loadProgress, setLoadProgress] = useState(0)
  const [isReady, setIsReady] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  const handleLoadProgress = useCallback((progress) => {
    setLoadProgress(progress)
  }, [])

  const handleLoadComplete = useCallback(() => {
    setIsReady(true)
  }, [])

  // Track overall scroll progress for the progress bar
  useEffect(() => {
    if (!isReady) return

    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      const current = window.scrollY
      setScrollProgress(total > 0 ? current / total : 0)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isReady])

  return (
    <>
      <LoadingScreen progress={loadProgress} onComplete={handleLoadComplete} />

      {/* Scroll progress bar */}
      <div className="scroll-progress" style={{ opacity: isReady ? 1 : 0 }}>
        <div
          className="scroll-progress__bar"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <Navbar />

      <main>
        <HeroCanvas onLoadProgress={handleLoadProgress} />
        <AboutSection />
        <HighlightsSection />
        <QuickFacts />
        <SeasonsSection />
        <ActivitiesSection />
        <TipsSection />
        <NearbySection />
        <CTASection />
      </main>

      <Footer />
    </>
  )
}
