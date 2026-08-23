import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import './SectionBackdrop.css'

export type BackdropVariant =
  | 'grid'
  | 'network'
  | 'waves'
  | 'orbit'
  | 'circuit'
  | 'pulse'

type Props = {
  variant?: BackdropVariant
  className?: string
}

export function SectionBackdrop({ variant = 'grid', className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return
    const node = ref.current
    if (!node) return

    const onMove = (event: MouseEvent) => {
      const rect = node.getBoundingClientRect()
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2
      node.style.setProperty('--mx', x.toFixed(3))
      node.style.setProperty('--my', y.toFixed(3))
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [reduced])

  return (
    <div
      ref={ref}
      className={`section-backdrop section-backdrop--${variant}${reduced ? ' is-reduced' : ''}${className ? ` ${className}` : ''}`}
      aria-hidden="true"
    >
      <div className="section-backdrop-parallax">
        {variant === 'grid' && <GridSvg reduced={reduced} />}
        {variant === 'network' && <NetworkSvg reduced={reduced} />}
        {variant === 'waves' && <WavesSvg reduced={reduced} />}
        {variant === 'orbit' && <OrbitSvg reduced={reduced} />}
        {variant === 'circuit' && <CircuitSvg reduced={reduced} />}
        {variant === 'pulse' && <PulseSvg reduced={reduced} />}
      </div>
    </div>
  )
}

function GridSvg({ reduced }: { reduced: boolean }) {
  return (
    <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="sb-grid" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(59,130,246,0.12)" strokeWidth="1" />
        </pattern>
        <radialGradient id="sb-grid-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="600" fill="url(#sb-grid)" className="sb-drift" />
      <circle cx="600" cy="300" r="280" fill="url(#sb-grid-glow)" className="sb-breathe" />
      {!reduced && (
        <>
          <circle className="sb-float-a" cx="180" cy="120" r="3" fill="#3B82F6" opacity="0.5" />
          <circle className="sb-float-b" cx="980" cy="420" r="2.5" fill="#8B5CF6" opacity="0.45" />
          <circle className="sb-float-c" cx="720" cy="80" r="2" fill="#84cc16" opacity="0.35" />
        </>
      )}
    </svg>
  )
}

function NetworkSvg({ reduced }: { reduced: boolean }) {
  const nodes = [
    [120, 180], [320, 100], [520, 220], [740, 140], [960, 260], [1080, 120],
    [200, 420], [480, 380], [680, 460], [900, 400],
  ]
  return (
    <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
      <g stroke="rgba(59,130,246,0.15)" strokeWidth="1">
        {nodes.slice(0, -1).map(([x1, y1], i) => {
          const [x2, y2] = nodes[i + 1]
          return <line key={`l-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} className="sb-line-draw" />
        })}
        <line x1="120" y1="180" x2="200" y2="420" opacity="0.6" />
        <line x1="520" y1="220" x2="480" y2="380" opacity="0.6" />
        <line x1="740" y1="140" x2="680" y2="460" opacity="0.6" />
        <line x1="960" y1="260" x2="900" y2="400" opacity="0.6" />
      </g>
      {nodes.map(([cx, cy], i) => (
        <g key={`n-${i}`}>
          <circle cx={cx} cy={cy} r="6" fill="rgba(59,130,246,0.12)" stroke="rgba(59,130,246,0.35)" />
          {!reduced && <circle cx={cx} cy={cy} r="3" fill="#3B82F6" className="sb-node-pulse" style={{ animationDelay: `${i * 0.25}s` }} />}
        </g>
      ))}
      {!reduced && (
        <>
          <circle r="4" fill="#8B5CF6" className="sb-packet">
            <animateMotion dur="5s" repeatCount="indefinite" path="M120,180 L520,220 L740,140 L960,260" />
          </circle>
          <circle r="3" fill="#3B82F6" className="sb-packet">
            <animateMotion dur="7s" repeatCount="indefinite" path="M200,420 L480,380 L680,460 L900,400" />
          </circle>
        </>
      )}
    </svg>
  )
}

function WavesSvg({ reduced }: { reduced: boolean }) {
  return (
    <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
      <path
        className={reduced ? '' : 'sb-wave-a'}
        d="M0,320 C200,260 400,380 600,320 C800,260 1000,380 1200,320 L1200,600 L0,600 Z"
        fill="rgba(59,130,246,0.06)"
      />
      <path
        className={reduced ? '' : 'sb-wave-b'}
        d="M0,380 C250,420 450,300 700,360 C950,420 1100,300 1200,340 L1200,600 L0,600 Z"
        fill="rgba(139,92,246,0.05)"
      />
      <path
        className={reduced ? '' : 'sb-wave-c'}
        d="M0,440 C300,400 500,480 800,430 C950,400 1100,460 1200,420"
        fill="none"
        stroke="rgba(59,130,246,0.2)"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function OrbitSvg({ reduced }: { reduced: boolean }) {
  return (
    <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
      <g transform="translate(600 300)">
        {[80, 140, 210, 280].map((r, i) => (
          <circle
            key={r}
            r={r}
            fill="none"
            stroke="rgba(59,130,246,0.12)"
            strokeWidth="1"
            strokeDasharray="4 8"
            className={reduced ? '' : 'sb-orbit-ring'}
            style={{ animationDelay: `${i * 0.4}s` }}
          />
        ))}
        {!reduced && (
          <>
            <g className="sb-orbit-spin-a">
              <circle cx="140" cy="0" r="5" fill="#3B82F6" opacity="0.7" />
            </g>
            <g className="sb-orbit-spin-b">
              <circle cx="210" cy="0" r="4" fill="#8B5CF6" opacity="0.65" />
            </g>
            <g className="sb-orbit-spin-c">
              <circle cx="280" cy="0" r="3.5" fill="#84cc16" opacity="0.55" />
            </g>
          </>
        )}
      </g>
    </svg>
  )
}

function CircuitSvg({ reduced }: { reduced: boolean }) {
  return (
    <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke="rgba(59,130,246,0.18)" strokeWidth="1.2">
        <path d="M40 120 H280 V220 H480 V160 H720 V300 H960 V240 H1160" className={reduced ? '' : 'sb-circuit-path'} />
        <path d="M80 420 H320 V340 H560 V460 H800 V380 H1120" className={reduced ? '' : 'sb-circuit-path'} style={{ animationDelay: '0.6s' }} />
        <path d="M160 80 V480" opacity="0.5" />
        <path d="M600 60 V540" opacity="0.35" />
        <path d="M1040 100 V500" opacity="0.5" />
      </g>
      {[
        [280, 120], [480, 220], [720, 160], [960, 300],
        [320, 420], [560, 460], [800, 380],
      ].map(([cx, cy], i) => (
        <rect
          key={`${cx}-${cy}`}
          x={cx - 5}
          y={cy - 5}
          width="10"
          height="10"
          rx="2"
          fill="rgba(139,92,246,0.15)"
          stroke="rgba(139,92,246,0.4)"
          className={reduced ? '' : 'sb-chip'}
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
      {!reduced && (
        <circle r="3.5" fill="#3B82F6">
          <animateMotion dur="4s" repeatCount="indefinite" path="M40,120 H280 V220 H480 V160 H720 V300 H960 V240 H1160" />
        </circle>
      )}
    </svg>
  )
}

function PulseSvg({ reduced }: { reduced: boolean }) {
  return (
    <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="sb-pulse-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.25" />
          <stop offset="70%" stopColor="#8B5CF6" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#030305" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="600" cy="300" r="220" fill="url(#sb-pulse-core)" className={reduced ? '' : 'sb-breathe'} />
      {!reduced && (
        <>
          <circle cx="600" cy="300" r="120" className="sb-pulse-ring" fill="none" stroke="#3B82F6" strokeWidth="1" opacity="0.35" />
          <circle cx="600" cy="300" r="180" className="sb-pulse-ring" fill="none" stroke="#8B5CF6" strokeWidth="1" opacity="0.25" style={{ animationDelay: '0.8s' }} />
          <circle cx="600" cy="300" r="240" className="sb-pulse-ring" fill="none" stroke="#3B82F6" strokeWidth="1" opacity="0.15" style={{ animationDelay: '1.6s' }} />
        </>
      )}
    </svg>
  )
}
