import { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronDown } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const TOTAL_FRAMES = 300
const FRAME_PATTERN = (i) => `/sequence/frame_${String(i).padStart(3, '0')}_delay-0.033s.png`

// Lerp factor — lower = smoother but laggier, higher = snappier
const LERP_FACTOR = 0.08

export default function HeroCanvas({ onLoadProgress }) {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const framesRef = useRef([])

  // Smooth interpolation state
  const targetFrameRef = useRef(0)       // Where scroll wants to be (integer frame)
  const currentFloatRef = useRef(0)      // Smoothly interpolated float position
  const lastDrawnFrameRef = useRef(-1)   // Last actually painted frame
  const rafIdRef = useRef(null)
  const isRunningRef = useRef(false)
  const progressRef = useRef(0)

  const [titleVisible, setTitleVisible] = useState(false)
  const [scrollHintVisible, setScrollHintVisible] = useState(false)
  const [discoverVisible, setDiscoverVisible] = useState(false)
  const [charsRevealed, setCharsRevealed] = useState(false)
  const [overlayOpacity, setOverlayOpacity] = useState(1)
  const [discoverOpacity, setDiscoverOpacity] = useState(0)

  const titleText = 'NEERJHARNA'

  // Draw a single image to canvas with responsive fitting
  const drawImage = useCallback((ctx, canvas, img) => {
    const cw = canvas.width
    const ch = canvas.height
    const iw = img.naturalWidth
    const ih = img.naturalHeight
    
    // For portrait screens (phones/tablets), use contain to prevent heavy zooming and quality loss.
    // For landscape screens (laptops), use cover.
    const isPortrait = ch > cw
    const scale = isPortrait
      ? Math.min(cw / iw, ch / ih)
      : Math.max(cw / iw, ch / ih)
      
    const sw = iw * scale
    const sh = ih * scale
    const sx = (cw - sw) / 2
    const sy = (ch - sh) / 2
    ctx.drawImage(img, sx, sy, sw, sh)
  }, [])

  // Render a specific frame index to canvas
  const renderFrame = useCallback((index) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const clampedIndex = Math.max(0, Math.min(index, TOTAL_FRAMES - 1))

    const frame = framesRef.current[clampedIndex]
    if (frame && frame.complete && frame.naturalWidth > 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      drawImage(ctx, canvas, frame)
      return
    }

    // Fallback: search for nearest loaded frame
    for (let offset = 1; offset < 20; offset++) {
      const before = framesRef.current[clampedIndex - offset]
      if (before && before.complete && before.naturalWidth > 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        drawImage(ctx, canvas, before)
        return
      }
      const after = framesRef.current[clampedIndex + offset]
      if (after && after.complete && after.naturalWidth > 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        drawImage(ctx, canvas, after)
        return
      }
    }
  }, [drawImage])

  // Continuous render loop with lerp for butter-smooth interpolation
  const startRenderLoop = useCallback(() => {
    if (isRunningRef.current) return
    isRunningRef.current = true

    const tick = () => {
      const target = targetFrameRef.current
      const current = currentFloatRef.current

      // Lerp toward target
      const diff = target - current
      if (Math.abs(diff) > 0.05) {
        currentFloatRef.current += diff * LERP_FACTOR
      } else {
        currentFloatRef.current = target
      }

      // Only repaint if the integer frame changed
      const frameToRender = Math.round(currentFloatRef.current)
      if (frameToRender !== lastDrawnFrameRef.current) {
        lastDrawnFrameRef.current = frameToRender
        renderFrame(frameToRender)
      }

      rafIdRef.current = requestAnimationFrame(tick)
    }

    rafIdRef.current = requestAnimationFrame(tick)
  }, [renderFrame])

  // Resize canvas with DPR awareness
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = window.innerWidth * dpr
    canvas.height = window.innerHeight * dpr
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    // Re-render current frame at new size
    renderFrame(Math.round(currentFloatRef.current))
  }, [renderFrame])

  // Load frames progressively
  useEffect(() => {
    const frames = []
    let loaded = 0
    const INITIAL_WAIT_FRAMES = 20; // Unblock loading screen quickly

    const updateProgress = () => {
      const percentage = Math.min((loaded / INITIAL_WAIT_FRAMES) * 100, 100)
      onLoadProgress(percentage)
    }

    const CONCURRENCY = 4
    let nextIndex = 1 // Start from 1 since 0 is loaded first

    const loadNext = () => {
      if (nextIndex >= TOTAL_FRAMES) return
      const index = nextIndex++
      const img = new Image()
      img.src = FRAME_PATTERN(index)
      
      const onComplete = () => {
        loaded++
        updateProgress()
        loadNext()
      }

      img.onload = () => {
        frames[index] = img
        onComplete()
      }
      img.onerror = onComplete
    }

    // Load first frame immediately for instant feedback
    const firstFrame = new Image()
    firstFrame.src = FRAME_PATTERN(0)
    
    const onFirstFrameComplete = () => {
      loaded++
      updateProgress()
      renderFrame(0)
      
      // Start loading the rest concurrently
      for (let i = 0; i < CONCURRENCY; i++) {
        loadNext()
      }
    }

    firstFrame.onload = () => {
      frames[0] = firstFrame
      onFirstFrameComplete()
    }
    firstFrame.onerror = onFirstFrameComplete
    
    framesRef.current = frames
  }, [onLoadProgress, renderFrame])

  // Setup GSAP ScrollTrigger + render loop
  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
    startRenderLoop()

    // ScrollTrigger — sets the TARGET frame, lerp loop handles the rest
    const scrollTrigger = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress
        progressRef.current = progress

        // Set target frame — the render loop will lerp toward it
        targetFrameRef.current = Math.min(
          Math.round(progress * (TOTAL_FRAMES - 1)),
          TOTAL_FRAMES - 1
        )

        // Title visibility: frames 0–35 (progress 0–0.12)
        const titleFade = progress < 0.12
        setTitleVisible(titleFade)
        setOverlayOpacity(titleFade ? Math.max(0, 1 - (progress / 0.12) * 0.6) : 0)

        if (progress > 0.015 && progress < 0.12) {
          setCharsRevealed(true)
        }

        // Scroll hint: only at very top
        setScrollHintVisible(progress < 0.03)

        // Discover CTA: frames 240–299 (progress 0.8–1.0)
        if (progress > 0.78) {
          setDiscoverVisible(true)
          setDiscoverOpacity(Math.min(1, (progress - 0.78) / 0.1))
        } else {
          setDiscoverVisible(false)
          setDiscoverOpacity(0)
        }
      }
    })

    // Initial title reveal
    const titleTimer = setTimeout(() => {
      setTitleVisible(true)
      setScrollHintVisible(true)
      setTimeout(() => setCharsRevealed(true), 600)
    }, 1200)

    return () => {
      scrollTrigger.kill()
      window.removeEventListener('resize', resizeCanvas)
      clearTimeout(titleTimer)
      isRunningRef.current = false
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current)
    }
  }, [resizeCanvas, startRenderLoop])

  return (
    <section className="hero" ref={containerRef} id="hero">
      <div className="hero__canvas-wrapper">
        <canvas ref={canvasRef} className="hero__canvas" />

        {/* Cinematic gradient overlays */}
        <div className="hero__vignette" />

        {/* Title overlay */}
        <div className="hero__overlay">
          <div
            className={`hero__title-group ${titleVisible ? 'visible' : ''}`}
            style={{ opacity: overlayOpacity }}
          >
            <div className="hero__pre-title">Discover the Hidden Cascade</div>
            <h1 className="hero__title" aria-label={titleText}>
              {titleText.split('').map((char, i) => (
                <span
                  key={i}
                  className={`hero__title-char ${charsRevealed ? 'revealed' : ''}`}
                  style={{ transitionDelay: `${i * 0.07}s` }}
                  aria-hidden="true"
                >
                  {char}
                </span>
              ))}
            </h1>
            <p className="hero__subtitle">
              Where Himalayan Waters Meet Peaceful Adventure
            </p>
          </div>
        </div>

        {/* Scroll hint */}
        <div className={`hero__scroll-hint ${scrollHintVisible ? 'visible' : ''}`}>
          <span className="hero__scroll-text">Scroll to explore</span>
          <div className="hero__scroll-line" />
        </div>

        {/* Discover CTA at end of sequence */}
        <div className="hero__overlay">
          <div
            className={`hero__discover-group ${discoverVisible ? 'visible' : ''}`}
            style={{ opacity: discoverOpacity }}
          >
            <h2 className="hero__discover-title">
              A Hidden Paradise<br />Awaits You
            </h2>
            <p className="hero__discover-subtitle">
              Crystal-clear mountain streams, lush Himalayan forests, and peaceful trekking trails
            </p>
            <a href="#about" className="btn-primary" style={{ pointerEvents: 'all' }}
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              <span>Explore Below</span>
              <ChevronDown size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
