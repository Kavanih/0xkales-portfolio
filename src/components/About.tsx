import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import WorkWithMe from './WorkWithMe'

// Each icon is an 8 by 8 sprite, one byte per row. The slug links to work that shows the service.
type Service = { icon: number[]; title: string; text: string; slug?: string; example?: string }
const SERVICES: Service[] = [
  { icon: [126, 129, 126, 129, 126, 129, 129, 126], title: 'Payment platforms', text: 'Wallets, bank accounts, conversion and payouts, with the approvals and audit logs a finance team asks for.', slug: 'rabapay', example: 'RabaPay' },
  { icon: [60, 126, 219, 255, 255, 189, 129, 102], title: 'AI that does the work', text: 'Agents that use your tools and data, with spending limits and guardrails so they cannot run wild.', slug: 'zetora', example: 'Zetora Wallet' },
  { icon: [24, 60, 126, 255, 255, 126, 60, 24], title: 'Smart contracts', text: 'Contracts and the app around them, on Ethereum style chains, Solana and Gno.', slug: 'majoroak', example: 'Major Oak City' },
  { icon: [255, 129, 189, 129, 177, 129, 255, 60], title: 'Trading tools', text: 'Live prices, automated strategies and account rules, in an interface people can follow.', slug: 'aegirmart', example: 'AEGIRMART' },
  { icon: [16, 56, 124, 254, 56, 56, 0, 254], title: 'Browser extensions', text: 'Your product inside the page your users already have open.', slug: 'clutch', example: 'Clutch' },
  { icon: [126, 255, 255, 231, 231, 255, 126, 24], title: 'Finding the weak spots', text: 'Contract checks and AI prompt attacks, run before a stranger does it for you.' },
]

function Sprite({ rows }: { rows: number[] }) {
  return (
    <svg viewBox="0 0 8 8" className="h-14 w-14" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
      {rows.flatMap((r, y) => Array.from({ length: 8 }, (_, x) => (r >> (7 - x)) & 1
        ? <motion.rect key={`${x}${y}`} x={x} y={y} width="1.02" height="1.02" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: Math.random() * 0.6, duration: 0.01 }} /> : null))}
    </svg>
  )
}

function Card({ a, i }: { a: Service; i: number }) {
  const box = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0), my = useMotionValue(0)
  const rotateY = useSpring(useTransform(mx, [-1, 1], [-9, 9]), { stiffness: 220, damping: 18 })
  const rotateX = useSpring(useTransform(my, [-1, 1], [9, -9]), { stiffness: 220, damping: 18 })
  return (
    <motion.div initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: (i % 3) * 0.08, duration: 0.4 }} style={{ perspective: 800 }}>
      <motion.div ref={box} style={{ rotateX, rotateY }} className="invert-hover h-full border-[3px] border-white bg-black p-6"
        onPointerMove={e => { const r = box.current!.getBoundingClientRect(); mx.set(((e.clientX - r.left) / r.width) * 2 - 1); my.set(((e.clientY - r.top) / r.height) * 2 - 1) }}
        onPointerLeave={() => { mx.set(0); my.set(0) }}>
        <Sprite rows={a.icon} />
        <h2 className="display mt-6 text-base">{a.title}</h2>
        <p className="mt-3">{a.text}</p>
        {a.slug && <Link to={`/projects?game=${a.slug}`} className="mt-4 inline-flex min-h-[44px] items-center font-semibold underline decoration-2 underline-offset-4">See {a.example}</Link>}
      </motion.div>
    </motion.div>
  )
}

export default function About() {
  return (
    <section className="page overflow-hidden !pb-0">
      <div className="wrap">
        <h1 className="title max-w-[18ch]">I build the whole machine</h1>
        <p className="mt-6 max-w-[62ch] text-lg">From the database to the button your customer presses. Here is what I can take off your hands.</p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((a, i) => <Card key={a.title} a={a} i={i} />)}
        </div>
      </div>
      <div className="mt-24"><WorkWithMe /></div>
    </section>
  )
}
