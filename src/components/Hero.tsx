import { useEffect, useRef, useState, useMemo, useCallback } from 'react'
import { motion, useInView } from 'framer-motion'
import * as THREE from 'three'

function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  useEffect(() => {
    if (!inView) return
    let start = 0
    const dur = 1400
    const fps = 60
    const inc = to / (dur / (1000 / fps))
    const t = setInterval(() => {
      start += inc
      if (start >= to) { setVal(to); clearInterval(t) }
      else setVal(Math.floor(start))
    }, 1000 / fps)
    return () => clearInterval(t)
  }, [inView, to])
  return <span ref={ref}>{val}{suffix}</span>
}

type Segment = { text: string; color?: string }

const TERM_KEYWORDS: Array<{ word: string; color: string }> = [
  { word: 'intelligent systems', color: '#00e676' },
  { word: 'AI', color: '#00e676' },
  { word: 'Web3', color: '#f59e0b' },
  { word: 'scalable backend architecture', color: '#a0ff60' },
  { word: '7+ years', color: '#f59e0b' },
  { word: 'production-ready', color: '#a0ff60' },
  { word: 'complex problems', color: '#f59e0b' },
]

function buildSegments(text: string): Segment[] {
  let segs: Segment[] = [{ text }]
  for (const kw of TERM_KEYWORDS) {
    const next: Segment[] = []
    for (const seg of segs) {
      if (seg.color) { next.push(seg); continue }
      const idx = seg.text.indexOf(kw.word)
      if (idx === -1) { next.push(seg); continue }
      if (idx > 0) next.push({ text: seg.text.slice(0, idx) })
      next.push({ text: kw.word, color: kw.color })
      const tail = seg.text.slice(idx + kw.word.length)
      if (tail) next.push({ text: tail })
    }
    segs = next
  }
  return segs
}

const GLITCH = '!@#$%<>?~[]{}|\\±§©'

