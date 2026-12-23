import { PROJECTS } from '../data/projects'

/** On chain records a visitor can open and check. */
export default function ProofLinks({ slug }: { slug: string }) {
  const links = PROJECTS.find(p => p.slug === slug)?.proof
  if (!links) return null
  return (
    <div className="mt-5">
      <p className="text-sm text-mute">Check it on chain</p>
      <ul className="flex flex-wrap gap-x-6">
        {links.map(l => <li key={l.url}><a href={l.url} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center font-semibold underline underline-offset-4">{l.label}</a></li>)}
      </ul>
    </div>
  )
}
