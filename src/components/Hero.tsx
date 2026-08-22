import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { MagneticButton } from './MagneticButton'
import './Hero.css'

type GraphNode = { id: number; x: number; y: number; label: string }

const NODES: GraphNode[] = [
  { id: 0, x: 22, y: 28, label: 'Build' },
  { id: 1, x: 58, y: 18, label: 'AI' },
  { id: 2, x: 78, y: 42, label: 'Apps' },
  { id: 3, x: 48, y: 52, label: 'Automate' },
  { id: 4, x: 28, y: 72, label: 'Web' },
  { id: 5, x: 68, y: 74, label: 'Scale' },
  { id: 6, x: 88, y: 62, label: 'Cloud' },
]

const LINKS: [number, number][] = [
  [0, 1],
  [1, 2],
  [0, 3],
  [1, 3],
  [3, 4],
  [3, 5],
  [2, 6],
  [5, 6],
  [4, 5],
]

export function Hero() {
  const visualRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()
  const [active, setActive] = useState<number | null>(3)
  const [cursor, setCursor] = useState({ x: 50, y: 50 })
  const mouse = useRef({ x: 0.5, y: 0.5 })
  const raf = useRef(0)

  const onVisualMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (reduced) return
      const el = visualRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width
      const y = (e.clientY - rect.top) / rect.height
      mouse.current = { x, y }
      setCursor({ x: x * 100, y: y * 100 })
      el.style.setProperty('--px', `${(x - 0.5) * 28}px`)
      el.style.setProperty('--py', `${(y - 0.5) * 22}px`)
    },
    [reduced],
  )

  const onVisualLeave = useCallback(() => {
    const el = visualRef.current
    if (!el) return
    el.style.setProperty('--px', '0px')
    el.style.setProperty('--py', '0px')
    setActive(3)
  }, [])

  useEffect(() => {
    if (reduced) return
    const canvas = canvasRef.current
    const wrap = visualRef.current
    if (!canvas || !wrap) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0
    let h = 0
    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0006,
      vy: -0.00035 - Math.random() * 0.00055,
      r: 1 + Math.random() * 2,
      a: 0.25 + Math.random() * 0.55,
    }))

    const resize = () => {
      const rect = wrap.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const mx = mouse.current.x * w
      const my = mouse.current.y * h

      for (const p of particles) {
        p.x += p.vx + (mouse.current.x - 0.5) * 0.00015
        p.y += p.vy
        if (p.y < -0.05) {
          p.y = 1.05
          p.x = Math.random()
        }
        if (p.x < 0) p.x = 1
        if (p.x > 1) p.x = 0

        const px = p.x * w
        const py = p.y * h
        const dist = Math.hypot(px - mx, py - my)
        if (dist < 120) {
          ctx.beginPath()
          ctx.strokeStyle = `rgba(47, 111, 214, ${0.35 * (1 - dist / 120)})`
          ctx.lineWidth = 1
          ctx.moveTo(px, py)
          ctx.lineTo(mx, my)
          ctx.stroke()
        }

        ctx.beginPath()
        ctx.fillStyle = `rgba(191, 195, 200, ${p.a})`
        ctx.arc(px, py, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      const glow = ctx.createRadialGradient(mx, my, 0, mx, my, 140)
      glow.addColorStop(0, 'rgba(47, 111, 214, 0.22)')
      glow.addColorStop(1, 'rgba(47, 111, 214, 0)')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, w, h)

      raf.current = requestAnimationFrame(draw)
    }

    raf.current = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf.current)
      window.removeEventListener('resize', resize)
    }
  }, [reduced])

  return (
    <section id="home" className="hero section">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.p
            className="hero-tagline"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.55 }}
          >
            Build. Automate. Scale.
          </motion.p>

          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 28, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.12, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            Powering the Next Generation of Businesses
          </motion.h1>

          <motion.p
            className="hero-text"
            initial={reduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.6 }}
          >
            We build digital products and technology solutions that help businesses{' '}
            <strong>grow, automate operations, improve efficiency, and scale globally.</strong>
          </motion.p>

          <motion.div
            className="btn-row"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.55 }}
          >
            <MagneticButton as="a" href="#contact" className="btn btn-primary">
              Start a Project <ArrowRight size={18} />
            </MagneticButton>
            <MagneticButton as="a" href="#services" className="btn btn-secondary">
              Explore Our Services
            </MagneticButton>
          </motion.div>
        </div>

        <div
          className="hero-visual"
          ref={visualRef}
          onMouseMove={onVisualMove}
          onMouseLeave={onVisualLeave}
          role="img"
          aria-label="Interactive technology network visualization"
        >
          <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
          <div className="hero-orb" />
          <div
            className="hero-cursor-ring"
            style={{ left: `${cursor.x}%`, top: `${cursor.y}%` }}
            aria-hidden="true"
          />

          <svg className="hero-network" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="linkGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1F5CC5" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#2F6FD6" stopOpacity="0.85" />
              </linearGradient>
            </defs>
            {LINKS.map(([a, b], i) => {
              const n1 = NODES[a]
              const n2 = NODES[b]
              const lit = active === a || active === b
              return (
                <line
                  key={i}
                  x1={n1.x}
                  y1={n1.y}
                  x2={n2.x}
                  y2={n2.y}
                  className={`net-link ${lit ? 'is-lit' : ''}`}
                  stroke="url(#linkGrad)"
                />
              )
            })}
          </svg>

          {NODES.map((node) => (
            <button
              key={node.id}
              type="button"
              className={`net-node ${active === node.id ? 'is-active' : ''}`}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              onMouseEnter={() => setActive(node.id)}
              onFocus={() => setActive(node.id)}
              onClick={() => setActive(node.id)}
              aria-label={node.label}
            >
              <span className="net-pulse" />
              <span className="net-core" />
              <span className="net-label">{node.label}</span>
            </button>
          ))}

          <div className="hero-chip">
            <span>Enterprise Tech</span>
            <span>AI Innovation</span>
            <span>Construction Tech</span>
          </div>
        </div>
      </div>
    </section>
  )
}
