import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mouseX = 0, mouseY = 0
    let ringX = 0, ringY = 0
    let raf: number
    let isHovering = false

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.transform = `translate(${mouseX - 3}px, ${mouseY - 3}px)`
    }

    const loop = () => {
      ringX += (mouseX - ringX) * 0.1
      ringY += (mouseY - ringY) * 0.1
      ring.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px)`
      raf = requestAnimationFrame(loop)
    }

    const onEnter = (e: Event) => {
      const target = e.currentTarget as HTMLElement
      isHovering = true
      const isBtn = target.tagName === 'BUTTON' || target.tagName === 'A'
      ring.style.width = isBtn ? '48px' : '40px'
      ring.style.height = isBtn ? '48px' : '40px'
      ring.style.borderColor = isBtn ? '#8b5cf6' : '#06ffd4'
      ring.style.background = isBtn ? 'rgba(139,92,246,0.08)' : 'rgba(6,255,212,0.05)'
      dot.style.opacity = '0'
    }

    const onLeave = () => {
      isHovering = false
      ring.style.width = '36px'
      ring.style.height = '36px'
      ring.style.borderColor = 'rgba(0,212,255,0.5)'
      ring.style.background = 'transparent'
      dot.style.opacity = '1'
    }

    document.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(loop)

    const attach = () => {
      document.querySelectorAll('a, button, [data-hover]').forEach(el => {
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
    }
    attach()
    const observer = new MutationObserver(attach)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{
          width: '6px',
          height: '6px',
          background: '#00d4ff',
          boxShadow: '0 0 8px #00d4ff, 0 0 16px #00d4ff60',
          transition: 'opacity 0.2s',
        }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full"
        style={{
          width: '36px',
          height: '36px',
          border: '1px solid rgba(0,212,255,0.5)',
          transition: 'width 0.25s ease, height 0.25s ease, border-color 0.25s ease, background 0.25s ease',
        }}
      />
    </>
  )
}
