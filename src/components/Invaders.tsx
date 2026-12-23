import { useEffect, useRef, useState } from 'react'
import { beep, saveBest, useArcade } from '../lib/arcade'

const W = 480, H = 300
const BUG = [[0x24, 0x7e, 0xdb, 0xff, 0x5a, 0x81], [0x18, 0x3c, 0x7e, 0xdb, 0x24, 0x42], [0x42, 0x3c, 0x7e, 0xdb, 0xbd, 0x24]]
type Phase = 'ready' | 'play' | 'over'

/** A small shooter. Bugs march down, each wave is faster than the last. */
export default function Invaders() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<Phase>('ready')
  const [score, setScore] = useState(0)
  const { best } = useArcade()

  useEffect(() => {
    const g = canvas.current!.getContext('2d')!
    const sprite = (rows: number[], x: number, y: number, s: number) => rows.forEach((r, j) => { for (let i = 0; i < 8; i++) if ((r >> (7 - i)) & 1) g.fillRect(x + i * s, y + j * s, s, s) })
    const swarm = () => Array.from({ length: 32 }, (_, i) => ({ x: 40 + (i % 8) * 46, y: 30 + Math.floor(i / 8) * 28, k: Math.floor(i / 8) % 3, alive: true }))
    let bugs = swarm(), shots: number[][] = [], bombs: number[][] = [], bits: number[][] = []
    let x = W / 2, dir = 1, wave = 1, lives = 3, points = 0, cool = 0, safe = 0, raf = 0, last = performance.now(), step = 0
    const held = new Set<string>()

    const draw = () => {
      g.fillStyle = '#050505'; g.fillRect(0, 0, W, H)
      g.fillStyle = '#f4f4ef'
      bugs.forEach(b => b.alive && sprite(BUG[b.k], b.x, b.y + (Math.floor(step * 3) % 2), 3))
      if (safe <= 0 || Math.floor(safe * 10) % 2) sprite([0x18, 0x18, 0x7e, 0xff, 0xff], x - 12, H - 24, 3)
      shots.forEach(s => g.fillRect(s[0] - 1.5, s[1], 3, 9))
      bombs.forEach(b => g.fillRect(b[0] - 3, b[1], 6, 6))
      bits.forEach(b => g.fillRect(b[0], b[1], 3, 3))
      for (let i = 0; i < lives; i++) g.fillRect(10 + i * 14, 10, 9, 9)
      g.font = '10px "Press Start 2P"'; g.textAlign = 'right'; g.fillText(`WAVE ${wave}`, W - 10, 20)
    }
    draw()
    if (phase !== 'play') return

    const end = () => { saveBest(points); setScore(points); setPhase('over'); beep(110, 400) }
    const burst = (bx: number, by: number) => { for (let i = 0; i < 12; i++) bits.push([bx, by, Math.random() * 200 - 100, Math.random() * 200 - 100, 0.4]) }
    const frame = (now: number) => {
      const dt = Math.min(0.04, (now - last) / 1000); last = now; step += dt; cool -= dt; safe -= dt
      if (held.has('ArrowLeft')) x -= 230 * dt
      if (held.has('ArrowRight')) x += 230 * dt
      x = Math.max(14, Math.min(W - 14, x))
      if (held.has(' ') && cool <= 0) { shots.push([x, H - 32]); cool = 0.28; beep(900, 40) }

      const alive = bugs.filter(b => b.alive)
      const speed = (22 + wave * 9) * (1 + (32 - alive.length) / 14)
      let turn = false
      alive.forEach(b => { b.x += dir * speed * dt; if ((dir > 0 && b.x > W - 32) || (dir < 0 && b.x < 8)) turn = true })
      if (turn) { dir *= -1; alive.forEach(b => { b.y += 12 }) }
      if (alive.length && Math.random() < dt * (0.7 + wave * 0.3)) { const b = alive[Math.floor(Math.random() * alive.length)]; bombs.push([b.x + 12, b.y + 20]) }

      shots.forEach(s => { s[1] -= 380 * dt })
      bombs.forEach(b => { b[1] += (110 + wave * 14) * dt })
      bits.forEach(b => { b[0] += b[2] * dt; b[1] += b[3] * dt; b[4] -= dt })
      shots = shots.filter(s => {
        const hit = alive.find(b => b.alive && s[0] > b.x - 2 && s[0] < b.x + 26 && s[1] > b.y - 4 && s[1] < b.y + 20)
        if (hit) { hit.alive = false; points += 10 * wave; setScore(points); burst(hit.x + 12, hit.y + 9); beep(220, 80) }
        return !hit && s[1] > -10
      })
      bombs = bombs.filter(b => {
        if (safe <= 0 && b[1] > H - 26 && Math.abs(b[0] - x) < 14) { lives--; safe = 1.4; burst(x, H - 18); beep(90, 200); return false }
        return b[1] < H
      })
      bits = bits.filter(b => b[4] > 0)
      if (!alive.some(b => b.alive)) { wave++; bugs = swarm(); bombs = []; dir = 1; beep(1200, 200) }
      draw()
      if (lives <= 0 || alive.some(b => b.alive && b.y > H - 48)) { end(); return }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    const el = box.current!
    const keys = ['ArrowLeft', 'ArrowRight', ' ']
    const down = (e: KeyboardEvent) => { if (keys.includes(e.key)) { e.preventDefault(); held.add(e.key) } }
    const up = (e: KeyboardEvent) => held.delete(e.key)
    const aim = (e: PointerEvent) => { const r = canvas.current!.getBoundingClientRect(); x = ((e.clientX - r.left) / r.width) * W }
    const press = (e: PointerEvent) => { held.add(' '); aim(e) }
    const lift = () => held.clear()
    addEventListener('keydown', down); addEventListener('keyup', up); addEventListener('blur', lift)
    el.addEventListener('pointerdown', press); el.addEventListener('pointermove', aim); addEventListener('pointerup', lift); addEventListener('pointercancel', lift)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('keydown', down); removeEventListener('keyup', up); removeEventListener('blur', lift)
      el.removeEventListener('pointerdown', press); el.removeEventListener('pointermove', aim); removeEventListener('pointerup', lift); removeEventListener('pointercancel', lift)
    }
  }, [phase])

  return (
    <div className="mx-auto mt-8 max-w-[860px]" data-no-turn>
      <div className="label mb-3 flex justify-between"><span>SCORE {String(score).padStart(5, '0')}</span><span>HI {String(best).padStart(5, '0')}</span></div>
      <div className="frame">
        <div ref={box} className="inner relative" style={{ touchAction: phase === 'play' ? 'none' : 'auto' }}>
          <canvas ref={canvas} width={W} height={H} className="block w-full" style={{ imageRendering: 'pixelated' }} role="img" aria-label="Bug shooter game" />
          {phase !== 'play' && (
            <div className="absolute inset-0 grid place-content-center justify-items-center gap-5 pt-24 text-center">
              {phase === 'over' && <p className="display bg-black px-4 py-2 text-lg sm:text-2xl">Game over</p>}
              <button type="button" className="btn btn-fill" onClick={e => { e.currentTarget.blur(); setScore(0); setPhase('play') }}>{phase === 'over' ? 'PLAY AGAIN' : 'START'}</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
