import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { animate, useReducedMotion } from 'framer-motion'
import DitherVideo from './DitherVideo'
import { MORE, PROJECTS, poster, reel } from '../data/projects'
import { NAME, RESUME } from '../data/career'
import { beep } from '../lib/arcade'

const GLYPHS = '#$%&/<>[]{}01XO'
const LIVE = [...PROJECTS, ...MORE].filter(p => p.url).length

/** Letters scramble, then lock in from left to right. */
function Decode({ text, delay = 0 }: { text: string; delay?: number }) {
  const calm = useReducedMotion()
  const [out, setOut] = useState(calm ? text : '')
  useEffect(() => {
    if (calm) { setOut(text); return }
    const start = performance.now() + delay
    const id = setInterval(() => {
      const locked = Math.floor((performance.now() - start) / 70)
      setOut([...text].map((c, i) => (i < locked ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(''))
      if (locked >= text.length) clearInterval(id)
    }, 45)
    return () => clearInterval(id)
  }, [text, delay, calm])
  return <span className="inline-block">{out || '\u00a0'}</span>
}

function Count({ to }: { to: number }) {
  const calm = useReducedMotion()
  const [v, setV] = useState(calm ? to : 0)
  useEffect(() => {
    if (calm) { setV(to); return }
    const c = animate(0, to, { duration: 1.2, delay: 0.6, ease: 'easeOut', onUpdate: x => setV(Math.round(x)) })
    return () => c.stop()
  }, [to, calm])
  return <>{v}</>
}

export default function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [now, setNow] = useState(0)
  const [flat, setFlat] = useState(false)
  const [first, last] = NAME.toUpperCase().split(' ')

  useEffect(() => {
    let stop: (() => void) | undefined, gone = false
    Promise.all([import('../three/cabinet'), document.fonts.load('58px "Press Start 2P"')])
      .then(([m]) => { if (!gone && canvas.current) stop = m.startCabinet(canvas.current, setNow) })
      .catch(() => { if (!gone) setFlat(true) })
    return () => { gone = true; stop?.() }
  }, [])

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden pt-16">
      <div className="relative order-2 h-[400px] lg:absolute lg:inset-0 lg:h-auto">
        {flat ? (
          // Browsers without WebGL get a flat screen in place of the 3D cabinet.
          <div className="frame mx-4 lg:absolute lg:right-[5%] lg:top-1/2 lg:mx-0 lg:w-[42%] lg:-translate-y-1/2">
            <DitherVideo src={reel(PROJECTS[0].slug)} poster={poster(PROJECTS[0].slug)} color={false} label={`${PROJECTS[0].title} preview`} />
          </div>
        ) : <canvas ref={canvas} className="h-full w-full" style={{ imageRendering: 'pixelated' }} aria-hidden="true" />}
      </div>

      {/* The name inverts whatever it crosses, so it stays readable over the cabinet. */}
      <h1 className="display pointer-events-none relative z-10 order-3 -mt-14 px-[4vw] pb-8 text-[10.1vw] leading-[1.2] mix-blend-difference lg:mt-auto lg:whitespace-nowrap lg:text-[5.95vw]" aria-label={NAME}>
        <span aria-hidden="true"><Decode text={first} /> <Decode text={last} delay={300} /></span>
      </h1>

      <div className="pointer-events-none relative z-10 order-1 px-[4vw] pb-4 pt-8 lg:my-auto lg:py-6">
        <div className="pointer-events-auto lg:max-w-[50vw] 2xl:max-w-[820px]">
          <p className="label inline-block bg-white px-3 py-2 text-black">OPEN TO FULL TIME AND FREELANCE</p>
          <p className="display mt-6 text-[clamp(19px,2.35vw,40px)] leading-[1.5] [text-wrap:balance]">I build games, AI and payment systems, then try to break them first.</p>
          <p className="mt-5 max-w-[50ch] bg-black text-lg">I'm Maruf, a senior full stack engineer with 7+ years across fintech, AI and blockchain.</p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Link to="/projects" className="btn btn-fill" onClick={() => beep(660)}>SEE THE WORK</Link>
            <a href={RESUME} download className="btn bg-black" onClick={() => beep(440)}>DOWNLOAD RESUME</a>
          </div>
          <dl className="mt-9 flex flex-wrap gap-x-9 gap-y-4">
            <div className="flex flex-col-reverse bg-black"><dt className="text-sm text-mute">years building</dt><dd className="display text-xl sm:text-2xl"><Count to={7} />+</dd></div>
            <div className="flex flex-col-reverse bg-black"><dt className="text-sm text-mute">live sites to open</dt><dd className="display text-xl sm:text-2xl"><Count to={LIVE} /></dd></div>
            <Link to={`/projects?game=${PROJECTS[now].slug}`} className="flex min-h-[44px] flex-col-reverse bg-black"><span className="text-sm text-mute">on the screen now</span><span className="label underline decoration-2 underline-offset-4">{PROJECTS[now].title.toUpperCase()}</span></Link>
          </dl>
        </div>
      </div>
    </section>
  )
}
