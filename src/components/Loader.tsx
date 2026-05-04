import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const BOOT_LINES: Array<{ label: string; detail: string; color: string }> = [
  { label: 'BOOT',    detail: 'kernel 0xKALES v2.4.1 ...........................', color: '#00d4ff' },
  { label: 'OK',      detail: 'mounting neural_network.py             [loaded]', color: '#06ffd4' },
  { label: 'OK',      detail: 'initializing AI agent runtime          [online]', color: '#06ffd4' },
  { label: 'OK',      detail: 'syncing Web3 nodes (ETH/SOL/COSMOS)    [synced]', color: '#8b5cf6' },
  { label: 'OK',      detail: 'compiling smart contracts              [cached]', color: '#8b5cf6' },
  { label: 'OK',      detail: 'spinning up full-stack services        [active]', color: '#00d4ff' },
  { label: 'READY',   detail: 'all systems operational — launching...         ', color: '#06ffd4' },
]

export default function Loader() {
  const [lineIndex, setLineIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  const [showScan, setShowScan] = useState(true)

  useEffect(() => {
    setTimeout(() => setShowScan(false), 600)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setLineIndex(i => {
        if (i < BOOT_LINES.length - 1) return i + 1
        clearInterval(interval)
        return i
      })
    }, 420)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const target = ((lineIndex + 1) / BOOT_LINES.length) * 100
    const step = setInterval(() => {
      setProgress(p => {
        if (p >= target) { clearInterval(step); return p }
        return Math.min(p + 2, target)
      })
    }, 16)
    return () => clearInterval(step)
  }, [lineIndex])

  useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => setDone(true), 400)
    }
  }, [progress])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#020409]"
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="w-full max-w-md px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-10 text-center"
            >
              <span className="mono text-2xl font-bold gradient-text tracking-widest">
                0xKALES
              </span>
            </motion.div>

            <div className="space-y-1.5 mb-8 overflow-hidden" style={{ minHeight: '9rem' }}>
              {BOOT_LINES.slice(0, lineIndex + 1).map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: i === lineIndex ? 1 : 0.35, x: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mono text-xs flex items-center gap-3"
                >
                  <span
                    className="text-[10px] font-bold px-1.5 py-0.5 rounded min-w-[44px] text-center"
                    style={{
                      color: i === lineIndex ? '#020409' : line.color + '80',
                      background: i === lineIndex ? line.color : line.color + '15',
                      border: `1px solid ${line.color}${i === lineIndex ? 'ff' : '30'}`,
                      transition: 'all 0.3s'
                    }}
                  >
                    {line.label}
                  </span>
                  <span
                    className="flex-1 tracking-wider"
                    style={{ color: i === lineIndex ? '#cbd5e1' : '#334155' }}
                  >
                    {line.detail}
                    {i === lineIndex && (
                      <span className="cursor-blink" style={{ color: line.color }}>▋</span>
                    )}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="relative h-px bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#00d4ff] to-[#8b5cf6] rounded-full"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear' }}
              />
              <div
                className="absolute inset-y-0 left-0 bg-white/20 rounded-full blur-sm"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex justify-between mt-3">
              <span className="mono text-xs text-slate-600">sys.boot</span>
              <span className="mono text-xs text-[#00d4ff]">{Math.round(progress)}%</span>
            </div>
          </div>

          <div className="absolute inset-0 pointer-events-none bg-grid opacity-30" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
