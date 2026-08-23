import { useMemo, useState } from 'react'
import { Clock, Globe2, MapPin, Radio } from 'lucide-react'
import { Reveal } from './Reveal'
import './GlobalPresence.css'

type Region = {
  id: string
  flag: string
  name: string
  tag: string
  focus: string
  x: number
  y: number
  hq?: boolean
}

const REGIONS: Region[] = [
  {
    id: 'usa',
    flag: '🇺🇸',
    name: 'USA',
    tag: 'North America',
    focus: 'SaaS, AI products & enterprise software',
    x: 32,
    y: 42,
  },
  {
    id: 'pakistan',
    flag: '🇵🇰',
    name: 'Pakistan',
    tag: 'Global HQ',
    focus: 'Development hub, construction tech & delivery',
    x: 68,
    y: 46,
    hq: true,
  },
  {
    id: 'qatar',
    flag: '🇶🇦',
    name: 'Qatar',
    tag: 'GCC',
    focus: 'Digital transformation & construction',
    x: 61,
    y: 52,
  },
  {
    id: 'saudi',
    flag: '🇸🇦',
    name: 'Saudi Arabia',
    tag: 'GCC',
    focus: 'Enterprise systems & estimation services',
    x: 58,
    y: 56,
  },
  {
    id: 'uae',
    flag: '🇦🇪',
    name: 'UAE',
    tag: 'GCC',
    focus: 'Automation, apps & business solutions',
    x: 63,
    y: 55,
  },
]

const ARCS: [string, string][] = [
  ['usa', 'pakistan'],
  ['usa', 'saudi'],
  ['pakistan', 'qatar'],
  ['pakistan', 'uae'],
  ['saudi', 'uae'],
  ['qatar', 'uae'],
]

const STATS = [
  { icon: Globe2, value: '5', label: 'Countries' },
  { icon: MapPin, value: '3', label: 'Continents' },
  { icon: Clock, value: '24/7', label: 'Global support' },
]

function toXY(p: { x: number; y: number }, cx: number, cy: number, r: number) {
  return {
    x: cx + ((p.x - 50) / 50) * r * 0.82,
    y: cy + ((p.y - 50) / 50) * r * 0.82,
  }
}

function makeArc(a: { x: number; y: number }, b: { x: number; y: number }) {
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2 - Math.hypot(a.x - b.x, a.y - b.y) * 0.28
  return `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`
}

