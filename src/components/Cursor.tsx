import { useEffect, useRef } from 'react'
import { reducedMotion } from '../lib/arcade'

/** A square that trails the pointer and grows over anything clickable. The real pointer stays visible. */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || reducedMotion()) return
    const el = ring.current!
    let x = -99, y = -99, tx = -99, ty = -99, size = 26, goal = 26, raf = 0
    const move = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY
      goal = (e.target as Element).closest?.('a, button, input, textarea') ? 46 : 26
    }
    const down = () => { size = 70 }
    const loop = () => {
      raf = requestAnimationFrame(loop)
      x += (tx - x) * 0.2; y += (ty - y) * 0.2; size += (goal - size) * 0.2
      el.style.transform = `translate(${Math.round(x - size / 2)}px, ${Math.round(y - size / 2)}px)`
      el.style.width = el.style.height = `${Math.round(size)}px`
    }
    addEventListener('pointermove', move, { passive: true })
    addEventListener('pointerdown', down)
    loop()
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', move); removeEventListener('pointerdown', down) }
  }, [])
  return <div ref={ring} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[70] border-[3px] border-[#f4f4ef] mix-blend-difference" style={{ transform: 'translate(-99px,-99px)' }} />
}
