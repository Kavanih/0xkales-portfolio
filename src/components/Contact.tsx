import { useRef, useState, FormEvent } from 'react'
import { motion, useInView } from 'framer-motion'

const SOCIALS = [
  {
    label: 'Twitter / X',
    handle: '@Kavaniih',
    href: 'https://twitter.com/Kavaniih',
    color: '#00d4ff',
    icon: 'M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z',
  },
  {
    label: 'LinkedIn',
    handle: 'Maruf Abdulsomad',
    href: 'https://www.linkedin.com/in/maruf-abdulsomad-820463245/',
    color: '#8b5cf6',
    icon: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  },
  {
    label: 'GitHub',
    handle: 'Kavanih',
    href: 'https://github.com/Kavanih',
    color: '#06ffd4',
    icon: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22',
  },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    // Simulate sending (replace with actual email service endpoint)
    setTimeout(() => {
      setStatus('sent')
      setFormState({ name: '', email: '', message: '' })
    }, 1200)
  }

  return (
    <section id="contact" className="relative py-32 bg-[#020409]">
      <div className="absolute inset-0 bg-radial-glow" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1a2040] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-tag mb-6 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff]" />
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-white mt-6 mb-6 leading-tight">
            Let's build something<br />
            <span className="gradient-text">valuable together</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            If you're building something complex—AI systems, Web3 platforms, scalable backends—
            I can help you execute it properly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Left — Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Direct email */}
            <div className="glass-card p-6 mb-6 group hover:border-[#00d4ff]/30 transition-all duration-300">
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'radial-gradient(ellipse at top left, rgba(0,212,255,0.04), transparent)' }}
              />
              <p className="mono text-xs text-slate-600 uppercase tracking-widest mb-2">Direct Email</p>
              <a
                href="mailto:kavaniih@proton.me"
                className="text-xl font-bold text-white hover:text-[#00d4ff] transition-colors flex items-center gap-3"
              >
                kavaniih@proton.me
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <p className="text-slate-500 text-sm mt-2">Typically responds within 24 hours</p>
            </div>

            {/* Availability */}
            <div className="glass-card p-6 mb-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-2 h-2 rounded-full bg-[#06ffd4] animate-pulse" />
                <p className="font-semibold text-white">Available for Projects</p>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Open to full-time roles, contract work, and consulting engagements in AI, Web3, and full-stack development.
              </p>
            </div>

            {/* Social links */}
            <div className="space-y-3">
              {SOCIALS.map((social, i) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-4 flex items-center gap-4 hover:border-current transition-all duration-300 group"
                  style={{ '--hover-color': social.color } as React.CSSProperties}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300"
                    style={{
                      background: `${social.color}12`,
                      border: `1px solid ${social.color}25`,
                      color: social.color,
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d={social.icon} />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{social.label}</p>
                    <p className="mono text-xs text-slate-500">{social.handle}</p>
                  </div>
                  <svg
                    className="ml-auto text-slate-700 group-hover:text-slate-400 transition-colors"
                    width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                  </svg>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right — Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-8">
              <h3 className="font-bold text-white text-lg mb-6">Send a Message</h3>

              <div className="space-y-5">
                <div>
                  <label className="mono text-xs text-slate-600 uppercase tracking-widest block mb-2">Name</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={e => setFormState(s => ({ ...s, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-lg text-sm text-white placeholder-slate-600 outline-none transition-all duration-200 focus:border-[#00d4ff]/50 focus:ring-1 focus:ring-[#00d4ff]/20"
                    style={{ background: 'rgba(26,32,64,0.4)', border: '1px solid rgba(26,32,64,0.8)' }}
                  />
                </div>

                <div>
                  <label className="mono text-xs text-slate-600 uppercase tracking-widest block mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={e => setFormState(s => ({ ...s, email: e.target.value }))}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-lg text-sm text-white placeholder-slate-600 outline-none transition-all duration-200 focus:border-[#00d4ff]/50 focus:ring-1 focus:ring-[#00d4ff]/20"
                    style={{ background: 'rgba(26,32,64,0.4)', border: '1px solid rgba(26,32,64,0.8)' }}
                  />
                </div>

                <div>
                  <label className="mono text-xs text-slate-600 uppercase tracking-widest block mb-2">Message</label>
                  <textarea
                    required
                    value={formState.message}
                    onChange={e => setFormState(s => ({ ...s, message: e.target.value }))}
                    placeholder="Tell me about your project..."
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg text-sm text-white placeholder-slate-600 outline-none resize-none transition-all duration-200 focus:border-[#00d4ff]/50 focus:ring-1 focus:ring-[#00d4ff]/20"
                    style={{ background: 'rgba(26,32,64,0.4)', border: '1px solid rgba(26,32,64,0.8)' }}
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={status === 'sending' || status === 'sent'}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary w-full justify-center py-3.5"
                >
                  {status === 'idle' && (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                      </svg>
                      Send Message
                    </>
                  )}
                  {status === 'sending' && (
                    <>
                      <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" opacity="0.25"/><path d="M12 2a10 10 0 0 1 10 10" opacity="0.75"/>
                      </svg>
                      Sending...
                    </>
                  )}
                  {status === 'sent' && (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      Message Sent!
                    </>
                  )}
                </motion.button>

                {status === 'sent' && (
                  <motion.p
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-sm text-[#06ffd4]"
                  >
                    I'll get back to you shortly.
                  </motion.p>
                )}
              </div>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-24 pt-8 border-t border-[#1a2040]/60 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <span className="mono text-lg font-bold gradient-text tracking-widest">0xKALES</span>
          <p className="mono text-xs text-slate-700">
            © {new Date().getFullYear()} Maruf Abdulsomad. Built with React, Three.js & precision.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#06ffd4] animate-pulse" />
            <span className="mono text-xs text-slate-600">Systems online</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