function TerminalTyper({
  text,
  startDelay = 0,
  className = '',
  onComplete,
}: {
  text: string
  startDelay?: number
  className?: string
  onComplete?: () => void
}) {
  const [charCount, setCharCount] = useState(0)
  const [glitchChar, setGlitchChar] = useState<string | null>(null)
  const [isDone, setIsDone] = useState(false)
  const segments = useMemo(() => buildSegments(text), [text])

  useEffect(() => {
    setCharCount(0)
    setIsDone(false)
    let t: ReturnType<typeof setTimeout>
    t = setTimeout(() => {
      let i = 0
      const tick = () => {
        if (i >= text.length) {
          setIsDone(true)
          onComplete?.()
          return
        }
        const ch = text[i]
        const shouldGlitch = ch !== ' ' && ch !== '.' && Math.random() < 0.07
        if (shouldGlitch) {
          const gc = GLITCH[Math.floor(Math.random() * GLITCH.length)]
          setGlitchChar(gc)
          t = setTimeout(() => {
            setGlitchChar(null)
            setCharCount(i + 1)
            i++
            t = setTimeout(tick, 18 + Math.random() * 32)
          }, 40 + Math.random() * 28)
        } else {
          setCharCount(i + 1)
          i++
          t = setTimeout(tick, 14 + Math.random() * 34)
        }
      }
      tick()
    }, startDelay)
    return () => clearTimeout(t)
  }, [text, startDelay])

  const nodes: (JSX.Element | null)[] = []
  let rem = charCount
  segments.forEach((seg, si) => {
    if (rem <= 0) return
    const vis = seg.text.slice(0, rem)
    rem = Math.max(0, rem - seg.text.length)
    if (!vis) return
    nodes.push(
      seg.color ? (
        <span
          key={si}
          style={{ color: seg.color, textShadow: `0 0 14px ${seg.color}80`, fontWeight: 600 }}
        >
          {vis}
        </span>
      ) : (
        <span key={si} className="text-slate-300">{vis}</span>
      )
    )
  })

  return (
    <span className={className}>
      {nodes}
      {glitchChar ? (
        <span style={{ color: '#06ffd4', opacity: 0.9, fontWeight: 700 }}>{glitchChar}</span>
      ) : !isDone ? (
        <span
          className="inline-block align-middle"
          style={{
            width: '2px',
            height: '1em',
            background: '#00e676',
            marginLeft: '2px',
            boxShadow: '0 0 8px #00e676, 0 0 18px #00e67650',
            animation: 'blink 0.65s step-end infinite',
          }}
        />
      ) : null}
    </span>
  )
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const [showStatus, setShowStatus] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(canvas.clientWidth, canvas.clientHeight)
    renderer.setClearColor(0x000000, 0)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(70, canvas.clientWidth / canvas.clientHeight, 0.1, 200)
    camera.position.set(0, 0, 30)

    // Particle system
    const particleCount = 1800
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const sizes = new Float32Array(particleCount)

    const color1 = new THREE.Color('#00e676')
    const color2 = new THREE.Color('#f59e0b')
    const color3 = new THREE.Color('#a0ff60')

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      const radius = 20 + Math.random() * 30
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i3 + 2] = radius * Math.cos(phi) - 10

      const t = Math.random()
      const c = t < 0.4 ? color1 : t < 0.7 ? color2 : color3
      colors[i3] = c.r
      colors[i3 + 1] = c.g
      colors[i3 + 2] = c.b

      sizes[i] = Math.random() * 2.5 + 0.5
    }

    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    particleGeo.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

    const particleMat = new THREE.PointsMaterial({
      size: 0.3,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true,
    })

    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Floating orbs
    const orbs: THREE.Mesh[] = []
    const orbData = [
      { pos: [-8, 4, -5],   color: 0x00e676, size: 1.2, speed: 0.4 },
      { pos: [10, -3, -8],  color: 0xf59e0b, size: 0.8, speed: 0.6 },
      { pos: [-5, -6, -3],  color: 0xa0ff60, size: 0.6, speed: 0.5 },
      { pos: [12, 6, -12],  color: 0x00e676, size: 1.5, speed: 0.3 },
      { pos: [-14, 2, -10], color: 0xf59e0b, size: 1.0, speed: 0.45 },
    ]

    orbData.forEach(({ pos, color, size, speed }) => {
      const geo = new THREE.SphereGeometry(size, 16, 16)
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.15,
        wireframe: false,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(pos[0], pos[1], pos[2])
      mesh.userData = { baseY: pos[1], speed, phase: Math.random() * Math.PI * 2 }

      // Wireframe shell
      const wireMat = new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: 0.08 })
      const wireGeo = new THREE.SphereGeometry(size * 1.4, 10, 10)
      const wire = new THREE.Mesh(wireGeo, wireMat)
      mesh.add(wire)

      scene.add(mesh)
      orbs.push(mesh)
    })

    // Connecting lines (neural network)
    const lineGroup = new THREE.Group()
    const nodeCount = 22
    const nodePositions: THREE.Vector3[] = []

    for (let i = 0; i < nodeCount; i++) {
      nodePositions.push(new THREE.Vector3(
        (Math.random() - 0.5) * 48,
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 28 - 10
      ))
    }

    const nodeColors = [0x00e676, 0xf59e0b, 0xa0ff60]
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 16) {
          const geo = new THREE.BufferGeometry().setFromPoints([nodePositions[i], nodePositions[j]])
          const mat = new THREE.LineBasicMaterial({ color: 0x0d2b1a, transparent: true, opacity: 0.5 })
          lineGroup.add(new THREE.Line(geo, mat))
        }
      }
    }

    const nodeMeshes: THREE.Mesh[] = []
    nodePositions.forEach((pos, ni) => {
      const geo = new THREE.SphereGeometry(0.18, 8, 8)
      const mat = new THREE.MeshBasicMaterial({ color: nodeColors[ni % 3], transparent: true, opacity: 0.7 })
      const dot = new THREE.Mesh(geo, mat)
      dot.position.copy(pos)
      dot.userData = { phase: Math.random() * Math.PI * 2 }
      lineGroup.add(dot)
      nodeMeshes.push(dot)
    })

    scene.add(lineGroup)

    // 3D wireframe torus knot (central 3D structure)
    const torusKnotGeo = new THREE.TorusKnotGeometry(6, 0.9, 120, 16, 2, 3)
    const torusKnotMat = new THREE.MeshBasicMaterial({ color: 0x00e676, wireframe: true, transparent: true, opacity: 0.06 })
    const torusKnot = new THREE.Mesh(torusKnotGeo, torusKnotMat)
    torusKnot.position.set(8, 0, -18)
    scene.add(torusKnot)

    // Icosahedron wireframe floating left
    const icoGeo = new THREE.IcosahedronGeometry(5, 1)
    const icoMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b, wireframe: true, transparent: true, opacity: 0.07 })
    const ico = new THREE.Mesh(icoGeo, icoMat)
    ico.position.set(-12, 3, -15)
    scene.add(ico)

    // Outer ring torus
    const ringGeo = new THREE.TorusGeometry(18, 0.3, 8, 80)
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x00e676, transparent: true, opacity: 0.04 })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.rotation.x = Math.PI / 3
    ring.position.z = -20
    scene.add(ring)

    // Mouse parallax
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: -(e.clientY / window.innerHeight - 0.5) * 2,
      }
    }
    window.addEventListener('mousemove', onMouseMove)

    const targetCamera = { x: 0, y: 0, z: 30 }
    let frameId: number
    const clock = new THREE.Clock()

    const animate = () => {
      frameId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      // Smooth camera parallax + gentle Z drift for 3D depth
      targetCamera.x += (mouseRef.current.x * 3.5 - targetCamera.x) * 0.04
      targetCamera.y += (mouseRef.current.y * 2.5 - targetCamera.y) * 0.04
      targetCamera.z = 30 + Math.sin(t * 0.18) * 3
      camera.position.set(targetCamera.x, targetCamera.y, targetCamera.z)
      camera.lookAt(0, 0, 0)

      particles.rotation.y = t * 0.055
      particles.rotation.x = t * 0.025
      lineGroup.rotation.y = t * 0.018
      lineGroup.rotation.x = Math.sin(t * 0.07) * 0.08

      // Pulse network nodes
      nodeMeshes.forEach(dot => {
        const op = 0.4 + Math.sin(t * 1.8 + dot.userData.phase) * 0.3 ;(dot.material as THREE.MeshBasicMaterial).opacity = op
      })

      // Rotate 3D structures
      torusKnot.rotation.x = t * 0.12
      torusKnot.rotation.y = t * 0.08
      ico.rotation.x = t * 0.09
      ico.rotation.z = t * 0.06
      ring.rotation.z = t * 0.03

      orbs.forEach(orb => {
        const { baseY, speed, phase } = orb.userData
        orb.position.y = baseY + Math.sin(t * speed + phase) * 1.8
        orb.rotation.y += 0.006
        orb.rotation.x += 0.003
      })

      renderer.render(scene, camera)
    }
    animate()

    const handleResize = () => {
      if (!canvas) return
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h, false)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      particleGeo.dispose()
      particleMat.dispose()
    }
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } },
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-[#020409]">
      {/* Three.js Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ display: 'block' }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#020409]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#020409]/60 via-transparent to-[#020409]/40" />
      <div className="absolute inset-0 bg-grid opacity-20" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="section-tag">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff] animate-pulse" />
              Available for Projects
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-black leading-none tracking-tight mb-6"
          >
            <span className="text-white">Maruf</span>
            <br />
            <span className="gradient-text">Abdulsomad</span>
          </motion.h1>

          <motion.div variants={itemVariants} className="mb-6">
            <p className="mono text-[#00d4ff] text-sm md:text-base tracking-widest uppercase font-medium">
              AI & Blockchain Engineer &nbsp;·&nbsp; Full-Stack Developer &nbsp;·&nbsp; Automation Architect
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="max-w-xl mb-10">
            <div
              className="rounded-xl overflow-hidden"
              style={{ background: 'rgba(2,4,9,0.85)', border: '1px solid rgba(26,32,64,0.9)', boxShadow: '0 0 40px rgba(0,212,255,0.05), 0 20px 40px rgba(0,0,0,0.4)' }}
            >
              {/* Window chrome */}
              <div className="flex items-center gap-1.5 px-3 py-2" style={{ background: 'rgba(10,15,30,0.9)', borderBottom: '1px solid rgba(26,32,64,0.6)' }}>
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#ff5f57' }} />
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#febc2e' }} />
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#28c840' }} />
                <span className="mono text-[10px] text-slate-700 ml-2 tracking-wider">0xkales — profile.sh</span>
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#06ffd4] animate-pulse" />
              </div>
              {/* Terminal body */}
              <div className="px-4 pt-3 pb-4 text-sm leading-relaxed" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                <div className="flex items-center gap-1 mb-2">
                  <span style={{ color: '#06ffd4' }}>~/dev</span>
                  <span className="text-slate-600"> $ </span>
                  <span className="text-slate-500">describe</span>
                  <span className="text-[#8b5cf6]"> --engineer</span>
                  <span className="text-slate-700"> --brief</span>
                </div>
                <div className="text-sm leading-relaxed">
                  <span className="text-slate-700 select-none">&gt; </span>
                  <TerminalTyper
                    text="Building intelligent systems at the intersection of AI, Web3, and scalable backend architecture. 7+ years turning complex problems into production-ready solutions."
                    startDelay={500}
                    onComplete={() => setShowStatus(true)}
                  />
                </div>
                {showStatus && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-2 text-xs"
                  >
                    <span className="text-slate-700 select-none">&gt; </span>
                    <TerminalTyper
                      text="status: available_for_hire · location: remote · mode: building"
                      startDelay={200}
                    />
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <button
              onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              View Projects
            </button>
            <a href="mailto:kavaniih@proton.me" className="btn-secondary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Work With Me
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-16 flex items-center gap-8">
            <div className="flex flex-col">
              <span className="text-3xl font-black text-white"><CountUp to={7} suffix="+" /></span>
              <span className="text-xs text-slate-500 uppercase tracking-wider">Years Exp.</span>
            </div>
            <div className="w-px h-12 bg-[#1a2040]" />
            <div className="flex flex-col">
              <span className="text-3xl font-black text-white"><CountUp to={21} suffix="+" /></span>
              <span className="text-xs text-slate-500 uppercase tracking-wider">Projects</span>
            </div>
            <div className="w-px h-12 bg-[#1a2040]" />
            <div className="flex flex-col">
              <span className="text-3xl font-black text-white"><CountUp to={11} suffix="+" /></span>
              <span className="text-xs text-slate-500 uppercase tracking-wider">Companies</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Social links */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="fixed right-6 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col gap-4"
      >
        {[
          { href: 'https://twitter.com/Kavaniih', icon: 'M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z' },
          { href: 'https://www.linkedin.com/in/maruf-abdulsomad-820463245/', icon: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z' },
          { href: 'https://github.com/Kavanih', icon: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22' },
        ].map(({ href, icon }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 flex items-center justify-center rounded-lg glass-card text-slate-500 hover:text-[#00d4ff] hover:border-[#00d4ff]/30 transition-all duration-200"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={icon} />
            </svg>
          </a>
        ))}
        <div className="w-px h-16 bg-[#1a2040] mx-auto mt-2" />
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="mono text-xs text-slate-600 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-[#00d4ff]/50 to-transparent"
        />
      </motion.div>
    </section>
  )
}
