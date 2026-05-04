import { useState, useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_LINKS = [
  { label: 'About',      to: '/about' },
  { label: 'Projects',   to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Skills',     to: '/skills' },
  { label: 'Contact',    to: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 overflow-hidden ${
        scrolled
          ? 'bg-[#020409]/80 backdrop-blur-xl border-b border-[#1a2040]/60 shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      {/* Scroll progress line */}
      <div
        className="absolute top-0 left-0 h-[2px] z-50"
        style={{ width: `${progress}%`, background: 'linear-gradient(90deg,#00d4ff,#8b5cf6,#06ffd4)', boxShadow: '0 0 8px #00d4ff80', transition: 'width 0.1s linear' }}
      />

      <nav className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="mono text-lg font-bold gradient-text tracking-widest hover:opacity-80 transition-opacity"
        >
          0xKALES
        </button>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-all duration-200 hover:text-[#00d4ff] ${isActive ? 'text-[#00d4ff]' : 'text-slate-400'}`
              }
              style={({ isActive }) => isActive ? { textShadow: '0 0 12px rgba(0,212,255,0.5)' } : {}}
            >
              {link.label}
            </NavLink>
          ))}
          <a href="mailto:kavaniih@proton.me" className="btn-primary text-sm py-2 px-5">
            Hire Me
          </a>
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <motion.span animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} className="block w-5 h-0.5 bg-slate-400 origin-center transition-all" />
          <motion.span animate={menuOpen ? { opacity: 0 } : { opacity: 1 }} className="block w-5 h-0.5 bg-slate-400" />
          <motion.span animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} className="block w-5 h-0.5 bg-slate-400 origin-center transition-all" />
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#020409]/95 backdrop-blur-xl border-b border-[#1a2040]/60"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {NAV_LINKS.map(link => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `text-left text-sm font-medium py-1 transition-colors ${isActive ? 'text-[#00d4ff]' : 'text-slate-300 hover:text-[#00d4ff]'}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <a href="mailto:kavaniih@proton.me" className="btn-primary text-sm w-fit">Hire Me</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
