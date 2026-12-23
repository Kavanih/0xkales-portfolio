import NextStep from './NextStep'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import DitherVideo from './DitherVideo'
import ProofLinks from './ProofLinks'
import { MORE, PROJECTS, poster, reel } from '../data/projects'
import { beep } from '../lib/arcade'

export default function Projects() {
  const [params, setParams] = useSearchParams()
  const found = PROJECTS.findIndex(p => p.slug === params.get('game'))
  const [index, setIndex] = useState(Math.max(0, found))
  const [locked, setLocked] = useState(true)
  const [hover, setHover] = useState(false)
  const strip = useRef<HTMLDivElement>(null)
  const p = PROJECTS[index]
  const color = locked || hover

  const pick = useCallback((i: number) => {
    const next = (i + PROJECTS.length) % PROJECTS.length
    setIndex(next)
    setParams({ game: PROJECTS[next].slug }, { replace: true })
    beep(330 + next * 40)
  }, [setParams])

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.target as Element).closest('input, textarea')) return
      if (e.key === 'ArrowRight') { e.preventDefault(); pick(index + 1) }
      if (e.key === 'ArrowLeft') { e.preventDefault(); pick(index - 1) }
      if (e.key.toLowerCase() === 'c' && !e.metaKey && !e.ctrlKey) setLocked(l => !l)
    }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [index, pick])

  useEffect(() => {
    const row = strip.current, card = row?.children[index] as HTMLElement | undefined
    if (row && card) row.scrollTo({ left: card.offsetLeft - row.clientWidth / 2 + card.clientWidth / 2, behavior: 'smooth' })
  }, [index])

  return (
    <section className="page">
      <div className="wrap wrap-wide">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="title">Pick a project</h1>
          <p className="label text-mute"><span className="hidden lg:inline">ARROW KEYS TO BROWSE, C FOR BLACK AND WHITE</span><span className="lg:hidden">TAP A PROJECT BELOW</span></p>
        </div>

        <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)] lg:gap-10">
          <div className="min-w-0">
            <div className="frame" onPointerEnter={e => e.pointerType === 'mouse' && setHover(true)} onPointerLeave={() => setHover(false)}>
              <div className="inner relative">
                <DitherVideo src={reel(p.slug)} poster={poster(p.slug)} color={color} label={`${p.title} preview`} />
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-2">
              <button type="button" className="label invert-hover min-h-[44px] border-[3px] border-white px-4" onClick={() => pick(index - 1)} aria-label="Previous project">PREV</button>
              <button type="button" className={`label min-h-[44px] border-[3px] border-white px-4 ${locked ? 'bg-white text-black' : ''}`} aria-pressed={locked} onClick={() => setLocked(l => !l)}>COLOR {locked ? 'ON' : 'OFF'}</button>
              <button type="button" className="label invert-hover min-h-[44px] border-[3px] border-white px-4" onClick={() => pick(index + 1)} aria-label="Next project">NEXT</button>
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.article key={p.slug} aria-live="polite" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.16 }} className="min-w-0">
              <p className="label text-mute">{p.genre.toUpperCase()}</p>
              <h2 className="display mt-3 text-[clamp(18px,2.2vw,28px)]">{p.title}</h2>
              <p className="mt-4">{p.pitch}</p>
              <ul className="mt-5 space-y-2">
                {p.points.map(x => <li key={x} className="flex gap-3"><span className="mt-[.5em] h-2 w-2 shrink-0 bg-white" aria-hidden="true" />{x}</li>)}
              </ul>
              <dl className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-1 border-t-[3px] border-line pt-5 text-[15px]">
                <dt className="text-mute">Role</dt><dd>{p.role}</dd>
                <dt className="text-mute">Year</dt><dd>{p.year}</dd>
                <dt className="text-mute">Built with</dt><dd>{p.stack.join(', ')}</dd>
              </dl>
              {p.url
                ? <a className="btn btn-fill mt-7" href={p.url} target="_blank" rel="noopener noreferrer" onClick={() => beep(880)}>OPEN LIVE SITE</a>
                : null}
              <ProofLinks slug={p.slug} />
              {p.note && <p className="mt-6 text-[15px] text-mute">{p.note}</p>}
            </motion.article>
          </AnimatePresence>
        </div>

        <div ref={strip} data-no-turn className="relative mt-12 flex gap-3 overflow-x-auto pb-4" aria-label="All projects">
          {PROJECTS.map((x, i) => (
            <button key={x.slug} type="button" onClick={() => pick(i)} aria-pressed={i === index} className={`w-[156px] shrink-0 border-[3px] p-1 text-left transition-transform ${i === index ? 'border-white bg-white text-black' : 'border-line hover:-translate-y-1 hover:border-white'}`}>
              <img src={poster(x.slug)} alt="" width={640} height={400} className="aspect-[8/5] w-full object-cover" style={{ filter: 'grayscale(1) contrast(1.5)' }} />
              <span className="label block truncate px-1 py-2">{x.title}</span>
            </button>
          ))}
        </div>

        <h2 className="display mt-16 text-lg">More projects</h2>
        <ul className="mt-6 border-t-[3px] border-white">
          {MORE.map(m => {
            const row = <><span className="font-semibold">{m.title}</span><span className="sm:col-span-1">{m.what}</span><span className="label self-center">{m.url ? 'OPEN' : ''}</span></>
            const cls = 'grid min-h-[56px] gap-x-6 px-2 py-3 sm:grid-cols-[220px_minmax(0,1fr)_60px] sm:items-center'
            return <li key={m.title} className="border-b border-line">{m.url ? <a href={m.url} target="_blank" rel="noopener noreferrer" className={`${cls} invert-hover`}>{row}</a> : <div className={cls}>{row}</div>}</li>
          })}
        </ul>
        <NextStep text="Want one of these for your team?" />
      </div>
    </section>
  )
}
