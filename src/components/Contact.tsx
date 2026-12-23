import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { EMAIL, NAME, RESUME, SOCIALS } from '../data/career'
import { beep } from '../lib/arcade'

const TOPICS = [['role', 'A FULL TIME ROLE'], ['project', 'A PROJECT']] as const

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [params, setParams] = useSearchParams()
  const topic = params.get('for') === 'project' ? 'project' : 'role'
  const [opened, setOpened] = useState(false)

  // There is no mail server behind this site, so the form hands the message to the visitor's own mail app.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const subject = `${topic === 'role' ? 'Full time role' : 'Project'} enquiry from ${f.get('name')}`
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(String(f.get('message')))}`
    setOpened(true)
    beep(990, 120)
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { setCopied(false) }
  }

  return (
    <section className="page flex flex-col justify-between">
      <div className="wrap">
        <h1 className="display text-[clamp(24px,7.4vw,104px)] leading-[1.15]" aria-label="Let's build">
          {[..."LET'S BUILD"].map((c, i) => <motion.span key={i} aria-hidden="true" className="inline-block" initial={{ y: -120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.06, type: 'spring', stiffness: 380, damping: 16 }}>{c === ' ' ? '\u00a0' : c}</motion.span>)}
        </h1>
        <p className="mt-6 max-w-[58ch] text-lg">Hiring, or have something hard to build? Tell me about it. I usually reply within 24 hours.</p>
        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <form onSubmit={submit} className="space-y-5">
            <fieldset><legend className="label mb-2">THIS IS ABOUT</legend>
              <div className="flex flex-wrap gap-3">{TOPICS.map(([k, l]) => <button key={k} type="button" aria-pressed={topic === k} onClick={() => setParams({ for: k }, { replace: true })} className={`label min-h-[48px] border-[3px] border-white px-4 ${topic === k ? 'bg-white text-black' : ''}`}>{l}</button>)}</div>
            </fieldset>
            <div><label htmlFor="name" className="label mb-2 block">YOUR NAME</label><input id="name" name="name" required autoComplete="name" className="field" /></div>
            <div><label htmlFor="message" className="label mb-2 block">MESSAGE</label><textarea id="message" name="message" required rows={6} className="field resize-y" placeholder={topic === 'role' ? 'The role, the team and how to reach you' : 'What you need, by when, and your budget'} /></div>
            <button type="submit" className="btn btn-fill">OPEN IN MAIL APP</button>
            <p role="status" className="min-h-[1.6em] text-mute">{opened ? `If nothing opened, write to ${EMAIL} directly.` : ''}</p>
          </form>
          <div>
            <div className="border-[3px] border-white p-5">
              <p className="label text-mute">DIRECT LINE</p>
              <a href={`mailto:${EMAIL}`} className="mt-3 inline-flex min-h-[44px] items-center break-all text-lg font-semibold underline decoration-2 underline-offset-4">{EMAIL}</a>
              <button type="button" onClick={copy} className="label invert-hover mt-3 block min-h-[44px] border-[3px] border-white px-4" aria-live="polite">{copied ? 'COPIED' : 'COPY EMAIL'}</button>
            </div>
            <a href={RESUME} download className="btn mt-6 w-full">DOWNLOAD RESUME</a>
            <ul className="mt-9 border-t-[3px] border-white">
              {SOCIALS.map(s => <li key={s.label} className="border-b border-line"><a href={s.href} target="_blank" rel="noopener noreferrer" className="invert-hover flex min-h-[60px] items-center justify-between gap-4 px-3"><span className="font-semibold">{s.label}</span><span>{s.handle}</span></a></li>)}
            </ul>
          </div>
        </div>
        <footer className="mt-20 border-t-[3px] border-line pt-6 text-[15px] text-mute">Copyright {new Date().getFullYear()} {NAME}</footer>
      </div>
    </section>
  )
}
