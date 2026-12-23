import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RESUME } from '../data/career'

const PATHS = [
  { key: 'role', title: 'Hire me full time', text: 'Remote, open to teams anywhere. Best fit:', items: ['Senior full stack or backend', 'Fintech and payments', 'AI product engineering', 'Blockchain and wallets'] },
  { key: 'project', title: 'Bring me a project', text: 'From a first version to a rescue job. I can take on:', items: ['Payment and admin platforms', 'AI agents that use your tools', 'Smart contracts and security checks', 'Web apps and browser extensions'] },
]

/** Two doors, one for employers and one for freelance clients. */
export default function WorkWithMe() {
  return (
    <section className="border-t-[3px] border-white">
      <div className="grid md:grid-cols-2">
        {PATHS.map((p, i) => (
          <motion.div key={p.key} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: i * 0.1, duration: 0.4 }}
            className={`flex flex-col px-[6vw] py-16 lg:py-24 ${i === 0 ? 'bg-white text-black' : 'bg-black text-white'}`}>
            <h2 className="display text-[clamp(20px,2.3vw,34px)] leading-[1.45]">{p.title}</h2>
            <p className="mt-6 text-lg">{p.text}</p>
            <ul className="mt-5 space-y-3 text-lg">
              {p.items.map(x => <li key={x} className="flex gap-4"><span className="mt-[.5em] h-3 w-3 shrink-0 bg-current" aria-hidden="true" />{x}</li>)}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4 md:mt-auto md:pt-10">
              <Link to={`/contact?for=${p.key}`} className={`btn ${i === 0 ? '!border-black bg-black text-white' : 'btn-fill'}`}>{i === 0 ? 'TALK ABOUT A ROLE' : 'START A PROJECT'}</Link>
              {i === 0 && <a href={RESUME} download className="btn">RESUME</a>}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
