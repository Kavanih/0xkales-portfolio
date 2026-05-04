import { forwardRef, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { motion, useInView } from 'framer-motion'
import HTMLFlipBook from 'react-pageflip'

const EXPERIENCES = [
  {
    role: 'Lead Architect & Full-Stack Developer',
    company: 'Aetherion City',
    type: 'Web3 Metaverse & AI Agent Ecosystem',
    period: 'Ongoing',
    location: 'Remote',
    color: '#00d4ff',
    highlights: [
      'Built a blockchain-powered ecosystem with autonomous AI agents and persistent behaviors',
      'Designed smart contracts for virtual assets, land ownership, and in-world economies',
      'Developed scalable backend systems supporting real-time interactions at scale',
      'Integrated Web3 wallets for seamless asset management',
    ],
    tech: ['Solidity', 'LangGraph', 'Python', 'React', 'Node.js'],
  },
  {
    role: 'Blockchain Backend & AI Developer',
    company: 'Lang Wallet',
    type: 'AI-Based Crypto Wallet',
    period: 'Jun 2024 – Present',
    location: 'Ontario, Canada (Remote)',
    color: '#8b5cf6',
    highlights: [
      'Built backend APIs for an AI-powered wallet with intelligent transaction suggestions',
      'Handled high-volume transactions with 99.9% uptime',
      'Integrated AI assistants for DeFi actions and wallet management',
      'Implemented logging, monitoring, and error-handling systems',
    ],
    tech: ['Python', 'FastAPI', 'OpenAI', 'PostgreSQL', 'Redis'],
  },
  {
    role: 'Lead Developer',
    company: 'MegaETH Prediction Platform',
    type: 'Decentralized Prediction Markets',
    period: '2024',
    location: 'Remote',
    color: '#06ffd4',
    highlights: [
      'Built prediction markets with automated payouts and oracle integrations',
      'Developed smart contracts and real-time dashboards',
      'Implemented dynamic pricing and liquidity-based algorithms',
    ],
    tech: ['Solidity', 'React', 'Hardhat', 'Chainlink'],
  },
  {
    role: 'Full-Stack & Web3 Developer',
    company: 'ChainID',
    type: 'Blockchain Developer Tools',
    period: 'Oct 2023 – Feb 2024',
    location: 'Ontario, Canada (Remote)',
    color: '#f59e0b',
    highlights: [
      'Built ERC-20 deployers and liquidity systems',
      'Developed escrow and time-lock smart contracts',
      'Created Telegram bots for trading automation and analytics',
      'Delivered scalable DApps with full-stack integration',
    ],
    tech: ['Solidity', 'TypeScript', 'Node.js', 'Telegram API'],
  },
  {
    role: 'Lead Blockchain Developer',
    company: 'Viper Casino',
    type: 'GameFi Platform – Venom Blockchain',
    period: 'Jun – Aug 2023',
    location: 'Remote',
    color: '#8b5cf6',
    highlights: [
      'Led full development of a Play-to-Earn platform',
      'Built provably fair smart contracts and staking systems',
      'Designed scalable architecture for growth',
    ],
    tech: ['Rust', 'Solidity', 'React', 'Venom Blockchain'],
  },
]

const EDUCATION = [
  {
    degree: 'HashGraph Developer Course',
    institution: 'Blockchain Training Alliance',
    year: '2024',
    gpa: 'GPA: 3.85',
    color: '#00d4ff',
  },
  {
    degree: 'Blockchain Development',
    institution: 'Alchemy University',
    year: '2022',
    color: '#8b5cf6',
  },
  {
    degree: 'AI/ML Engineering',
    institution: 'Buildspace',
    year: '2022 – 2023',
    color: '#06ffd4',
  },
  {
    degree: 'Computer Science',
    institution: 'SoftRays ICT Institute',
    year: '2019 – 2022',
    color: '#f59e0b',
  },
  {
    degree: 'Polygon Bootcamp',
    institution: 'Web3 Discord',
    year: '2022',
    color: '#8b5cf6',
  },
]

const PAGE_W = 340
const PAGE_H = 480 // used as HTMLFlipBook height prop via spread

const BookPage = forwardRef<HTMLDivElement, { children?: ReactNode; isLeft?: boolean; pageNum?: number }>(
  ({ children, isLeft = true, pageNum }, ref) => (
    <div ref={ref} style={{ width:'100%',height:'100%',overflow:'hidden',position:'relative',background:isLeft?'#040f07':'#0a0800',borderRight:isLeft?'1px solid rgba(0,230,118,0.07)':'none',borderLeft:!isLeft?'1px solid rgba(245,158,11,0.06)':'none' }}>
      <div style={{ position:'absolute',inset:0,backgroundImage:isLeft?'linear-gradient(rgba(0,230,118,0.018) 1px,transparent 1px),linear-gradient(90deg,rgba(0,230,118,0.018) 1px,transparent 1px)':'linear-gradient(rgba(245,158,11,0.014) 1px,transparent 1px),linear-gradient(90deg,rgba(245,158,11,0.014) 1px,transparent 1px)',backgroundSize:'40px 40px' }} />
      <div style={{ position:'relative',height:'100%',padding:'28px 22px' }}>{children}</div>
      {pageNum!==undefined&&<span style={{ position:'absolute',bottom:12,[isLeft?'left':'right']:18,fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:'rgba(100,116,139,0.35)' }}>{String(pageNum).padStart(2,'0')}</span>}
    </div>
  )
)
BookPage.displayName='BookPage'


const TOTAL_SPREADS = 7

export default function Experience() {
  const bookRef = useRef<any>(null)
  const [page, setPage] = useState(0)
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true })

  return (
    <section id="experience" className="relative py-32 bg-[#020409]">
      <div className="absolute inset-0 bg-grid opacity-15" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1a2040] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div ref={titleRef} initial={{ opacity: 0, y: 30 }} animate={titleInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="mb-12">
          <span className="section-tag mb-6 inline-flex"><span className="w-1.5 h-1.5 rounded-full bg-[#06ffd4]" />Journey</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-4 mb-2">
            Experience &amp; <span className="gradient-text">Education</span>
          </h2>
          <p className="mono text-xs text-slate-600 mt-2 tracking-wider">← flip through the pages →</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <div className="flex justify-center">
            <div style={{ filter: 'drop-shadow(0 40px 80px rgba(0,0,0,0.9)) drop-shadow(0 0 60px rgba(0,212,255,0.05))' }}>
              {/* @ts-ignore */}
              <HTMLFlipBook
                ref={bookRef}
                width={PAGE_W} height={PAGE_H}
                size="fixed"
                minWidth={220} maxWidth={400} minHeight={380} maxHeight={560}
                drawShadow={true} flippingTime={700}
                usePortrait={false} startZIndex={1}
                autoSize={false} maxShadowOpacity={0.45}
                showCover={false} mobileScrollSupport={true}
                onFlip={(e: any) => setPage(e.data)}
                style={{ background: 'transparent' }}
              >
                {/* ── Spread 1: Cover ── */}
                <BookPage isLeft pageNum={1}>
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <span className="mono" style={{ fontSize: 10, color: '#1e3a5f', letterSpacing: '0.15em' }}>0xKALES — DOSSIER v2.4</span>
                      <div className="mt-8">
                        <div style={{ width: 48, height: 1, background: 'linear-gradient(90deg,#00e676,transparent)', marginBottom: 20 }} />
                        <h2 style={{ fontSize: 28, fontWeight: 900, color: '#fff', lineHeight: 1.2 }}>
                          Work<br /><span style={{ color: '#00e676', textShadow: '0 0 24px #00e67650' }}>Experience</span><br />&amp; Education
                        </h2>
                        <p style={{ fontSize: 11, color: '#475569', marginTop: 14, lineHeight: 1.7 }}>7+ years · 5 companies<br />AI · Blockchain · Full-Stack</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {EXPERIENCES.map((e, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: '#334155' }}>
                          <span style={{ color: e.color }}>›</span>{e.company}
                          <span style={{ marginLeft: 'auto', color: '#1e293b' }}>{(i + 1) * 2 + 1}–{(i + 1) * 2 + 2}</span>
                        </div>
                      ))}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: '#334155' }}>
                        <span style={{ color: '#a0ff60' }}>›</span>Education<span style={{ marginLeft: 'auto', color: '#1e293b' }}>13–14</span>
                      </div>
                    </div>
                  </div>
                </BookPage>
                <BookPage isLeft={false} pageNum={2}>
                  <div className="flex flex-col h-full justify-center gap-5">
                    <p className="mono" style={{ fontSize: 10, color: '#1e3a5f', letterSpacing: '0.15em', textTransform: 'uppercase' }}>About this dossier</p>
                    <p style={{ fontSize: 12, color: '#94a3b8', lineHeight: 1.75 }}>A curated record of impactful work across AI automation, Web3 infrastructure, and scalable backend systems.</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
                      {[['Companies', '5+'], ['Projects Shipped', '21+'], ['Years Active', '7+'], ['Chains Deployed', '6+']].map(([k, v]) => (
                        <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: 11, color: '#475569' }}>{k}</span>
                          <span className="mono" style={{ fontSize: 14, fontWeight: 700, color: '#00e676' }}>{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </BookPage>

                {/* ── Spreads 2–6: Experiences (flat array — Fragment breaks react-pageflip) ── */}
                {EXPERIENCES.flatMap((exp, i) => [
                  <BookPage key={`exp-${i}-l`} isLeft pageNum={(i + 1) * 2 + 1}>
                    <div className="flex flex-col h-full gap-4">
                      <div style={{ height: 1, background: `linear-gradient(90deg,${exp.color},transparent)` }} />
                      <div>
                        <span className="mono" style={{ fontSize: 9, color: exp.color + '88', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Role</span>
                        <h3 style={{ fontSize: 14, fontWeight: 900, color: '#fff', marginTop: 4, lineHeight: 1.35 }}>{exp.role}</h3>
                      </div>
                      <div>
                        <p style={{ fontSize: 13, fontWeight: 600, color: exp.color }}>{exp.company}</p>
                        <p style={{ fontSize: 11, color: '#475569', marginTop: 2 }}>{exp.type}</p>
                      </div>
                      <div style={{ display: 'flex', gap: 16 }}>
                        <div>
                          <span className="mono" style={{ fontSize: 9, color: '#1e3a5f' }}>Period</span>
                          <p className="mono" style={{ fontSize: 10, color: '#94a3b8', marginTop: 3 }}>{exp.period}</p>
                        </div>
                        <div>
                          <span className="mono" style={{ fontSize: 9, color: '#1e3a5f' }}>Location</span>
                          <p className="mono" style={{ fontSize: 10, color: '#94a3b8', marginTop: 3 }}>{exp.location}</p>
                        </div>
                      </div>
                      <div>
                        <span className="mono" style={{ fontSize: 9, color: '#1e3a5f', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Stack</span>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 7 }}>
                          {exp.tech.map(t => (
                            <span key={t} className="mono" style={{ fontSize: 9, padding: '2px 7px', borderRadius: 4, background: exp.color + '12', border: `1px solid ${exp.color}30`, color: exp.color + 'cc' }}>{t}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </BookPage>,
                  <BookPage key={`exp-${i}-r`} isLeft={false} pageNum={(i + 1) * 2 + 2}>
                    <div className="flex flex-col h-full gap-4">
                      <span className="mono" style={{ fontSize: 9, color: '#1e3a5f', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Highlights</span>
                      <ul style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                        {exp.highlights.map((h, hi) => (
                          <li key={hi} style={{ display: 'flex', gap: 8 }}>
                            <span className="mono" style={{ fontSize: 10, color: exp.color, flexShrink: 0, marginTop: 1 }}>0{hi + 1}</span>
                            <span style={{ fontSize: 11, color: '#94a3b8', lineHeight: 1.65 }}>{h}</span>
                          </li>
                        ))}
                      </ul>
                      <div style={{ height: 1, background: `linear-gradient(90deg,transparent,${exp.color}40,transparent)` }} />
                      <span className="mono" style={{ fontSize: 9, color: '#1e293b', textAlign: 'center' }}>{exp.company} · {exp.period}</span>
                    </div>
                  </BookPage>,
                ])}

                {/* ── Spread 7: Education ── */}
                <BookPage isLeft pageNum={13}>
                  <div className="flex flex-col h-full gap-3">
                    <div style={{ height: 1, background: 'linear-gradient(90deg,#a0ff60,transparent)' }} />
                    <span className="mono" style={{ fontSize: 9, color: '#1e3a5f', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Education</span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
                      {EDUCATION.map(edu => (
                        <div key={edu.institution} style={{ paddingLeft: 10, borderLeft: `2px solid ${edu.color}50` }}>
                          <p style={{ fontSize: 12, fontWeight: 600, color: '#e2e8f0' }}>{edu.degree}</p>
                          <p className="mono" style={{ fontSize: 10, color: edu.color, marginTop: 2 }}>{edu.institution}</p>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 3 }}>
                            <span className="mono" style={{ fontSize: 9, color: '#334155' }}>{edu.year}</span>
                            {'gpa' in edu && <span className="mono" style={{ fontSize: 9, color: '#a0ff60' }}>{(edu as any).gpa}</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </BookPage>
                <BookPage isLeft={false} pageNum={14}>
                  <div className="flex flex-col h-full gap-4">
                    <span className="mono" style={{ fontSize: 9, color: '#1e3a5f', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Core Competencies</span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 9, flex: 1 }}>
                      {['AI Automation Systems', 'Backend Architecture', 'Smart Contracts', 'System Design', 'Security Best Practices', 'Data Processing', 'Telegram Bots', 'Debugging & Optimization'].map((c, i) => (
                        <div key={c} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span className="mono" style={{ fontSize: 9, color: '#1e3a5f' }}>{String(i + 1).padStart(2, '0')}</span>
                          <span style={{ fontSize: 11, color: '#94a3b8' }}>{c}</span>
                        </div>
                      ))}
                    </div>
                    <p className="mono" style={{ fontSize: 9, color: '#1e293b', textAlign: 'center' }}>— end of dossier —</p>
                  </div>
                </BookPage>
              </HTMLFlipBook>
            </div>
          </div>

          {/* Navigation */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, marginTop: 28 }}>
            <button
              onClick={() => bookRef.current?.pageFlip().flipPrev()}
              style={{ width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(4,15,7,0.9)', border: '1px solid rgba(0,230,118,0.2)', cursor: 'pointer', transition: 'border-color 0.2s,box-shadow 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(0,230,118,0.6)'; e.currentTarget.style.boxShadow='0 0 12px rgba(0,230,118,0.2)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(0,230,118,0.2)'; e.currentTarget.style.boxShadow='none' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00e676" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg>
            </button>
            <span className="mono" style={{ fontSize: 11, color: '#475569' }}>
              {Math.floor(page / 2) + 1} <span style={{ color: '#1e293b' }}>/</span> {TOTAL_SPREADS}
            </span>
            <button
              onClick={() => bookRef.current?.pageFlip().flipNext()}
              style={{ width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(4,15,7,0.9)', border: '1px solid rgba(0,230,118,0.2)', cursor: 'pointer', transition: 'border-color 0.2s,box-shadow 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(0,230,118,0.6)'; e.currentTarget.style.boxShadow='0 0 12px rgba(0,230,118,0.2)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(0,230,118,0.2)'; e.currentTarget.style.boxShadow='none' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00e676" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
