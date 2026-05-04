import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const CAPABILITIES = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
      </svg>
    ),
    title: 'AI Automation Systems',
    desc: 'LLM integration, AI agents, n8n workflows, LangGraph, CrewAI, OpenClaw. Building autonomous systems that execute complex tasks with minimal human input.',
    color: '#00d4ff',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
      </svg>
    ),
    title: 'Full-Stack Development',
    desc: 'React, Next.js, Node.js, FastAPI, Django. Architecting scalable backend systems with real-time capabilities, WebSockets, and microservice patterns.',
    color: '#8b5cf6',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
      </svg>
    ),
    title: 'Blockchain & Web3',
    desc: 'Smart contracts in Solidity, Rust, Vyper. Multi-chain development across Ethereum, Solana, Stacks, CosmWasm. DeFi, NFT, GameFi platforms.',
    color: '#06ffd4',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: 'Backend Architecture',
    desc: 'REST APIs, PostgreSQL, MongoDB, Redis, Docker, CI/CD. Engineering production-grade infrastructure with 99.9% uptime and enterprise security.',
    color: '#f59e0b',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    title: 'Languages',
    desc: 'Python, Golang, Rust, Solidity, TypeScript, JavaScript, PHP, Java, C, Motoko. Choosing the right tool for every system layer.',
    color: '#00d4ff',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/>
      </svg>
    ),
    title: 'DevOps & Infra',
    desc: 'Docker, Git/GitHub, CI/CD pipelines, VPS deployment, AWS, Railway, Render, Sentry. Monitoring, logging, and error-handling at scale.',
    color: '#8b5cf6',
  },
]

function CapabilityCard({ cap, index }: { cap: typeof CAPABILITIES[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] }}
      className="glass-card glass-card-hover p-6 relative overflow-hidden group"
    >
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-50"
        style={{ background: `linear-gradient(90deg, transparent, ${cap.color}, transparent)` }}
      />
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
        style={{
          background: `${cap.color}12`,
          border: `1px solid ${cap.color}30`,
          color: cap.color,
        }}
      >
        {cap.icon}
      </div>
      <h3 className="font-bold text-white text-base mb-2">{cap.title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed">{cap.desc}</p>
      <div
        className="absolute bottom-0 right-0 w-24 h-24 rounded-full opacity-0 group-hover:opacity-5 transition-opacity duration-500 blur-2xl"
        style={{ background: cap.color }}
      />
    </motion.div>
  )
}

export default function About() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true })

  return (
    <section id="about" className="relative py-32 bg-[#020409]">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1a2040] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="section-tag mb-6 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff]" />
            Capabilities
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-4 mb-6">
            What I <span className="gradient-text">Build</span>
          </h2>
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <p className="text-slate-400 text-lg leading-relaxed max-w-xl">
              Software Engineer and Blockchain Developer with 7+ years of experience building scalable full-stack,
              AI, and Web3 systems. I don't just write code—I architect systems that work in real production environments.
            </p>
            <div className="flex gap-6 shrink-0">
              {[
                { value: '7+', label: 'Years' },
                { value: '21+', label: 'Projects' },
                { value: '11+', label: 'Companies' },
              ].map(stat => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-black gradient-text">{stat.value}</div>
                  <div className="text-xs text-slate-600 uppercase tracking-wider mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CAPABILITIES.map((cap, i) => (
            <CapabilityCard key={cap.title} cap={cap} index={i} />
          ))}
        </div>

        {/* Tech stack strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 glass-card p-6 overflow-hidden"
        >
          <p className="mono text-xs text-slate-600 uppercase tracking-widest mb-4">Core Stack</p>
          <div className="flex flex-wrap gap-2">
            {[
              'Python', 'Golang', 'Rust', 'TypeScript', 'Solidity', 'React', 'Next.js',
              'Node.js', 'FastAPI', 'Django', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker',
              'Three.js', 'LangGraph', 'n8n', 'Ethereum', 'Solana', 'CosmWasm', 'OpenAI', 'AWS'
            ].map(tech => (
              <span
                key={tech}
                className="mono text-xs px-3 py-1.5 rounded-md text-slate-400"
                style={{ background: 'rgba(26,32,64,0.5)', border: '1px solid rgba(26,32,64,0.8)' }}
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
