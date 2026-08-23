import type { ReactNode } from 'react'
import './ServiceGraphics.css'

type Props = {
  serviceId: string
  variant?: 'hero' | 'deliver' | 'process' | 'tech' | 'cta'
  className?: string
}

function GraphicWrap({
  variant = 'hero',
  className = '',
  children,
}: {
  variant?: Props['variant']
  className?: string
  children: ReactNode
}) {
  return (
    <div className={`svc-graphic svc-graphic-${variant} ${className}`} aria-hidden="true">
      {children}
    </div>
  )
}

function SaasGraphic() {
  return (
    <svg viewBox="0 0 400 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect className="sg-panel" x="40" y="30" width="320" height="200" rx="16" stroke="#3B82F6" strokeOpacity="0.4" fill="rgba(59,130,246,0.06)" />
      <rect x="40" y="30" width="320" height="28" rx="16" fill="rgba(255,255,255,0.04)" />
      <circle cx="58" cy="44" r="5" fill="#ff5f57" opacity="0.8" />
      <circle cx="74" cy="44" r="5" fill="#febc2e" opacity="0.8" />
      <circle cx="90" cy="44" r="5" fill="#28c840" opacity="0.8" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} className="sg-bar" x={60 + i * 72} y={180} width="48" height={40 + i * 18} rx="6" fill="url(#sgGrad)" style={{ animationDelay: `${i * 0.15}s` }} />
      ))}
      <path className="sg-line" d="M60 140 L120 120 L180 150 L240 100 L300 130" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" />
      <circle className="sg-node" cx="120" cy="120" r="5" fill="#3B82F6" />
      <circle className="sg-node" cx="180" cy="150" r="5" fill="#8B5CF6" style={{ animationDelay: '0.3s' }} />
      <circle className="sg-node" cx="240" cy="100" r="5" fill="#3B82F6" style={{ animationDelay: '0.6s' }} />
      <defs>
        <linearGradient id="sgGrad" x1="0" y1="1" x2="0" y2="0">
          <stop stopColor="#3B82F6" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function AgentsGraphic() {
  return (
    <svg viewBox="0 0 400 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle className="sg-orbit" cx="200" cy="140" r="90" stroke="#3B82F6" strokeOpacity="0.25" strokeDasharray="6 8" />
      <circle className="sg-orbit sg-orbit-rev" cx="200" cy="140" r="60" stroke="#8B5CF6" strokeOpacity="0.3" strokeDasharray="4 6" />
      <rect x="165" y="105" width="70" height="70" rx="18" fill="rgba(59,130,246,0.15)" stroke="#3B82F6" strokeWidth="1.5" />
      <circle cx="200" cy="125" r="10" fill="#3B82F6" className="sg-pulse" />
      <rect x="178" y="145" width="44" height="6" rx="3" fill="#8B5CF6" opacity="0.7" />
      <rect x="188" y="157" width="24" height="6" rx="3" fill="#3B82F6" opacity="0.5" />
      <circle r="5" fill="#3B82F6">
        <animateMotion dur="6s" repeatCount="indefinite" path="M290,140 A90,90 0 1,1 289,141" />
      </circle>
      <circle r="4" fill="#8B5CF6">
        <animateMotion dur="4s" repeatCount="indefinite" path="M260,80 A60,60 0 1,0 261,80" />
      </circle>
    </svg>
  )
}

function RagGraphic() {
  return (
    <svg viewBox="0 0 400 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect className="sg-doc" x="50" y="60" width="80" height="100" rx="8" stroke="#3B82F6" strokeOpacity="0.5" fill="rgba(59,130,246,0.08)" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="62" y={78 + i * 18} width={56 - i * 8} height="6" rx="3" fill="#3B82F6" opacity={0.4 - i * 0.05} />
      ))}
      <path className="sg-flow" d="M140 110 L200 110" stroke="#8B5CF6" strokeWidth="2" markerEnd="url(#arrow)" />
      <circle className="sg-packet" r="4" fill="#3B82F6">
        <animateMotion dur="2s" repeatCount="indefinite" path="M140,110 L200,110" />
      </circle>
      <rect x="210" y="70" width="120" height="80" rx="12" stroke="#8B5CF6" strokeOpacity="0.5" fill="rgba(139,92,246,0.1)" />
      <circle cx="270" cy="100" r="16" fill="rgba(59,130,246,0.3)" className="sg-pulse" />
      <path d="M262 100 L268 106 L280 92" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <rect key={i} className="sg-chip" x={220 + i * 36} y="130" width="28" height="10" rx="5" fill="#3B82F6" opacity="0.5" style={{ animationDelay: `${i * 0.2}s` }} />
      ))}
      <defs>
        <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6" fill="#8B5CF6" />
        </marker>
      </defs>
    </svg>
  )
}

