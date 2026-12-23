import NextStep from './NextStep'
import Invaders from './Invaders'
import { ALSO, SKILLS } from '../data/career'

export default function Skills() {
  return (
    <section className="page">
      <div className="wrap">
        <h1 className="title">Skills, with receipts</h1>
        <p className="mt-6 max-w-[56ch] text-lg">No made up percentages. Each skill sits next to the work where I used it.</p>
        <div className="mt-12 grid gap-x-12 gap-y-12 md:grid-cols-2">
          {SKILLS.map(s => (
            <div key={s.label}>
              <h2 className="display border-b-[3px] border-white pb-4 text-sm">{s.label}</h2>
              <dl>
                {s.items.map(([skill, proof]) => (
                  <div key={skill} className="invert-hover flex flex-wrap justify-between gap-x-6 border-b border-line px-2 py-3">
                    <dt className="font-semibold">{skill}</dt><dd>{proof}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <h2 className="display mt-14 text-sm">Also in the toolbox</h2>
        <ul className="mt-5 flex flex-wrap gap-3">{ALSO.map(x => <li key={x} className="border-[3px] border-line px-3 py-1">{x}</li>)}</ul>
        <h2 className="title mt-24">Bonus stage</h2>
        <p className="mt-4 max-w-[60ch] text-mute">Clear the bugs before they reach production. Arrow keys and space on a keyboard, or drag on a touch screen.</p>
        <Invaders />
        <NextStep text="Need these skills on your side?" />
      </div>
    </section>
  )
}
