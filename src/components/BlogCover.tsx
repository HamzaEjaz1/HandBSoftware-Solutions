import './BlogCover.css'

export type BlogCoverVariant =
  | 'agents'
  | 'slm'
  | 'rag'
  | 'devtools'
  | 'vc'
  | 'startups'

type Props = {
  variant: BlogCoverVariant
  label: string
  className?: string
}

export function BlogCover({ variant, label, className = '' }: Props) {
  return (
    <div
      className={`blog-cover blog-cover--${variant}${className ? ` ${className}` : ''}`}
      role="img"
      aria-label={label}
    >
      <svg
        className="blog-cover-svg"
        viewBox="0 0 640 360"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`bg-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0b1220" />
            <stop offset="55%" stopColor="#121a2e" />
            <stop offset="100%" stopColor="#0a0f1a" />
          </linearGradient>
          <linearGradient id={`accent-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
          <pattern id={`grid-${variant}`} width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="rgba(59,130,246,0.12)"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="640" height="360" fill={`url(#bg-${variant})`} />
        <rect width="640" height="360" fill={`url(#grid-${variant})`} />
        <circle cx="520" cy="70" r="120" fill="#3B82F6" opacity="0.12" />
        <circle cx="90" cy="300" r="90" fill="#8B5CF6" opacity="0.1" />

        {variant === 'agents' && <AgentsArt />}
        {variant === 'slm' && <SlmArt />}
        {variant === 'rag' && <RagArt />}
        {variant === 'devtools' && <DevToolsArt />}
        {variant === 'vc' && <VcArt />}
        {variant === 'startups' && <StartupsArt />}
      </svg>
      <span className="blog-cover-label mono">{label}</span>
    </div>
  )
}

function AgentsArt() {
  return (
    <g>
      <g fill="none" stroke="url(#accent-agents)" strokeWidth="2">
        <circle cx="320" cy="170" r="42" />
        <circle cx="210" cy="110" r="22" opacity="0.8" />
        <circle cx="430" cy="110" r="22" opacity="0.8" />
        <circle cx="180" cy="240" r="18" opacity="0.7" />
        <circle cx="460" cy="240" r="18" opacity="0.7" />
        <path d="M278 145 L232 125" />
        <path d="M362 145 L408 125" />
        <path d="M290 205 L198 235" />
        <path d="M350 205 L442 235" />
      </g>
      <circle cx="320" cy="170" r="10" fill="#3B82F6" />
      <circle cx="210" cy="110" r="6" fill="#8B5CF6" />
      <circle cx="430" cy="110" r="6" fill="#8B5CF6" />
      <circle cx="180" cy="240" r="5" fill="#84cc16" />
      <circle cx="460" cy="240" r="5" fill="#84cc16" />
      <rect x="280" y="270" width="80" height="10" rx="5" fill="url(#accent-agents)" opacity="0.7" />
      <rect x="300" y="288" width="40" height="8" rx="4" fill="#3B82F6" opacity="0.4" />
    </g>
  )
}

function SlmArt() {
  return (
    <g>
      <rect
        x="220"
        y="90"
        width="200"
        height="180"
        rx="18"
        fill="rgba(59,130,246,0.08)"
        stroke="url(#accent-slm)"
        strokeWidth="2"
      />
      <rect x="245" y="115" width="40" height="40" rx="8" fill="#3B82F6" opacity="0.8" />
      <rect x="300" y="115" width="40" height="40" rx="8" fill="#8B5CF6" opacity="0.8" />
      <rect x="355" y="115" width="40" height="40" rx="8" fill="#3B82F6" opacity="0.55" />
      <rect x="245" y="170" width="40" height="40" rx="8" fill="#8B5CF6" opacity="0.55" />
      <rect x="300" y="170" width="40" height="40" rx="8" fill="#84cc16" opacity="0.7" />
      <rect x="355" y="170" width="40" height="40" rx="8" fill="#3B82F6" opacity="0.8" />
      <path
        d="M245 240 H395"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="2"
        strokeDasharray="6 6"
      />
      <circle cx="160" cy="180" r="8" fill="#3B82F6" opacity="0.6" />
      <circle cx="480" cy="180" r="8" fill="#8B5CF6" opacity="0.6" />
      <path d="M168 180 H220" stroke="#3B82F6" strokeWidth="2" opacity="0.5" />
      <path d="M420 180 H472" stroke="#8B5CF6" strokeWidth="2" opacity="0.5" />
    </g>
  )
}

