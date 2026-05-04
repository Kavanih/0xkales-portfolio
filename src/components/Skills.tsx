import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const SKILL_CATEGORIES = [
  {
    label: 'Languages',
    color: '#00d4ff',
    skills: [
      { name: 'Python', level: 95 },
      { name: 'TypeScript / JS', level: 92 },
      { name: 'Solidity', level: 90 },
      { name: 'Rust', level: 80 },
      { name: 'Golang', level: 78 },
      { name: 'PHP / Java / C', level: 72 },
    ],
  },
  {
    label: 'AI & Automation',
    color: '#8b5cf6',
    skills: [
      { name: 'LLM Integration (OpenAI / Claude)', level: 92 },
      { name: 'LangGraph / CrewAI', level: 88 },
      { name: 'n8n Workflow Automation', level: 90 },
      { name: 'AI Agent Development', level: 88 },
      { name: 'Prompt Engineering', level: 85 },
      { name: 'API Orchestration', level: 90 },
    ],
  },
  {
    label: 'Blockchain & Web3',
    color: '#06ffd4',
    skills: [
      { name: 'Ethereum / EVM', level: 92 },
      { name: 'Smart Contracts (ERC-20/721/1155)', level: 90 },
      { name: 'Solana / Stacks', level: 78 },
      { name: 'DeFi / NFT / GameFi', level: 88 },
      { name: 'Hardhat / OpenZeppelin', level: 87 },
      { name: 'CosmWasm / Substrate', level: 72 },
    ],
  },
  {
    label: 'Backend & Infra',
    color: '#f59e0b',
    skills: [
      { name: 'Node.js / Express', level: 90 },
      { name: 'FastAPI / Django', level: 88 },
      { name: 'PostgreSQL / MongoDB', level: 85 },
      { name: 'Redis / WebSockets', level: 82 },
      { name: 'Docker / CI/CD', level: 83 },
      { name: 'AWS / Railway / Render', level: 80 },
    ],
  },
]

const TECH_NODES = [
  { label: 'React', x: 50, y: 10, color: '#00d4ff' },
  { label: 'Python', x: 80, y: 25, color: '#8b5cf6' },
  { label: 'Solidity', x: 90, y: 55, color: '#06ffd4' },
  { label: 'Rust', x: 70, y: 82, color: '#f59e0b' },
  { label: 'Node.js', x: 35, y: 88, color: '#00d4ff' },
  { label: 'Docker', x: 10, y: 65, color: '#8b5cf6' },
  { label: 'LangGraph', x: 5, y: 35, color: '#06ffd4' },
  { label: 'OpenAI', x: 25, y: 12, color: '#f59e0b' },
]

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm text-slate-300 font-medium">{name}</span>
        <span className="mono text-xs" style={{ color }}>{level}%</span>
      </div>
      <div className="h-1 bg-[#1a2040] rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay, ease: [0.4, 0, 0.2, 1] }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}80, ${color})` }}
        />
      </div>
    </div>
  )
}

function CategoryCard({ cat, catIndex }: { cat: typeof SKILL_CATEGORIES[0]; catIndex: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: catIndex * 0.12, ease: [0.4, 0, 0.2, 1] }}
      className="glass-card p-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-2 h-2 rounded-full"
          style={{ background: cat.color, boxShadow: `0 0 8px ${cat.color}` }}
        />
        <h3 className="font-bold text-white text-base">{cat.label}</h3>
      </div>
      {cat.skills.map((skill, i) => (
        <SkillBar
          key={skill.name}
          name={skill.name}
          level={skill.level}
          color={cat.color}
          delay={catIndex * 0.1 + i * 0.07}
        />
      ))}
    </motion.div>
  )
}

export default function Skills() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true })

  return (
    <section id="skills" className="relative py-32 bg-[#020409]">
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
            <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
            Technical Skills
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-4 mb-4">
            Skill <span className="gradient-text">Matrix</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl">
            7+ years of continuous skill development across AI, blockchain, and systems engineering.
          </p>
        </motion.div>

        {/* Skill bars grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {SKILL_CATEGORIES.map((cat, i) => (
            <CategoryCard key={cat.label} cat={cat} catIndex={i} />
          ))}
        </div>

        {/* Floating tech nodes visualization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="glass-card p-8 overflow-hidden"
        >
          <p className="mono text-xs text-slate-600 uppercase tracking-widest mb-8">Ecosystem Map</p>
          <div className="relative h-52">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              {TECH_NODES.map((from, i) =>
                TECH_NODES.slice(i + 1, i + 3).map((to) => (
                  <line
                    key={`${from.label}-${to.label}`}
                    x1={`${from.x}%`} y1={`${from.y}%`}
                    x2={`${to.x}%`} y2={`${to.y}%`}
                    stroke="rgba(26,32,64,0.6)" strokeWidth="0.3"
                  />
                ))
              )}
            </svg>
            {TECH_NODES.map((node, i) => (
              <motion.div
                key={node.label}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, type: 'spring', stiffness: 200 }}
                animate={{ y: [0, -6, 0] }}
                style={{
                  position: 'absolute',
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  transform: 'translate(-50%, -50%)',
                  animationDelay: `${i * 0.4}s`,
                  animationDuration: `${3 + i * 0.3}s`,
                  animationTimingFunction: 'ease-in-out',
                  animationIterationCount: 'infinite',
                }}
              >
                <div
                  className="px-3 py-1.5 rounded-lg mono text-xs font-medium whitespace-nowrap"
                  style={{
                    background: `${node.color}12`,
                    border: `1px solid ${node.color}30`,
                    color: node.color,
                    boxShadow: `0 0 12px ${node.color}20`,
                  }}
                >
                  {node.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
