import { useRef, useState, useCallback } from 'react'
import { motion, useInView } from 'framer-motion'

const PROJECTS = [
  {
    id: 1,
    title: 'Aetherion City',
    subtitle: 'Web3 Metaverse & AI Agent Ecosystem',
    role: 'Lead Architect & Full-Stack Developer',
    problem: 'Creating a persistent, scalable virtual economy where AI agents behave autonomously and users own real digital assets.',
    tech: ['Solidity', 'Python', 'React', 'Node.js', 'LangGraph', 'PostgreSQL', 'Docker'],
    outcomes: [
      'Blockchain-powered ecosystem with autonomous AI agents',
      'Smart contracts for virtual assets & land ownership',
      'Real-time interactions at scale',
      'Seamless Web3 wallet integration',
    ],
    color: '#00d4ff',
    category: 'AI + Web3',
    status: 'Production',
  },
  {
    id: 2,
    title: 'Lang Wallet',
    subtitle: 'AI-Based Crypto Wallet (Canada)',
    role: 'Blockchain Backend & AI Developer',
    period: 'Jun 2024 – Present',
    problem: 'Users need intelligent transaction suggestions and DeFi management without requiring deep crypto expertise.',
    tech: ['Python', 'FastAPI', 'OpenAI', 'Ethereum', 'PostgreSQL', 'Redis', 'Sentry'],
    outcomes: [
      'Backend APIs for AI-powered wallet intelligence',
      '99.9% uptime on high-volume transactions',
      'AI assistants for DeFi actions & wallet management',
      'Production-grade logging, monitoring, error-handling',
    ],
    color: '#8b5cf6',
    category: 'AI + DeFi',
    status: 'Live',
  },
  {
    id: 3,
    title: 'MegaETH Prediction Platform',
    subtitle: 'Decentralized Prediction Markets',
    role: 'Lead Developer',
    problem: 'Building fair, automated prediction markets with oracle-driven payouts and dynamic pricing algorithms.',
    tech: ['Solidity', 'React', 'TypeScript', 'Node.js', 'Hardhat', 'Chainlink', 'PostgreSQL'],
    outcomes: [
      'Automated payouts via oracle integrations',
      'Smart contracts + real-time dashboards',
      'Dynamic pricing & liquidity-based algorithms',
      'Fully decentralized, trustless architecture',
    ],
    color: '#06ffd4',
    category: 'DeFi',
    status: 'Production',
  },
  {
    id: 4,
    title: 'Viper Casino',
    subtitle: 'GameFi Play-to-Earn Platform',
    role: 'Lead Blockchain Developer',
    problem: 'Building a provably fair gaming platform with staking, rewards, and scalable architecture on Venom Blockchain.',
    tech: ['Rust', 'Solidity', 'React', 'Node.js', 'Venom Blockchain', 'PostgreSQL'],
    outcomes: [
      'Full Play-to-Earn platform launched',
      'Provably fair smart contracts',
      'Staking systems with dynamic rewards',
      'Architecture designed for growth at scale',
    ],
    color: '#f59e0b',
    category: 'GameFi',
    status: 'Shipped',
  },
  {
    id: 5,
    title: 'ChainID',
    subtitle: 'Full-Stack Web3 Developer Tools',
    role: 'Full-Stack & Web3 Developer',
    period: 'Oct 2023 – Feb 2024',
    problem: 'Teams need reliable ERC-20 deployment tools, liquidity management systems, and Telegram-based trading automation.',
    tech: ['Solidity', 'TypeScript', 'React', 'Node.js', 'Telegram Bot API', 'Hardhat'],
    outcomes: [
      'ERC-20 deployers and liquidity systems',
      'Escrow and time-lock smart contracts',
      'Telegram bots for trading automation',
      'Scalable DApps with full-stack integration',
    ],
    color: '#00d4ff',
    category: 'Web3 Tools',
    status: 'Shipped',
  },
  {
    id: 6,
    title: 'UFC Prediction Platform',
    subtitle: 'Sports Prediction with Web3 Rewards',
    role: 'Full-Stack Developer',
    problem: 'Combining real-time sports data with Web3 rewards and leaderboard systems for competitive prediction gaming.',
    tech: ['React', 'Node.js', 'TypeScript', 'Web3.js', 'PostgreSQL', 'REST APIs'],
    outcomes: [
      'APIs, scoring logic, and Web3 reward system',
      'Interactive frontend with live stats',
      'Leaderboard and competition mechanics',
      'Real-time data pipeline integration',
    ],
    color: '#8b5cf6',
    category: 'Sports + Web3',
    status: 'Shipped',
  },
]

