import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import DitherVideo from './DitherVideo'
import ProofLinks from './ProofLinks'
import { CASES } from '../data/cases'
import { PROJECTS, poster, reel } from '../data/projects'

const title = (slug: string) => PROJECTS.find(p => p.slug === slug)?.title ?? slug
const note = (slug: string) => PROJECTS.find(p => p.slug === slug)?.note

/** One screen stays put on wide displays and changes reel as each story scrolls past. */
export default function CaseStories() {
  const [active, setActive] = useState(0)
  const list = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const eye = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)) })
    }, { rootMargin: '-50% 0px -50% 0px' })
    list.current!.querySelectorAll('article').forEach(a => eye.observe(a))
    return () => eye.disconnect()
  }, [])

  const screen = (slug: string) => (
    <>
      <div className="frame"><div className="inner"><DitherVideo src={reel(slug)} poster={poster(slug)} color label={`${title(slug)} preview`} /></div></div>
      {note(slug) && <p className="mt-3 text-[15px] text-mute">{note(slug)}</p>}
    </>
  )
  return (
    <section className="border-t-[3px] border-white py-20 lg:pb-0">
      <div className="wrap wrap-wide">
        <h2 className="title max-w-[20ch]">Proof, not promises</h2>
        <div className="lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-10">
          <div className="hidden lg:block">
            <div className="sticky top-16 flex h-[calc(100svh-64px)] flex-col justify-center">
              {screen(CASES[active].slug)}
              <div className="mt-5 flex gap-2" aria-hidden="true">
                {CASES.map((c, i) => <span key={c.slug} className="h-3 flex-1 border-[3px] border-white" style={{ background: i <= active ? 'var(--white)' : 'transparent' }} />)}
              </div>
            </div>
          </div>
          <div ref={list}>
            {CASES.map((c, i) => (
              <article key={c.slug} data-i={i} className="flex flex-col justify-center py-10 lg:min-h-[calc(100svh-64px)]">
                <div className="mb-8 lg:hidden">{screen(c.slug)}</div>
                <p className="label text-mute">{title(c.slug).toUpperCase()}</p>
                <h3 className="display mt-4 text-[clamp(16px,1.6vw,22px)] leading-[1.6]">{c.headline}</h3>
                <dl className="mt-6 space-y-4">
                  {[['Problem', c.problem], ['What I built', c.built], ['Proof', c.proof]].map(([k, v]) => (
                    <div key={k} className="border-l-[3px] border-white pl-4"><dt className="text-sm text-mute">{k}</dt><dd>{v}</dd></div>
                  ))}
                </dl>
                <ProofLinks slug={c.slug} />
                <Link to={`/projects?game=${c.slug}`} className="btn mt-7 self-start">SEE DETAILS</Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
