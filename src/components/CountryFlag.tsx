import './CountryFlag.css'

export type CountryFlagId =
  | 'usa'
  | 'uk'
  | 'pakistan'
  | 'qatar'
  | 'saudi'
  | 'uae'
  | 'australia'

type Props = {
  id: CountryFlagId
  title: string
  className?: string
}

export function CountryFlag({ id, title, className = '' }: Props) {
  return (
    <span className={`country-flag country-flag--${id}${className ? ` ${className}` : ''}`}>
      <svg
        className="country-flag-svg"
        viewBox="0 0 60 40"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={title}
      >
        <defs>
          <clipPath id={`flag-clip-${id}`}>
            <rect width="60" height="40" rx="3" ry="3" />
          </clipPath>
        </defs>
        <g clipPath={`url(#flag-clip-${id})`}>
          {id === 'usa' && <UsaFlag />}
          {id === 'uk' && <UkFlag />}
          {id === 'pakistan' && <PakistanFlag />}
          {id === 'qatar' && <QatarFlag />}
          {id === 'saudi' && <SaudiFlag />}
          {id === 'uae' && <UaeFlag />}
          {id === 'australia' && <AustraliaFlag />}
        </g>
        <rect
          width="60"
          height="40"
          rx="3"
          ry="3"
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1"
        />
      </svg>
    </span>
  )
}

function UsaFlag() {
  return (
    <g>
      <rect width="60" height="40" fill="#BF0A30" />
      {[1, 3, 5, 7, 9, 11].map((i) => (
        <rect key={i} y={(40 / 13) * i} width="60" height={40 / 13} fill="#FFFFFF" />
      ))}
      <rect width="24" height={(40 / 13) * 7} fill="#002868" />
      {[0, 1, 2, 3, 4].map((row) =>
        Array.from({ length: row % 2 === 0 ? 6 : 5 }).map((_, col) => {
          const cx = row % 2 === 0 ? 2.2 + col * 3.8 : 4.1 + col * 3.8
          const cy = 2.4 + row * 3.7
          return (
            <polygon
              key={`${row}-${col}`}
              points={starPoints(cx, cy, 1.1)}
              fill="#FFFFFF"
            />
          )
        }),
      )}
    </g>
  )
}

function UkFlag() {
  return (
    <g>
      <rect width="60" height="40" fill="#012169" />
      <path d="M0,0 L60,40 M60,0 L0,40" stroke="#FFFFFF" strokeWidth="8" />
      <path d="M0,0 L60,40" stroke="#C8102E" strokeWidth="3" />
      <path d="M60,0 L0,40" stroke="#C8102E" strokeWidth="3" />
      <path d="M30,0 V40 M0,20 H60" stroke="#FFFFFF" strokeWidth="12" />
      <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="7" />
    </g>
  )
}

function PakistanFlag() {
  return (
    <g>
      <rect width="15" height="40" fill="#FFFFFF" />
      <rect x="15" width="45" height="40" fill="#01411C" />
      <circle cx="38" cy="20" r="8.5" fill="#FFFFFF" />
      <circle cx="41" cy="18.5" r="7" fill="#01411C" />
      <polygon points={starPoints(47, 14, 2.4)} fill="#FFFFFF" />
    </g>
  )
}

function QatarFlag() {
  return (
    <g>
      <rect width="60" height="40" fill="#8A1538" />
      <path
        d="M0,0 H18 L24,2.5 L18,5 L24,7.5 L18,10 L24,12.5 L18,15 L24,17.5 L18,20 L24,22.5 L18,25 L24,27.5 L18,30 L24,32.5 L18,35 L24,37.5 L18,40 H0 Z"
        fill="#FFFFFF"
      />
    </g>
  )
}

function SaudiFlag() {
  return (
    <g>
      <rect width="60" height="40" fill="#165D31" />
      {/* Simplified white emblem: calligraphy band + sword */}
      <path
        d="M14 14 C18 11, 24 12, 30 14 C36 16, 42 16, 46 13 C44 16, 38 18, 30 17 C22 16, 16 16, 14 14 Z"
        fill="#FFFFFF"
      />
      <path
        d="M16 20 C22 18, 28 19, 30 20 C32 21, 38 22, 44 19 C40 23, 34 24, 30 23 C26 22, 20 22, 16 20 Z"
        fill="#FFFFFF"
      />
      <rect x="16" y="28" width="24" height="2.4" rx="1.2" fill="#FFFFFF" />
      <path
        d="M40 27.2 Q45 29.5 40 31.8"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="40" cy="29.5" r="1.3" fill="#FFFFFF" />
    </g>
  )
}

function UaeFlag() {
  return (
    <g>
      <rect width="60" height="40" fill="#FFFFFF" />
      <rect width="60" height="13.34" fill="#00732F" />
      <rect y="13.34" width="60" height="13.33" fill="#FFFFFF" />
      <rect y="26.67" width="60" height="13.33" fill="#000000" />
      <rect width="15" height="40" fill="#FF0000" />
    </g>
  )
}

function AustraliaFlag() {
  return (
    <g>
      <rect width="60" height="40" fill="#00008B" />
      {/* Canton UK-style simplified */}
      <rect width="26" height="18" fill="#012169" />
      <path d="M0,0 L26,18 M26,0 L0,18" stroke="#FFFFFF" strokeWidth="2.4" />
      <path d="M0,0 L26,18 M26,0 L0,18" stroke="#C8102E" strokeWidth="1.1" />
      <path d="M13,0 V18 M0,9 H26" stroke="#FFFFFF" strokeWidth="4" />
      <path d="M13,0 V18 M0,9 H26" stroke="#C8102E" strokeWidth="2.2" />
      {/* Commonwealth star */}
      <polygon points={starPoints(13, 29, 3.6, 7)} fill="#FFFFFF" />
      {/* Southern Cross */}
      <polygon points={starPoints(42, 10, 2.2)} fill="#FFFFFF" />
      <polygon points={starPoints(50, 16, 2.5)} fill="#FFFFFF" />
      <polygon points={starPoints(46, 26, 2.1)} fill="#FFFFFF" />
      <polygon points={starPoints(36, 22, 1.8)} fill="#FFFFFF" />
      <polygon points={starPoints(41, 18, 1.1)} fill="#FFFFFF" />
    </g>
  )
}

function starPoints(cx: number, cy: number, r: number, points = 5) {
  const coords: string[] = []
  for (let i = 0; i < points * 2; i++) {
    const angle = (Math.PI / points) * i - Math.PI / 2
    const radius = i % 2 === 0 ? r : r * 0.42
    coords.push(`${cx + Math.cos(angle) * radius},${cy + Math.sin(angle) * radius}`)
  }
  return coords.join(' ')
}