const STATUS_COLORS: Record<string, string> = {
  Live: '#06ffd4',
  Production: '#00d4ff',
  Shipped: '#8b5cf6',
}

function ProjectCard({ project, index }: { project: typeof PROJECTS[0]; index: number }) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [hovered, setHovered] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const card = ref.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    setTilt({
      x: -((e.clientY - cy) / (rect.height / 2)) * 5,
      y: ((e.clientX - cx) / (rect.width / 2)) * 5,
    })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setHovered(false)
    setTilt({ x: 0, y: 0 })
  }, [])

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-card relative overflow-hidden group cursor-default"
      style={{
        transition: hovered ? 'box-shadow 0.3s ease, border-color 0.3s ease' : 'all 0.5s cubic-bezier(0.4,0,0.2,1)',
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${hovered ? -6 : 0}px)`,
        transformStyle: 'preserve-3d',
        borderColor: hovered ? `${project.color}30` : 'rgba(26,32,64,0.8)',
        boxShadow: hovered ? `0 20px 60px ${project.color}15, 0 0 0 1px ${project.color}20` : 'none',
      }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent, ${project.color}, transparent)`,
          opacity: hovered ? 1 : 0.4,
        }}
      />

      {/* Background glow */}
      <div
        className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl transition-opacity duration-500"
        style={{ background: project.color, opacity: hovered ? 0.06 : 0.02 }}
      />

      <div className="p-6 md:p-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-5 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className="mono text-xs px-2 py-0.5 rounded-full"
                style={{
                  background: `${project.color}15`,
                  border: `1px solid ${project.color}30`,
                  color: project.color,
                }}
              >
                {project.category}
              </span>
              <span
                className="flex items-center gap-1 mono text-xs"
                style={{ color: STATUS_COLORS[project.status] || '#888' }}
              >
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: STATUS_COLORS[project.status] }} />
                {project.status}
              </span>
            </div>
            <h3 className="text-xl font-bold text-white">{project.title}</h3>
            <p className="text-sm text-slate-500 mt-0.5">{project.subtitle}</p>
          </div>
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: `${project.color}12`, border: `1px solid ${project.color}25`, color: project.color }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
        </div>

        {/* Role */}
        <div className="flex items-center gap-2 mb-4">
          <span className="mono text-xs text-slate-600">Role:</span>
          <span className="mono text-xs text-slate-400">{project.role}</span>
          {project.period && (
            <span className="mono text-xs text-slate-600 ml-auto">{project.period}</span>
          )}
        </div>

        {/* Problem */}
        <div className="mb-5">
          <p className="mono text-xs text-slate-600 uppercase tracking-wider mb-1">Problem Solved</p>
          <p className="text-sm text-slate-400 leading-relaxed">{project.problem}</p>
        </div>

        {/* Outcomes */}
        <div className="mb-5">
          <p className="mono text-xs text-slate-600 uppercase tracking-wider mb-2">Outcomes</p>
          <ul className="space-y-1.5">
            {project.outcomes.map(o => (
              <li key={o} className="flex items-start gap-2 text-sm text-slate-400">
                <span className="mt-1 shrink-0" style={{ color: project.color }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                {o}
              </li>
            ))}
          </ul>
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#1a2040]/60">
          {project.tech.map(t => (
            <span
              key={t}
              className="mono text-xs px-2 py-0.5 rounded text-slate-500"
              style={{ background: 'rgba(26,32,64,0.5)' }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true })

  return (
    <section id="projects" className="relative py-32 bg-[#020409]">
      <div className="absolute inset-0 bg-radial-glow" />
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
            <span className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6]" />
            Case Studies
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-4 mb-4">
            Selected <span className="gradient-text">Work</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl">
            Production systems built at the intersection of AI, blockchain, and full-stack engineering.
            Each project solved a real problem and shipped to real users.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-slate-600 text-sm">
            More work available on{' '}
            <a
              href="https://github.com/Kavanih"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00d4ff] hover:underline"
            >
              GitHub
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