function WebGraphic() {
  return (
    <svg viewBox="0 0 400 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="70" y="40" width="260" height="180" rx="14" stroke="#3B82F6" strokeOpacity="0.4" fill="rgba(59,130,246,0.06)" />
      <rect x="70" y="40" width="260" height="24" rx="14" fill="rgba(255,255,255,0.05)" />
      <rect className="sg-hero-block" x="90" y="80" width="220" height="50" rx="8" fill="url(#webGrad)" opacity="0.8" />
      <rect x="90" y="145" width="100" height="55" rx="8" stroke="#3B82F6" strokeOpacity="0.3" fill="rgba(59,130,246,0.08)" />
      <rect x="200" y="145" width="110" height="55" rx="8" stroke="#8B5CF6" strokeOpacity="0.3" fill="rgba(139,92,246,0.08)" />
      <path className="sg-scan" x="70" y="64" width="260" height="2" d="M70 64 H330" stroke="#3B82F6" strokeWidth="2" opacity="0.5" />
      <defs>
        <linearGradient id="webGrad" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#3B82F6" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function MobileGraphic() {
  return (
    <svg viewBox="0 0 400 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect className="sg-phone" x="155" y="25" width="90" height="180" rx="18" stroke="#3B82F6" strokeWidth="2" fill="rgba(10,10,10,0.8)" />
      <rect x="175" y="45" width="50" height="8" rx="4" fill="rgba(255,255,255,0.1)" />
      <rect x="168" y="65" width="64" height="120" rx="8" fill="rgba(59,130,246,0.1)" stroke="#3B82F6" strokeOpacity="0.3" />
      {[0, 1, 2].map((i) => (
        <rect key={i} className="sg-app-card" x="175" y={75 + i * 34} width="50" height="24" rx="6" fill="#3B82F6" opacity={0.3 + i * 0.15} style={{ animationDelay: `${i * 0.25}s` }} />
      ))}
      <circle className="sg-notif" cx="230" cy="55" r="8" fill="#8B5CF6" />
    </svg>
  )
}

function ChatbotGraphic() {
  return (
    <svg viewBox="0 0 400 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect className="sg-chat-win" x="60" y="40" width="280" height="200" rx="16" stroke="#8B5CF6" strokeOpacity="0.4" fill="rgba(139,92,246,0.06)" />
      <rect x="60" y="40" width="280" height="32" rx="16" fill="rgba(255,255,255,0.04)" />
      <circle cx="82" cy="56" r="6" fill="#3B82F6" className="sg-pulse" />
      <text x="98" y="60" fill="#999" fontSize="11" fontFamily="monospace">Support Bot</text>
      <rect className="sg-bubble sg-bubble-bot" x="80" y="90" width="140" height="36" rx="12" fill="rgba(59,130,246,0.2)" stroke="#3B82F6" strokeOpacity="0.4" />
      <text x="92" y="112" fill="#ccc" fontSize="10" fontFamily="sans-serif">How can I help you?</text>
      <rect className="sg-bubble sg-bubble-user" x="180" y="140" width="130" height="32" rx="12" fill="rgba(139,92,246,0.25)" stroke="#8B5CF6" strokeOpacity="0.4" />
      <text x="192" y="160" fill="#ddd" fontSize="10" fontFamily="sans-serif">Book a demo</text>
      <g className="sg-typing">
        <circle cx="95" cy="195" r="3" fill="#3B82F6" />
        <circle cx="107" cy="195" r="3" fill="#3B82F6" style={{ animationDelay: '0.15s' }} />
        <circle cx="119" cy="195" r="3" fill="#3B82F6" style={{ animationDelay: '0.3s' }} />
      </g>
      <path className="sg-wave" d="M300 220 Q320 200 340 220 T380 220" stroke="#84cc16" strokeWidth="1.5" fill="none" opacity="0.6" />
    </svg>
  )
}

function DigitalGraphic() {
  return (
    <svg viewBox="0 0 400 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect className="sg-legacy" x="50" y="90" width="90" height="70" rx="8" stroke="#666" strokeOpacity="0.5" fill="rgba(255,255,255,0.03)" strokeDasharray="4 4" />
      <text x="62" y="130" fill="#666" fontSize="10" fontFamily="monospace">Legacy</text>
      <path className="sg-arrow-flow" d="M150 125 L230 125" stroke="#3B82F6" strokeWidth="2" />
      <polygon points="225,120 235,125 225,130" fill="#3B82F6" />
      <circle className="sg-packet" r="4" fill="#8B5CF6">
        <animateMotion dur="2.5s" repeatCount="indefinite" path="M150,125 L230,125" />
      </circle>
      <path className="sg-cloud" d="M270 100 Q310 80 340 100 Q370 100 360 130 Q370 160 330 155 Q310 175 280 155 Q250 160 260 130 Q250 110 270 100" fill="rgba(59,130,246,0.15)" stroke="#3B82F6" strokeOpacity="0.5" />
      <circle cx="310" cy="130" r="3" fill="#84cc16" className="sg-pulse" />
    </svg>
  )
}

function UiuxGraphic() {
  return (
    <svg viewBox="0 0 400 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect className="sg-wire" x="50" y="60" width="130" height="160" rx="10" stroke="#666" strokeDasharray="5 5" fill="none" />
      <rect x="62" y="80" width="106" height="30" rx="4" stroke="#666" strokeDasharray="3 3" fill="none" />
      <rect x="62" y="120" width="50" height="40" rx="4" stroke="#666" strokeDasharray="3 3" fill="none" />
      <rect x="118" y="120" width="50" height="40" rx="4" stroke="#666" strokeDasharray="3 3" fill="none" />
      <path className="sg-morph-arrow" d="M195 140 L235 140" stroke="#8B5CF6" strokeWidth="2" />
      <polygon points="230,135 240,140 230,145" fill="#8B5CF6" />
      <rect className="sg-final" x="250" y="60" width="130" height="160" rx="10" fill="rgba(139,92,246,0.1)" stroke="#8B5CF6" strokeOpacity="0.6" />
      <rect x="262" y="80" width="106" height="30" rx="6" fill="url(#uxGrad)" />
      <rect x="262" y="120" width="50" height="40" rx="6" fill="rgba(59,130,246,0.3)" />
      <rect x="318" y="120" width="50" height="40" rx="6" fill="rgba(139,92,246,0.3)" />
      <defs>
        <linearGradient id="uxGrad" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#3B82F6" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function StaffGraphic() {
  return (
    <svg viewBox="0 0 400 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      {[
        [200, 80],
        [120, 160],
        [280, 160],
        [160, 220],
        [240, 220],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle className="sg-team-node" cx={cx} cy={cy} r="22" fill="rgba(59,130,246,0.15)" stroke="#3B82F6" strokeOpacity="0.5" style={{ animationDelay: `${i * 0.15}s` }} />
          <circle cx={cx} cy={cy - 4} r="8" fill="#3B82F6" opacity="0.7" />
          <rect x={cx - 10} y={cy + 6} width="20" height="8" rx="4" fill="#8B5CF6" opacity="0.5" />
        </g>
      ))}
      <line x1="200" y1="102" x2="120" y2="138" stroke="#3B82F6" strokeOpacity="0.3" />
      <line x1="200" y1="102" x2="280" y2="138" stroke="#3B82F6" strokeOpacity="0.3" />
      <line x1="120" y1="182" x2="160" y2="198" stroke="#8B5CF6" strokeOpacity="0.3" />
      <line x1="280" y1="182" x2="240" y2="198" stroke="#8B5CF6" strokeOpacity="0.3" />
      <circle className="sg-pulse" cx="200" cy="80" r="28" stroke="#3B82F6" strokeOpacity="0.2" fill="none" />
    </svg>
  )
}

