import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Cursor from './components/Cursor'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Home from './components/Home'
import { usePixelWipe } from './components/PixelWipe'
import { ROUTES } from './routes'
import { beep } from './lib/arcade'

const About = lazy(() => import('./components/About'))
const Projects = lazy(() => import('./components/Projects'))
const Experience = lazy(() => import('./components/Experience'))
const Skills = lazy(() => import('./components/Skills'))
const Contact = lazy(() => import('./components/Contact'))

const LOCK_MS = 1100

/** Scrolling past the end of a page moves to the next one, as on the original site. */
function usePageTurn() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const direction = useRef(1)
  const lockedUntil = useRef(0)

  useEffect(() => {
    lockedUntil.current = performance.now() + LOCK_MS
    const go = (dir: 1 | -1) => {
      if (performance.now() < lockedUntil.current) return
      const next = ROUTES[ROUTES.findIndex(r => r.path === pathname) + dir]
      if (!next) return
      lockedUntil.current = performance.now() + LOCK_MS
      direction.current = dir
      beep(dir > 0 ? 520 : 390)
      navigate(next.path)
    }
    const atTop = () => scrollY <= 2
    const atEnd = () => innerHeight + scrollY >= document.documentElement.scrollHeight - 2
    // Reaching the edge arms the turn, so one long scroll never skips a page.
    let edge = 0, since = 0
    const push = (dir: 1 | -1) => {
      if (!(dir > 0 ? atEnd() : atTop())) { edge = 0; return }
      if (edge !== dir) { edge = dir; since = performance.now(); return }
      if (performance.now() - since > 260) go(dir)
    }
    const wheel = (e: WheelEvent) => { if (Math.abs(e.deltaY) >= 8) push(e.deltaY > 0 ? 1 : -1) }
    let y0 = 0, x0 = 0, startEdge = 0
    const touchStart = (e: TouchEvent) => { y0 = e.touches[0].clientY; x0 = e.touches[0].clientX; startEdge = (atEnd() ? 1 : 0) | (atTop() ? 2 : 0) }
    const touchEnd = (e: TouchEvent) => {
      const dy = y0 - e.changedTouches[0].clientY, dx = x0 - e.changedTouches[0].clientX
      if (Math.abs(dy) < 90 || Math.abs(dx) > Math.abs(dy) || (e.target as Element).closest('[data-no-turn]')) return
      if (dy > 0 && startEdge & 1) go(1)
      else if (dy < 0 && startEdge & 2) go(-1)
    }
    const key = (e: KeyboardEvent) => {
      if (e.defaultPrevented || (e.target as Element).closest('input, textarea, [data-no-turn]')) return
      if (e.key === 'PageDown' && atEnd()) go(1)
      if (e.key === 'PageUp' && atTop()) go(-1)
    }
    addEventListener('wheel', wheel, { passive: true })
    addEventListener('touchstart', touchStart, { passive: true })
    addEventListener('touchend', touchEnd, { passive: true })
    addEventListener('keydown', key)
    return () => {
      removeEventListener('wheel', wheel)
      removeEventListener('touchstart', touchStart)
      removeEventListener('touchend', touchEnd)
      removeEventListener('keydown', key)
    }
  }, [pathname, navigate])
  return direction
}

function StageDots() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  return (
    <nav className="fixed right-2 top-1/2 z-20 hidden -translate-y-1/2 flex-col mix-blend-difference 2xl:flex" aria-label="Pages">
      {ROUTES.map(r => (
        <button key={r.path} type="button" onClick={() => navigate(r.path)} aria-label={r.label} aria-current={r.path === pathname ? 'page' : undefined} className="grid h-11 w-11 place-items-center">
          <span className="block border-[3px] border-white transition-all" style={{ width: r.path === pathname ? 20 : 10, height: r.path === pathname ? 20 : 10, background: r.path === pathname ? 'var(--white)' : 'transparent' }} />
        </button>
      ))}
    </nav>
  )
}

function Stage() {
  const direction = usePageTurn()
  const { shown, overlay } = usePixelWipe(direction)
  useEffect(() => {
    const page = ROUTES.find(r => r.path === shown.pathname)
    document.title = page && page.path !== '/' ? `${page.label} | Maruf Olarewaju` : 'Maruf Olarewaju | Senior full stack engineer'
  }, [shown.pathname])
  return (
    <>
      <main>
        <Suspense fallback={<div className="page" />}>
          <Routes location={shown}>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      {overlay}
    </>
  )
}

const seen = () => { try { return sessionStorage.getItem('kales:boot') === '1' } catch { return false } }

export default function App() {
  const [booted, setBooted] = useState(seen)
  const finish = () => {
    try { sessionStorage.setItem('kales:boot', '1') } catch { /* storage blocked */ }
    setBooted(true)
  }
  return (
    <>
      {booted ? (
        <BrowserRouter>
          <Navbar />
          <StageDots />
          <Stage />
        </BrowserRouter>
      ) : <Loader onDone={finish} />}
      <Cursor />
      <div className="crt" aria-hidden="true" />
    </>
  )
}
