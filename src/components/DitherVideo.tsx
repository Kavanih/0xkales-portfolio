import { useEffect, useRef } from 'react'
import { dither } from '../lib/dither'
import { reducedMotion } from '../lib/arcade'

const W = 400, H = 250, CELL = 10
const REVEAL_MS = 350, BOOT_MS = 150
const CELLS = Array.from({ length: (W / CELL) * (H / CELL) }, () => Math.random())

/** Plays a reel through a live 1 bit dither. When `color` is on, the dither breaks away in blocks. */
export default function DitherVideo({ src, poster, color, label }: { src: string; poster: string; color: boolean; label: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const want = useRef(color)
  want.current = color

  useEffect(() => {
    const v = video.current!, ctx = canvas.current!.getContext('2d', { willReadFrequently: true })!
    const still = new Image()
    still.src = poster
    const calm = reducedMotion()
    let raf = 0, last = 0, reveal = calm && want.current ? 1 : 0, boot = calm ? 1 : 0, clear = false
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      const dt = last ? now - last : 16
      last = now
      const step = calm ? 1 : dt / REVEAL_MS
      reveal = want.current ? Math.min(1, reveal + step) : Math.max(0, reveal - step)
      boot = Math.min(1, boot + dt / BOOT_MS)
      if (reveal === 1) {
        if (!clear) { ctx.clearRect(0, 0, W, H); clear = true }
        return
      }
      clear = false
      const frame = v.readyState >= 2 ? v : still.complete && still.naturalWidth ? still : null
      if (!frame) return
      ctx.drawImage(frame, 0, 0, W, H)
      ctx.putImageData(dither(ctx.getImageData(0, 0, W, H)), 0, 0)
      CELLS.forEach((t, i) => {
        const x = (i % (W / CELL)) * CELL, y = Math.floor(i / (W / CELL)) * CELL
        if (t < reveal) ctx.clearRect(x, y, CELL, CELL)
        else if (t > boot) { ctx.fillStyle = '#050505'; ctx.fillRect(x, y, CELL, CELL) }
      })
    }
    // Reels only download, play and draw while they are near the screen.
    const eye = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      last = 0
      if (!e.isIntersecting) { v.pause(); return }
      if (!calm) v.play().catch(() => {})
      raf = requestAnimationFrame(loop)
    }, { rootMargin: '150px' })
    eye.observe(v)
    return () => { eye.disconnect(); cancelAnimationFrame(raf) }
  }, [src, poster])

  return (
    <div className="relative aspect-[8/5] w-full overflow-hidden bg-black">
      <video ref={video} key={src} src={src} poster={poster} muted loop playsInline preload="none" aria-label={label} className="absolute inset-0 h-full w-full object-cover" />
      <canvas ref={canvas} width={W} height={H} aria-hidden="true" className="absolute inset-0 h-full w-full" style={{ imageRendering: 'pixelated' }} />
    </div>
  )
}
