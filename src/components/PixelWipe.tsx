import { useEffect, useRef, useState } from 'react'
import { useLocation, type Location } from 'react-router-dom'
import { reducedMotion } from '../lib/arcade'

const COVER = 380, CLEAR = 460

/** Covers the screen in blocks, swaps the page behind them, then clears in the same direction. */
export function usePixelWipe(direction: React.MutableRefObject<number>) {
  const location = useLocation()
  const [shown, setShown] = useState<Location>(location)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (location.pathname === shown.pathname) return
    const c = canvas.current
    const swap = () => { window.scrollTo(0, 0); setShown(location) }
    if (!c || reducedMotion()) { swap(); return }
    const size = Math.max(32, Math.round(innerWidth / 26))
    const cols = Math.ceil(innerWidth / size), rows = Math.ceil(innerHeight / size)
    c.width = cols; c.height = rows
    const ctx = c.getContext('2d')!
    const order = Array.from({ length: cols * rows }, (_, i) => {
      const y = Math.floor(i / cols) / rows
      return (direction.current > 0 ? 1 - y : y) * 0.65 + Math.random() * 0.35
    })
    const start = performance.now()
    let raf = 0, swapped = false
    const frame = (now: number) => {
      const t = now - start
      const k = t < COVER ? t / COVER : (t - COVER) / CLEAR
      if (t >= COVER && !swapped) { swapped = true; swap() }
      ctx.clearRect(0, 0, cols, rows)
      order.forEach((o, i) => {
        if (t < COVER ? o > k : o < k) return
        ctx.fillStyle = (t < COVER ? k - o : o - k) < 0.12 ? '#f4f4ef' : '#050505'
        ctx.fillRect(i % cols, Math.floor(i / cols), 1, 1)
      })
      if (t < COVER + CLEAR) raf = requestAnimationFrame(frame)
      else ctx.clearRect(0, 0, cols, rows)
    }
    raf = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(raf); ctx.clearRect(0, 0, cols, rows); if (!swapped) swap() }
    // The wipe must survive the page swap it causes, so `shown` is left out on purpose.
  }, [location.pathname])

  const overlay = <canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 h-full w-full" style={{ imageRendering: 'pixelated' }} />
  return { shown, overlay }
}
