import { useState, useEffect, useRef } from 'react'
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Cursor from './components/Cursor'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Contact from './components/Contact'

const ROUTES = ['/', '/about', '/projects', '/experience', '/skills', '/contact'] as const
const ROUTE_LABELS = ['Home', 'About', 'Projects', 'Experience', 'Skills', 'Contact'] as const
const TRANSITION_LOCK_MS = 1400

// Cinematic, direction-aware transition (slow + polished)
const pageVariants = {
  initial: (dir: number) => ({
    opacity: 0,
    y: dir > 0 ? 90 : -90,
    scale: 0.94,
    filter: 'blur(12px)',
  }),
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 1.05, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: (dir: number) => ({
    opacity: 0,
    y: dir > 0 ? -90 : 90,
    scale: 0.94,
    filter: 'blur(12px)',
    transition: { duration: 0.75, ease: [0.7, 0, 0.84, 0] as const },
  }),
}

function useFullPageScroll() {
  const location = useLocation()
  const navigate = useNavigate()
  const lockedRef = useRef(false)
  const directionRef = useRef(1)

  // Reset scroll to top on every route change
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [location.pathname])

  useEffect(() => {
    const go = (dir: 1 | -1) => {
      if (lockedRef.current) return
      const idx = ROUTES.indexOf(location.pathname as typeof ROUTES[number])
      if (idx === -1) return
      const next = (idx + dir + ROUTES.length) % ROUTES.length
      lockedRef.current = true
      directionRef.current = dir
      navigate(ROUTES[next])
      window.setTimeout(() => { lockedRef.current = false }, TRANSITION_LOCK_MS)
    }

    const atTop = () => window.scrollY <= 2
    const atBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2

    const onWheel = (e: WheelEvent) => {
      if (lockedRef.current) return
      if (Math.abs(e.deltaY) < 8) return
      if (e.deltaY > 0 && atBottom()) go(1)
      else if (e.deltaY < 0 && atTop()) go(-1)
    }

    let touchStartY = 0
    const onTouchStart = (e: TouchEvent) => { touchStartY = e.touches[0].clientY }
    const onTouchEnd = (e: TouchEvent) => {
      if (lockedRef.current) return
      const dy = touchStartY - e.changedTouches[0].clientY
      if (Math.abs(dy) < 60) return
      if (dy > 0 && atBottom()) go(1)
      else if (dy < 0 && atTop()) go(-1)
    }

    const onKey = (e: KeyboardEvent) => {
      if (lockedRef.current) return
      if ((e.key === 'ArrowDown' || e.key === 'PageDown') && atBottom()) go(1)
      else if ((e.key === 'ArrowUp' || e.key === 'PageUp') && atTop()) go(-1)
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('keydown', onKey)
    }
  }, [location.pathname, navigate])

  return directionRef
}

function SectionIndicator() {
  const location = useLocation()
  const navigate = useNavigate()
  const idx = ROUTES.indexOf(location.pathname as typeof ROUTES[number])
  if (idx === -1) return null

  return (
    <div
      className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-4"
      aria-label="Section navigation"
    >
      {ROUTES.map((r, i) => {
        const active = i === idx
        return (
          <button
            key={r}
            onClick={() => navigate(r)}
            className="group relative flex items-center justify-end"
            aria-label={`Go to ${ROUTE_LABELS[i]}`}
          >
            <span
              className="mono mr-3 text-[10px] uppercase tracking-[0.2em] transition-all duration-300"
              style={{
                color: active ? '#00e676' : '#334155',
                opacity: active ? 1 : 0,
                transform: active ? 'translateX(0)' : 'translateX(8px)',
              }}
            >
              {ROUTE_LABELS[i]}
            </span>
            <span
              className="block rounded-full transition-all duration-500"
              style={{
                width: active ? 10 : 6,
                height: active ? 10 : 6,
                background: active ? '#00e676' : '#1e293b',
                boxShadow: active ? '0 0 14px #00e67699, 0 0 28px #00e67644' : 'none',
              }}
            />
          </button>
        )
      })}
    </div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  const directionRef = useFullPageScroll()
  return (
    <AnimatePresence mode="wait" custom={directionRef.current}>
      <motion.main
        key={location.pathname}
        custom={directionRef.current}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        style={{ willChange: 'transform, opacity, filter' }}
      >
        <Routes location={location}>
          <Route path="/"           element={<Hero />} />
          <Route path="/about"      element={<About />} />
          <Route path="/projects"   element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/skills"     element={<Skills />} />
          <Route path="/contact"    element={<Contact />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3200)
    return () => clearTimeout(timer)
  }, [])

  if (loading) return (
    <>
      <div className="noise-overlay" aria-hidden="true" />
      <Loader />
    </>
  )

  return (
    <BrowserRouter>
      <Cursor />
      <div className="noise-overlay" aria-hidden="true" />
      <Navbar />
      <SectionIndicator />
      <AnimatedRoutes />
    </BrowserRouter>
  )
}

export default App