function ConstructionGraphic() {
  return (
    <svg viewBox="0 0 400 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="60" y="50" width="280" height="190" rx="10" fill="rgba(59,130,246,0.05)" stroke="#3B82F6" strokeOpacity="0.3" />
      <g stroke="#3B82F6" strokeOpacity="0.15" strokeWidth="0.5">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <line key={`h${i}`} x1="60" y1={50 + i * 24} x2="340" y2={50 + i * 24} />
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
          <line key={`v${i}`} x1={60 + i * 28} y1="50" x2={60 + i * 28} y2="240" />
        ))}
      </g>
      <path className="sg-blueprint" d="M120 180 L200 100 L280 160 L260 220 L100 220 Z" stroke="#8B5CF6" strokeWidth="2" fill="rgba(139,92,246,0.1)" />
      <line className="sg-measure-h" x1="100" y1="140" x2="200" y2="140" stroke="#3B82F6" strokeWidth="2" />
      <line className="sg-measure-v" x1="200" y1="100" x2="200" y2="180" stroke="#84cc16" strokeWidth="2" />
      <text x="130" y="135" fill="#3B82F6" fontSize="9" fontFamily="monospace" opacity="0.8">24.5m</text>
    </svg>
  )
}

const GRAPHICS: Record<string, () => ReactNode> = {
  saas: SaasGraphic,
  agents: AgentsGraphic,
  rag: RagGraphic,
  web: WebGraphic,
  mobile: MobileGraphic,
  chatbot: ChatbotGraphic,
  digital: DigitalGraphic,
  uiux: UiuxGraphic,
  staff: StaffGraphic,
  construction: ConstructionGraphic,
}

export function ServiceGraphic({ serviceId, variant = 'hero', className = '' }: Props) {
  const Graphic = GRAPHICS[serviceId] ?? SaasGraphic
  return (
    <GraphicWrap variant={variant} className={className}>
      <Graphic />
    </GraphicWrap>
  )
}