export function GlobalPresence() {
  const [active, setActive] = useState<string>('pakistan')

  const CX = 500
  const CY = 270
  const R = 205

  const pins = useMemo(
    () => REGIONS.map((r) => ({ ...r, ...toXY(r, CX, CY, R) })),
    [],
  )

  const byId = useMemo(
    () => Object.fromEntries(pins.map((p) => [p.id, p])),
    [pins],
  )

  const selected = byId[active] ?? pins[0]

  return (
    <section id="global" className="section global-section">
      <div className="container">
        <Reveal className="global-head">
          <div className="global-head-copy">
            <p className="eyebrow">Global Presence</p>
            <h2 className="section-title section-title-wide">
              Serving businesses across the globe
            </h2>
            <p className="section-lead">
              From North America to the GCC and South Asia, we deliver technology,
              automation, and construction solutions with local insight and global
              standards.
            </p>
          </div>

          <div className="global-stats">
            {STATS.map((s) => {
              const Icon = s.icon
              return (
                <div key={s.label} className="global-stat glass-panel">
                  <Icon size={18} aria-hidden="true" />
                  <div>
                    <strong>{s.value}</strong>
                    <span>{s.label}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>

        <div className="global-layout">
          <Reveal className="globe-map glass-panel" delay={0.08}>
            <div className="globe-live">
              <Radio size={14} aria-hidden="true" />
              <span>Live global network</span>
            </div>

            <svg
              className="earth-svg"
              viewBox="0 0 1000 540"
              role="img"
              aria-label="Interactive Earth map showing H&B office regions"
            >
              <defs>
                <radialGradient id="gpOcean" cx="34%" cy="30%" r="72%">
                  <stop offset="0%" stopColor="#4b8fe0" />
                  <stop offset="40%" stopColor="#1f5cc5" />
                  <stop offset="75%" stopColor="#0d2f70" />
                  <stop offset="100%" stopColor="#061530" />
                </radialGradient>
                <linearGradient id="gpLand" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#7cb86a" />
                  <stop offset="50%" stopColor="#4f8f4a" />
                  <stop offset="100%" stopColor="#2f6434" />
                </linearGradient>
                <radialGradient id="gpAtmos" cx="50%" cy="50%" r="50%">
                  <stop offset="72%" stopColor="#6eb6ff" stopOpacity="0" />
                  <stop offset="90%" stopColor="#6eb6ff" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#6eb6ff" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="gpArc" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
                <radialGradient id="gpPin" cx="50%" cy="35%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="45%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#030305" />
                </radialGradient>
                <clipPath id="gpClip">
                  <circle cx={CX} cy={CY} r={R} />
                </clipPath>
              </defs>

              <circle cx={CX} cy={CY} r={R + 28} fill="url(#gpAtmos)" />
              <circle cx={CX} cy={CY} r={R} fill="url(#gpOcean)" />

              <g clipPath="url(#gpClip)">
                <g fill="url(#gpLand)" stroke="rgba(15,40,20,0.28)" strokeWidth="0.9">
                  <path d="M355 175c40-30 95-36 130-8 22 18 28 48 10 72-22 30-78 46-122 34-40-10-68-40-58-72 4-14 18-22 40-26z" />
                  <path d="M410 285c18-8 40 4 46 28 6 30-6 70-28 94-16 18-40 20-50 4-10-16-4-48 6-78 6-16 14-40 26-48z" />
                  <path d="M505 168c28-16 62-10 74 16 10 20 4 40-12 48-24 12-58 4-74-16-10-14-8-34 12-48z" />
                  <path d="M525 230c34-14 70 6 82 38 14 40 6 90-22 116-24 22-62 18-78-8-18-30-16-82 2-116 8-16 10-24 16-30z" />
                  <path d="M575 160c70-26 140-12 172 34 22 32 16 78-12 100-48 38-128 34-182-4-36-24-46-68-22-102 8-12 20-22 44-28z" />
                  <path d="M585 255c24-6 46 10 48 32 2 20-14 36-34 36-22 0-42-16-42-34 0-14 12-28 28-34z" />
                  <path d="M700 345c28-10 56 6 60 28 4 20-14 34-36 34-24 0-46-14-46-34 0-12 10-22 22-28z" />
                </g>
              </g>

              <g fill="none" stroke="url(#gpArc)" strokeWidth="1.8">
                {ARCS.map(([from, to]) => {
                  const lit = active === from || active === to
                  return (
                    <path
                      key={`${from}-${to}`}
                      className={`globe-arc ${lit ? 'is-lit' : ''}`}
                      d={makeArc(byId[from], byId[to])}
                    />
                  )
                })}
              </g>

              <circle r="3.5" fill="#3B82F6">
                <animateMotion
                  dur="5s"
                  repeatCount="indefinite"
                  path={makeArc(byId.usa, byId.pakistan)}
                />
              </circle>
              <circle r="3" fill="#8B5CF6">
                <animateMotion
                  dur="3.6s"
                  begin="1s"
                  repeatCount="indefinite"
                  path={makeArc(byId.pakistan, byId.uae)}
                />
              </circle>

              {pins.map((r) => {
                const isActive = active === r.id
                return (
                  <g
                    key={r.id}
                    className={`globe-pin ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setActive(r.id)}
                    onClick={() => setActive(r.id)}
                    style={{ cursor: 'pointer' }}
                    role="button"
                    tabIndex={0}
                    aria-label={`${r.name}, ${r.tag}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setActive(r.id)
                      }
                    }}
                  >
                    {isActive && (
                      <circle
                        className="pin-ring"
                        cx={r.x}
                        cy={r.y}
                        r="18"
                        fill="none"
                        stroke="#3B82F6"
                        strokeWidth="1.5"
                        strokeOpacity="0.6"
                      />
                    )}
                    <circle className="pin-pulse" cx={r.x} cy={r.y} r="14" fill="#3B82F6" />
                    <circle cx={r.x} cy={r.y} r="6.5" fill="url(#gpPin)" />
                    {r.hq && (
                      <circle
                        cx={r.x + 9}
                        cy={r.y - 9}
                        r="4"
                        fill="#84cc16"
                        stroke="#030305"
                        strokeWidth="1"
                      />
                    )}
                  </g>
                )
              })}
            </svg>
          </Reveal>

          <div className="global-panel">
            <Reveal delay={0.12} className="region-spotlight glass-panel">
              <span className="region-spotlight-flag" aria-hidden="true">
                {selected.flag}
              </span>
              <div>
                <p className="region-spotlight-tag mono">
                  {selected.hq ? 'Global Headquarters' : selected.tag}
                </p>
                <h3>{selected.name}</h3>
                <p>{selected.focus}</p>
              </div>
            </Reveal>

            <div className="region-list" role="list">
              {REGIONS.map((c, i) => (
                <Reveal
                  key={c.id}
                  delay={0.06 * i}
                  className={`region-card glass-panel ${active === c.id ? 'is-active' : ''}`}
                  role="listitem"
                  onMouseEnter={() => setActive(c.id)}
                  onFocus={() => setActive(c.id)}
                  tabIndex={0}
                  onClick={() => setActive(c.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setActive(c.id)
                    }
                  }}
                >
                  <span className="region-flag" aria-hidden="true">
                    {c.flag}
                  </span>
                  <div className="region-info">
                    <strong>{c.name}</strong>
                    <span className="mono">{c.tag}</span>
                  </div>
                  {c.hq && <span className="region-hq-badge">HQ</span>}
                  <span className="region-indicator" aria-hidden="true" />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
