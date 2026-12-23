import { Link } from 'react-router-dom'

/** Closing strip, so no page ends without a way to get in touch. */
export default function NextStep({ text }: { text: string }) {
  return (
    <aside className="mt-24 flex flex-wrap items-center justify-between gap-x-10 gap-y-7 bg-white p-7 text-black sm:p-10">
      <p className="display max-w-[24ch] text-[clamp(16px,1.9vw,26px)] leading-[1.55]">{text}</p>
      <div className="flex flex-wrap gap-4">
        <Link to="/contact?for=role" className="btn !border-black bg-black text-white">HIRE ME</Link>
        <Link to="/contact?for=project" className="btn">START A PROJECT</Link>
      </div>
    </aside>
  )
}
