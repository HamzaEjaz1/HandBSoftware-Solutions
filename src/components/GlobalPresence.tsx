import { useMemo, useState } from 'react'
import { Reveal } from './Reveal'
import './Sections.css'

type Region = {
  id: string
  flag: string
  name: string
  /** Position on decorative Earth disk (0–100%) */
  x: number
  y: number
}

/**
 * Decorative Earth face layout (Americas left → Asia right)
 * so every H&B region stays clearly visible.
 */
const REGIONS: Region[] = [
  { id: 'usa', flag: '🇺🇸', name: 'USA', x: 32, y: 42 },
  { id: 'pakistan', flag: '🇵🇰', name: 'Pakistan', x: 68, y: 46 },
  { id: 'qatar', flag: '🇶🇦', name: 'Qatar', x: 61, y: 52 },
  { id: 'saudi', flag: '🇸🇦', name: 'Saudi Arabia', x: 58, y: 56 },
  { id: 'uae', flag: '🇦🇪', name: 'UAE', x: 63, y: 55 },
]

const ARCS: [string, string][] = [
  ['usa', 'pakistan'],
  ['usa', 'saudi'],
  ['pakistan', 'qatar'],
  ['pakistan', 'uae'],
  ['saudi', 'uae'],
  ['qatar', 'uae'],
]

function toXY(p: { x: number; y: number }, cx: number, cy: number, r: number) {
  return {
    x: cx + ((p.x - 50) / 50) * r * 0.82,
    y: cy + ((p.y - 50) / 50) * r * 0.82,
  }
}

function makeArc(
  a: { x: number; y: number },
  b: { x: number; y: number },
) {
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2 - Math.hypot(a.x - b.x, a.y - b.y) * 0.28
  return `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`
}

