import { useEffect, useState } from 'react'
import { PROJECTS, poster } from '../data/projects'

const image = (src: string) => new Promise<void>(done => {
  const i = new Image()
  i.onload = i.onerror = () => done()
  i.src = src
})

const COVERS = PROJECTS.slice(0, 3)

/** Short power on screen. The bar tracks the font and first covers as they really load. */
export default function Loader({ onDone }: { onDone: () => void }) {
  const total = COVERS.length + 1
  const [count, setCount] = useState(0)

  useEffect(() => {
    let live = true
    // Start fetching the 3D cabinet now, without waiting for it.
    import('../three/cabinet').catch(() => {})
    const tick = () => { if (live) setCount(c => c + 1) }
    const jobs = [document.fonts.load('16px "Press Start 2P"').then(tick, tick), ...COVERS.map(p => image(poster(p.slug)).then(tick))]
    const cap = new Promise(r => setTimeout(r, 1200))
    const floor = new Promise(r => setTimeout(r, 300))
    Promise.all([Promise.race([Promise.all(jobs), cap]), floor]).then(() => { if (live) onDone() })
    window.addEventListener('keydown', onDone)
    window.addEventListener('pointerdown', onDone)
    return () => { live = false; window.removeEventListener('keydown', onDone); window.removeEventListener('pointerdown', onDone) }
  }, [])

  const lit = Math.round((count / total) * 16)
  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-black px-6" role="status" aria-label="Loading">
      <div className="w-full max-w-sm">
        <p className="display text-center text-[clamp(24px,8vw,40px)]">KALES</p>
        <div className="label mt-12 space-y-3">
          <p className="flex justify-between"><span>DISPLAY</span><span>{count > 0 ? 'OK' : '...'}</span></p>
          <p className="flex justify-between"><span>COVER ART</span><span>{Math.max(0, count - 1)}/{COVERS.length}</span></p>
        </div>
        <div className="mt-6 flex gap-1 border-[3px] border-white p-1">
          {Array.from({ length: 16 }, (_, i) => <span key={i} className="h-4 flex-1" style={{ background: i < lit ? 'var(--white)' : 'transparent' }} />)}
        </div>
        <p className="label blink mt-8 text-center text-mute">PRESS ANY KEY TO SKIP</p>
      </div>
    </div>
  )
}