function RagArt() {
  return (
    <g>
      <rect
        x="120"
        y="100"
        width="110"
        height="150"
        rx="12"
        fill="rgba(59,130,246,0.1)"
        stroke="#3B82F6"
        strokeWidth="1.5"
        opacity="0.8"
      />
      <rect
        x="265"
        y="80"
        width="110"
        height="190"
        rx="12"
        fill="rgba(139,92,246,0.12)"
        stroke="#8B5CF6"
        strokeWidth="1.5"
      />
      <rect
        x="410"
        y="110"
        width="110"
        height="140"
        rx="12"
        fill="rgba(59,130,246,0.1)"
        stroke="#3B82F6"
        strokeWidth="1.5"
        opacity="0.8"
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={`a-${i}`}
          x="135"
          y={120 + i * 22}
          width="80"
          height="8"
          rx="4"
          fill="#3B82F6"
          opacity={0.35 + i * 0.08}
        />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={`b-${i}`}
          x="280"
          y={100 + i * 24}
          width="80"
          height="10"
          rx="5"
          fill="#8B5CF6"
          opacity={0.35 + i * 0.08}
        />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={`c-${i}`}
          x="425"
          y={130 + i * 24}
          width="80"
          height="10"
          rx="5"
          fill="#84cc16"
          opacity={0.35 + i * 0.1}
        />
      ))}
      <path
        d="M230 175 H265 M375 175 H410"
        stroke="url(#accent-rag)"
        strokeWidth="2.5"
        strokeDasharray="5 5"
      />
    </g>
  )
}

function DevToolsArt() {
  return (
    <g>
      <rect
        x="150"
        y="70"
        width="340"
        height="220"
        rx="16"
        fill="rgba(10,14,24,0.85)"
        stroke="url(#accent-devtools)"
        strokeWidth="2"
      />
      <rect x="150" y="70" width="340" height="36" rx="16" fill="rgba(255,255,255,0.04)" />
      <circle cx="175" cy="88" r="5" fill="#ff5f57" />
      <circle cx="195" cy="88" r="5" fill="#febc2e" />
      <circle cx="215" cy="88" r="5" fill="#28c840" />
      <text x="320" y="93" textAnchor="middle" fill="#7c7c7c" fontFamily="monospace" fontSize="12">
        agent.ts
      </text>
      <g fontFamily="JetBrains Mono, monospace" fontSize="13">
        <text x="175" y="140" fill="#8B5CF6">
          const
        </text>
        <text x="225" y="140" fill="#3B82F6">
          {' build'}
        </text>
        <text x="280" y="140" fill="#e6edf3">
          {' = async () => {'}
        </text>
        <text x="190" y="170" fill="#8B5CF6">
          await
        </text>
        <text x="240" y="170" fill="#e6edf3">
          {' agent.'}
        </text>
        <text x="300" y="170" fill="#3B82F6">
          deploy
        </text>
        <text x="190" y="200" fill="#84cc16">
          {'model: "gpt-4o"'}
        </text>
        <text x="190" y="230" fill="#7c7c7c">
          {'// Ship 3x faster'}
        </text>
        <text x="175" y="260" fill="#e6edf3">
          {'}'}
        </text>
      </g>
    </g>
  )
}

function VcArt() {
  return (
    <g>
      <path
        d="M120 250 L200 210 L280 230 L360 140 L440 170 L520 90"
        fill="none"
        stroke="url(#accent-vc)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M120 250 L200 210 L280 230 L360 140 L440 170 L520 90 L520 280 L120 280 Z"
        fill="url(#accent-vc)"
        opacity="0.12"
      />
      {[
        [120, 250],
        [200, 210],
        [280, 230],
        [360, 140],
        [440, 170],
        [520, 90],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="6" fill={i % 2 ? '#8B5CF6' : '#3B82F6'} />
      ))}
      <rect x="140" y="300" width="70" height="8" rx="4" fill="#3B82F6" opacity="0.35" />
      <rect x="230" y="300" width="110" height="8" rx="4" fill="#8B5CF6" opacity="0.45" />
      <rect x="360" y="300" width="90" height="8" rx="4" fill="#84cc16" opacity="0.4" />
    </g>
  )
}

function StartupsArt() {
  return (
    <g>
      <path
        d="M320 70 L360 150 L450 150 L380 200 L410 280 L320 230 L230 280 L260 200 L190 150 L280 150 Z"
        fill="url(#accent-startups)"
        opacity="0.2"
        stroke="url(#accent-startups)"
        strokeWidth="2"
      />
      <circle cx="200" cy="300" r="18" fill="#3B82F6" opacity="0.7" />
      <circle cx="260" cy="300" r="18" fill="#8B5CF6" opacity="0.7" />
      <circle cx="320" cy="300" r="18" fill="#3B82F6" opacity="0.7" />
      <circle cx="380" cy="300" r="18" fill="#84cc16" opacity="0.7" />
      <circle cx="440" cy="300" r="18" fill="#8B5CF6" opacity="0.7" />
      <path
        d="M200 282 V250 H440 V282"
        fill="none"
        stroke="rgba(255,255,255,0.15)"
        strokeWidth="2"
      />
      <rect x="250" y="120" width="140" height="18" rx="9" fill="#3B82F6" opacity="0.55" />
      <rect x="270" y="150" width="100" height="12" rx="6" fill="#8B5CF6" opacity="0.4" />
    </g>
  )
}