export function GlobalPresence() {
  const [active, setActive] = useState<string | null>(null)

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

  return (
    <section id="global" className="section section-soft global-section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Global Presence</p>
          <h2 className="section-title">Serving Businesses Across the Globe</h2>
          <p className="section-lead">
            Supporting businesses across international markets with technology,
            automation, and professional business solutions.
          </p>
        </Reveal>

        <div className="global-layout">
          <Reveal className="globe-map earth-stage" delay={0.1}>
            <div className="earth-bg" aria-hidden="true">
              <img src="/earth-bg.svg" alt="" className="earth-bg-img" />
              <div className="earth-bg-overlay" />
            </div>

            <div className="globe-map-header">
              <span className="globe-map-badge">Our Regions</span>
              <p>USA · Pakistan · Qatar · Saudi Arabia · UAE</p>
            </div>

            <svg
              className="earth-svg"
              viewBox="0 0 1000 540"
              role="img"
              aria-label="SVG Earth highlighting USA, Pakistan, Qatar, Saudi Arabia, and UAE"
            >
              <defs>
                <radialGradient id="earthOcean" cx="34%" cy="30%" r="72%">
                  <stop offset="0%" stopColor="#4b8fe0" />
                  <stop offset="40%" stopColor="#1f5cc5" />
                  <stop offset="75%" stopColor="#0d2f70" />
                  <stop offset="100%" stopColor="#061530" />
                </radialGradient>

                <linearGradient id="earthLand" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#7cb86a" />
                  <stop offset="50%" stopColor="#4f8f4a" />
                  <stop offset="100%" stopColor="#2f6434" />
                </linearGradient>

                <radialGradient id="earthAtmos" cx="50%" cy="50%" r="50%">
                  <stop offset="72%" stopColor="#6eb6ff" stopOpacity="0" />
                  <stop offset="90%" stopColor="#6eb6ff" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#6eb6ff" stopOpacity="0" />
                </radialGradient>

                <radialGradient id="earthShine" cx="30%" cy="26%" r="48%">
                  <stop offset="0%" stopColor="#fff" stopOpacity="0.4" />
                  <stop offset="35%" stopColor="#fff" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#fff" stopOpacity="0" />
                </radialGradient>

                <linearGradient id="earthNight" x1="0" y1="0" x2="1" y2="0.2">
                  <stop offset="0%" stopColor="#000" stopOpacity="0" />
                  <stop offset="60%" stopColor="#000" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="#000" stopOpacity="0.42" />
                </linearGradient>

                <linearGradient id="arcGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#9fd0ff" />
                  <stop offset="100%" stopColor="#d7dbe0" />
                </linearGradient>

                <filter id="pinGlow" x="-120%" y="-120%" width="340%" height="340%">
                  <feGaussianBlur stdDeviation="3.2" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                <radialGradient id="pinCore" cx="50%" cy="35%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="45%" stopColor="#2f6fd6" />
                  <stop offset="100%" stopColor="#071d49" />
                </radialGradient>

                <clipPath id="earthClip">
                  <circle cx={CX} cy={CY} r={R} />
                </clipPath>
              </defs>

              {/* Atmosphere */}
              <circle cx={CX} cy={CY} r={R + 30} fill="url(#earthAtmos)" />
              <circle
                cx={CX}
                cy={CY}
                r={R + 10}
                fill="none"
                stroke="rgba(140,190,255,0.4)"
                strokeWidth="2"
              />

              {/* Ocean sphere */}
              <circle cx={CX} cy={CY} r={R} fill="url(#earthOcean)" />

              <g clipPath="url(#earthClip)">
                {/* Latitude lines */}
                <g fill="none" stroke="rgba(200,225,255,0.14)" strokeWidth="1">
                  {[-0.7, -0.35, 0, 0.35, 0.7].map((t, i) => (
                    <ellipse
                      key={i}
                      cx={CX}
                      cy={CY + t * R * 0.92}
                      rx={R * Math.sqrt(Math.max(0.08, 1 - t * t))}
                      ry={10}
                    />
                  ))}
                  {[-0.65, -0.3, 0, 0.3, 0.65].map((t, i) => (
                    <path
                      key={`m-${i}`}
                      d={`M ${CX + t * R} ${CY - R * 0.92}
                          C ${CX + t * R * 0.2} ${CY - R * 0.3},
                            ${CX + t * R * 0.2} ${CY + R * 0.3},
                            ${CX + t * R} ${CY + R * 0.92}`}
                    />
                  ))}
                </g>

                {/* Continents on Earth */}
                <g fill="url(#earthLand)" stroke="rgba(15,40,20,0.28)" strokeWidth="0.9">
                  {/* North America */}
                  <path d="M355 175c40-30 95-36 130-8 22 18 28 48 10 72-22 30-78 46-122 34-40-10-68-40-58-72 4-14 18-22 40-26z" />
                  {/* South America */}
                  <path d="M410 285c18-8 40 4 46 28 6 30-6 70-28 94-16 18-40 20-50 4-10-16-4-48 6-78 6-16 14-40 26-48z" />
                  {/* Europe */}
                  <path d="M505 168c28-16 62-10 74 16 10 20 4 40-12 48-24 12-58 4-74-16-10-14-8-34 12-48z" />
                  {/* Africa */}
                  <path d="M525 230c34-14 70 6 82 38 14 40 6 90-22 116-24 22-62 18-78-8-18-30-16-82 2-116 8-16 10-24 16-30z" />
                  {/* Asia + Middle East + Pakistan */}
                  <path d="M575 160c70-26 140-12 172 34 22 32 16 78-12 100-48 38-128 34-182-4-36-24-46-68-22-102 8-12 20-22 44-28z" />
                  {/* Arabian peninsula */}
                  <path d="M585 255c24-6 46 10 48 32 2 20-14 36-34 36-22 0-42-16-42-34 0-14 12-28 28-34z" />
                  {/* Australia */}
                  <path d="M700 345c28-10 56 6 60 28 4 20-14 34-36 34-24 0-46-14-46-34 0-12 10-22 22-28z" />
                </g>

                <circle cx={CX} cy={CY} r={R} fill="url(#earthNight)" />
                <circle cx={CX} cy={CY} r={R} fill="url(#earthShine)" />
              </g>

              {/* Region focus ring (Middle East / South Asia) */}
              <ellipse
                cx={CX + 70}
                cy={CY + 10}
                rx="70"
                ry="48"
                fill="rgba(47,111,214,0.08)"
                stroke="rgba(158,200,255,0.45)"
                strokeDasharray="5 6"
              />

              {/* Connection arcs */}
              <g fill="none" stroke="url(#arcGrad)" strokeWidth="1.9">
                {ARCS.map(([from, to]) => {
                  const a = byId[from]
                  const b = byId[to]
                  const lit = !active || active === from || active === to
                  return (
                    <path
                      key={`${from}-${to}`}
                      className={`globe-arc ${lit ? 'is-visible' : 'is-dim'}`}
                      d={makeArc(a, b)}
                    />
                  )
                })}
              </g>

              {/* Packets */}
              <circle r="3.4" fill="#f2f6ff">
                <animateMotion
                  dur="5s"
                  repeatCount="indefinite"
                  path={makeArc(byId.usa, byId.pakistan)}
                />
              </circle>
              <circle r="3" fill="#8ec0ff">
                <animateMotion
                  dur="3.4s"
                  begin="1s"
                  repeatCount="indefinite"
                  path={makeArc(byId.pakistan, byId.uae)}
                />
              </circle>

              {/* Pins */}
              {pins.map((r) => {
                const visible = !active || active === r.id
                const labelY = r.y - 26
                return (
                  <g
                    key={r.id}
                    className={`globe-pin ${active === r.id ? 'is-active' : ''} ${visible ? 'is-visible' : 'is-dim'}`}
                    filter="url(#pinGlow)"
                    onMouseEnter={() => setActive(r.id)}
                    onMouseLeave={() => setActive(null)}
                    style={{ cursor: 'pointer' }}
                  >
                    <line
                      x1={r.x}
                      y1={r.y}
                      x2={r.x}
                      y2={r.y - 12}
                      stroke="#dce6f5"
                      strokeWidth="1.6"
                      strokeOpacity="0.75"
                    />
                    <circle
                      className="pin-pulse"
                      cx={r.x}
                      cy={r.y}
                      r="15"
                      fill="#2f6fd6"
                      opacity="0.3"
                    />
                    <circle cx={r.x} cy={r.y} r="7" fill="url(#pinCore)" />
                    <circle
                      cx={r.x}
                      cy={r.y}
                      r="10"
                      fill="none"
                      stroke="#f0f5ff"
                      strokeOpacity="0.8"
                      strokeWidth="1.4"
                    />
                    <rect
                      x={r.x - 58}
                      y={labelY - 15}
                      width="116"
                      height="22"
                      rx="11"
                      fill="rgba(7,29,73,0.9)"
                      stroke="rgba(126,182,255,0.55)"
                    />
                    <text
                      x={r.x}
                      y={labelY}
                      textAnchor="middle"
                      className="pin-label earth-pin-label"
                    >
                      {r.flag} {r.name}
                    </text>
                  </g>
                )
              })}
            </svg>
          </Reveal>

          <div className="country-cards">
            {REGIONS.map((c, i) => (
              <Reveal
                key={c.id}
                delay={0.08 * i}
                className={`country-card ${active === c.id ? 'is-active' : ''}`}
                onMouseEnter={() => setActive(c.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(c.id)}
                onBlur={() => setActive(null)}
                tabIndex={0}
                role="button"
                aria-label={`Highlight ${c.name} on the Earth map`}
              >
                <span className="country-flag" aria-hidden="true">
                  {c.flag}
                </span>
                <span>{c.name}</span>
                <span className="country-dot" aria-hidden="true" />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
