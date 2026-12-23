import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { ROUTES } from '../routes'
import { toggleSound, useArcade } from '../lib/arcade'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { sound, best } = useArcade()
  const links = ROUTES.slice(1)
  const style = ({ isActive }: { isActive: boolean }) => `label invert-hover flex min-h-[44px] items-center px-3 ${isActive ? 'bg-white text-black' : ''}`
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b-[3px] border-white bg-black">
      <div className="wrap wrap-wide flex h-16 items-center justify-between gap-4">
        <NavLink to="/" className="display flex min-h-[44px] items-center text-sm" onClick={() => setOpen(false)}>KALES</NavLink>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map(l => <NavLink key={l.path} to={l.path} className={style}>{l.label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-1">
          <span className="label hidden px-3 text-mute sm:block">HI {String(best).padStart(5, '0')}</span>
          <button type="button" className="label invert-hover min-h-[44px] px-3" aria-pressed={sound} onClick={toggleSound}>SOUND {sound ? 'ON' : 'OFF'}</button>
          <button type="button" className="label invert-hover min-h-[44px] px-3 lg:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(o => !o)}>{open ? 'CLOSE' : 'MENU'}</button>
        </div>
      </div>
      {open && (
        <nav id="menu" className="wrap border-t-[3px] border-white py-3 lg:hidden" aria-label="Main">
          {links.map(l => <NavLink key={l.path} to={l.path} className={style} onClick={() => setOpen(false)}>{l.label}</NavLink>)}
        </nav>
      )}
    </header>
  )
}
