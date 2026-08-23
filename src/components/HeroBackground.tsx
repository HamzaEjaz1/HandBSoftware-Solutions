import './HeroBackground.css'

export function HeroBackground() {
  return (
    <div className="hero-bg" aria-hidden="true">
      <svg
        className="hero-bg-svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="hb-code-panel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1a1a1a" />
            <stop offset="100%" stopColor="#0d1117" />
          </linearGradient>
          <linearGradient id="hb-glow-blue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </linearGradient>
          <pattern id="hb-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.035"
              strokeWidth="1"
            />
          </pattern>
          <filter id="hb-blur">
            <feGaussianBlur stdDeviation="35" />
          </filter>
        </defs>

        <rect width="1440" height="900" fill="#030305" />
        <rect width="1440" height="900" fill="url(#hb-grid)" />
        <rect width="1440" height="900" fill="url(#hb-glow-blue)" opacity="0.6" />

        <circle className="hb-orb hb-orb-a" cx="1050" cy="260" r="120" fill="#3B82F6" opacity="0.14" filter="url(#hb-blur)" />
        <circle className="hb-orb hb-orb-b" cx="880" cy="420" r="90" fill="#8B5CF6" opacity="0.12" filter="url(#hb-blur)" />

        {/* Code editor window */}
        <g className="hb-code-window">
          <g transform="translate(720 140)">
          <rect width="520" height="340" rx="16" fill="url(#hb-code-panel)" stroke="#3B82F6" strokeOpacity="0.25" strokeWidth="1.5" />

          {/* Title bar */}
          <rect width="520" height="36" rx="16" fill="#161b22" />
          <rect y="20" width="520" height="16" fill="#161b22" />
          <circle cx="22" cy="18" r="5" fill="#ff5f57" opacity="0.85" />
          <circle cx="42" cy="18" r="5" fill="#febc2e" opacity="0.85" />
          <circle cx="62" cy="18" r="5" fill="#28c840" opacity="0.85" />
          <text x="260" y="22" textAnchor="middle" fill="#7c7c7c" fontFamily="monospace" fontSize="11">
            agent.ts
          </text>

          {/* Line numbers gutter */}
          <rect x="0" y="36" width="44" height="304" fill="#0d1117" opacity="0.85" />

          {/* Code lines */}
          <g fontFamily="JetBrains Mono, monospace" fontSize="13">
            <text className="hb-code-line hb-l1" x="56" y="72" fill="#8B5CF6">import</text>
            <text className="hb-code-line hb-l1b" x="110" y="72" fill="#e6edf3"> {'{ Agent }'}</text>
            <text className="hb-code-line hb-l1c" x="200" y="72" fill="#8B5CF6"> from</text>
            <text className="hb-code-line hb-l1d" x="248" y="72" fill="#84cc16"> '@ai/core'</text>

            <text className="hb-code-line hb-l2" x="56" y="102" fill="#8B5CF6">const</text>
            <text className="hb-code-line hb-l2b" x="100" y="102" fill="#3B82F6"> build</text>
            <text className="hb-code-line hb-l2c" x="148" y="102" fill="#e6edf3"> = async () =&gt; {'{'}</text>

            <text className="hb-code-line hb-l3" x="72" y="132" fill="#8B5CF6">await</text>
            <text className="hb-code-line hb-l3b" x="120" y="132" fill="#e6edf3"> agent.</text>
            <text className="hb-code-line hb-l3c" x="168" y="132" fill="#3B82F6">deploy</text>
            <text className="hb-code-line hb-l3d" x="228" y="132" fill="#e6edf3">({'{'}</text>

            <text className="hb-code-line hb-l4" x="88" y="162" fill="#84cc16">model:</text>
            <text className="hb-code-line hb-l4b" x="148" y="162" fill="#84cc16"> 'gpt-4o'</text>
            <text className="hb-code-line hb-l4c" x="228" y="162" fill="#e6edf3">,</text>

            <text className="hb-code-line hb-l5" x="88" y="192" fill="#84cc16">scale:</text>
            <text className="hb-code-line hb-l5b" x="142" y="192" fill="#3B82F6"> true</text>

            <text className="hb-code-line hb-l6" x="72" y="222" fill="#e6edf3">{'}'});</text>

            <text className="hb-code-line hb-l7" x="56" y="252" fill="#7c7c7c">// Build. Automate. Scale.</text>

            <text className="hb-code-line hb-l8" x="56" y="282" fill="#8B5CF6">return</text>
            <text className="hb-code-line hb-l8b" x="110" y="282" fill="#e6edf3"> agent.</text>
            <text className="hb-code-line hb-l8c" x="158" y="282" fill="#3B82F6">launch</text>
            <text className="hb-code-line hb-l8d" x="218" y="282" fill="#e6edf3">();</text>

            <text className="hb-code-line hb-l9" x="56" y="312" fill="#e6edf3">{'}'}</text>

            {/* Blinking cursor */}
            <rect className="hb-cursor" x="230" y="268" width="2" height="16" fill="#3B82F6" />
          </g>

          {/* Animated scan line */}
          <rect className="hb-scan" x="0" y="36" width="520" height="2" fill="#3B82F6" opacity="0.35" />
          </g>
        </g>

        {/* Floating brackets */}
        <text className="hb-float hb-bracket-a" x="640" y="200" fill="#3B82F6" fontSize="48" opacity="0.15" fontFamily="monospace">
          {'{'}
        </text>
        <text className="hb-float hb-bracket-b" x="1280" y="520" fill="#8B5CF6" fontSize="56" opacity="0.12" fontFamily="monospace">
          {'/>'}
        </text>
        <text className="hb-float hb-bracket-c" x="600" y="620" fill="#84cc16" fontSize="32" opacity="0.1" fontFamily="monospace">
          ( )
        </text>

        {/* Data packets along paths */}
        <circle className="hb-packet hb-packet-1" r="4" fill="#3B82F6">
          <animateMotion dur="4s" repeatCount="indefinite" path="M680,300 L920,300 L920,480" />
        </circle>
        <circle className="hb-packet hb-packet-2" r="3" fill="#8B5CF6">
          <animateMotion dur="5s" repeatCount="indefinite" path="M760,180 L1100,180 L1100,400 L980,400" />
        </circle>
        <circle className="hb-packet hb-packet-3" r="3.5" fill="#84cc16" opacity="0.8">
          <animateMotion dur="6s" repeatCount="indefinite" path="M600,500 L800,500 L800,350 L1200,350" />
        </circle>

        {/* Binary rain */}
        <g className="hb-binary" fill="#3B82F6" fontFamily="monospace" fontSize="10" opacity="0.2">
          <text x="200" y="100">1010</text>
          <text x="320" y="250">0101</text>
          <text x="150" y="400">1100</text>
          <text x="1300" y="150">0011</text>
          <text x="1200" y="650">1011</text>
        </g>
      </svg>
      <div className="hero-bg-overlay" />
    </div>
  )
}
