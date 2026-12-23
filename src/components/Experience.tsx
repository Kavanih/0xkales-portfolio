import NextStep from './NextStep'
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { EDUCATION, JOBS, RESUME } from '../data/career'

export default function Experience() {
  const list = useRef<HTMLOListElement>(null)
  const calm = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 60%', 'end 60%'] })
  return (
    <section className="page">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h1 className="title">Experience</h1>
          <a href={RESUME} download className="btn btn-fill">DOWNLOAD RESUME</a>
        </div>
        <ol ref={list} className="relative mt-14 pl-8 md:pl-12">
          <span className="absolute inset-y-0 left-0 w-[6px] bg-line" aria-hidden="true" />
          <motion.span className="absolute inset-y-0 left-0 w-[6px] origin-top bg-white" style={{ scaleY: calm ? 1 : scrollYProgress }} aria-hidden="true" />
          {JOBS.map(j => (
            <motion.li key={j.company} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.3 }}
              className="grid gap-x-12 gap-y-4 border-b border-line py-9 first:pt-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
              <div>
                <h2 className="display text-[17px] leading-[1.6]">{j.company}</h2>
                <p className="mt-2 font-semibold">{j.role}</p>
                {j.dates && <p className="text-mute">{j.dates}</p>}
              </div>
              <ul className="space-y-2">
                {j.points.map(x => <li key={x} className="flex gap-3"><span className="mt-[.5em] h-2 w-2 shrink-0 bg-white" aria-hidden="true" />{x}</li>)}
              </ul>
            </motion.li>
          ))}
        </ol>
        <h2 className="title mt-20">Education</h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {EDUCATION.map(e => <li key={e.what} className="border-[3px] border-white p-6"><p className="font-semibold">{e.what}</p><p className="mt-2">{e.where}</p><p className="text-mute">{e.when}</p></li>)}
        </ul>
        <NextStep text="Your team could be next on this list" />
      </div>
    </section>
  )
}
