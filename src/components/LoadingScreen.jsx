import { useState, useEffect } from 'react'
import { Droplet } from 'lucide-react'

export default function LoadingScreen({ progress, onComplete }) {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    if (progress >= 100) {
      const timer = setTimeout(() => {
        setIsLoaded(true)
        setTimeout(onComplete, 800)
      }, 400)
      return () => clearTimeout(timer)
    }
  }, [progress, onComplete])

  return (
    <div className={`loading-screen ${isLoaded ? 'loaded' : ''}`} id="loading-screen">
      <Droplet className="loading-drop" size={28} strokeWidth={1.5} />
      <div className="loading-logo">NEERJHARNA</div>
      <div className="loading-bar-track">
        <div
          className="loading-bar-fill"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      <div className="loading-percent">{Math.round(progress)}%</div>
    </div>
  )
}
