import type { ReactNode } from 'react'
import type { LandingVisualId } from '../data/landingServices'
import './LandingGraphics.css'

type Props = {
  visual: LandingVisualId
  variant?: 'hero' | 'showcase' | 'bg'
  className?: string
}

function Wrap({
  variant = 'hero',
  className = '',
  children,
}: {
  variant?: Props['variant']
  className?: string
  children: ReactNode
}) {
  return (
    <div className={`landing-visual landing-visual-${variant} ${className}`} aria-hidden="true">
      {children}
    </div>
  )
}

function WebVisual() {
  return (
    <svg viewBox="0 0 520 360" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lvWeb" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#3B82F6" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
        <radialGradient id="lvWebGlow" cx="50%" cy="40%" r="50%">
          <stop stopColor="#3B82F6" stopOpacity="0.35" />
          <stop offset="1" stopColor="#3B82F6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="260" cy="160" rx="180" ry="120" fill="url(#lvWebGlow)" />
      <rect className="lv-float" x="70" y="48" width="380" height="240" rx="18" fill="rgba(10,18,36,0.85)" stroke="url(#lvWeb)" strokeWidth="1.5" />
      <rect x="70" y="48" width="380" height="36" rx="18" fill="rgba(255,255,255,0.05)" />
      <circle cx="94" cy="66" r="5" fill="#ff5f57" />
      <circle cx="112" cy="66" r="5" fill="#febc2e" />
      <circle cx="130" cy="66" r="5" fill="#28c840" />
      <rect className="lv-pulse-block" x="100" y="104" width="200" height="56" rx="10" fill="url(#lvWeb)" opacity="0.85" />
      <rect x="320" y="104" width="100" height="56" rx="10" fill="rgba(34,211,238,0.15)" stroke="#22D3EE" strokeOpacity="0.4" />
      <rect x="100" y="176" width="140" height="80" rx="10" fill="rgba(59,130,246,0.12)" stroke="#3B82F6" strokeOpacity="0.35" />
      <rect x="256" y="176" width="164" height="80" rx="10" fill="rgba(34,211,238,0.1)" stroke="#22D3EE" strokeOpacity="0.35" />
      <path className="lv-scan" d="M70 100 H450" stroke="#22D3EE" strokeWidth="2" opacity="0.5" />
      <circle className="lv-orbit-dot" cx="430" cy="88" r="6" fill="#22D3EE" />
    </svg>
  )
}

function SoftwareVisual() {
  return (
    <svg viewBox="0 0 520 360" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lvSoft" x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#3B82F6" />
          <stop offset="1" stopColor="#6366F1" />
        </linearGradient>
      </defs>
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          className="lv-layer"
          x={90 + i * 28}
          y={70 + i * 28}
          width="300"
          height="160"
          rx="16"
          fill={`rgba(59,130,246,${0.06 + i * 0.05})`}
          stroke="url(#lvSoft)"
          strokeOpacity={0.3 + i * 0.2}
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}
      <rect x="150" y="130" width="180" height="14" rx="7" fill="#3B82F6" opacity="0.55" />
      <rect x="150" y="158" width="120" height="10" rx="5" fill="#6366F1" opacity="0.45" />
      <rect x="150" y="180" width="150" height="10" rx="5" fill="#3B82F6" opacity="0.3" />
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={`b${i}`}
          className="lv-bar"
          x={160 + i * 42}
          y={230}
          width="28"
          height={40 + i * 12}
          rx="6"
          fill="url(#lvSoft)"
          style={{ animationDelay: `${i * 0.12}s` }}
        />
      ))}
    </svg>
  )
}

function MobileVisual() {
  return (
    <svg viewBox="0 0 520 360" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lvMob" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#3B82F6" />
          <stop offset="1" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <rect className="lv-float" x="200" y="36" width="120" height="250" rx="28" fill="rgba(8,14,28,0.95)" stroke="url(#lvMob)" strokeWidth="2.5" />
      <rect x="228" y="52" width="64" height="8" rx="4" fill="rgba(255,255,255,0.12)" />
      <rect x="214" y="76" width="92" height="170" rx="12" fill="rgba(59,130,246,0.08)" />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          className="lv-app-card"
          x="226"
          y={90 + i * 48}
          width="68"
          height="34"
          rx="8"
          fill="#3B82F6"
          opacity={0.35 + i * 0.15}
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}
      <circle className="lv-notif" cx="302" cy="64" r="10" fill="#06B6D4" />
      <rect className="lv-float-delayed" x="80" y="100" width="90" height="70" rx="14" fill="rgba(6,182,212,0.12)" stroke="#06B6D4" strokeOpacity="0.45" />
      <rect className="lv-float" x="350" y="140" width="90" height="70" rx="14" fill="rgba(59,130,246,0.12)" stroke="#3B82F6" strokeOpacity="0.45" />
    </svg>
  )
}

function AiVisual() {
  return (
    <svg viewBox="0 0 520 360" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lvAi" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#6366F1" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <circle className="lv-orbit" cx="260" cy="180" r="110" stroke="#6366F1" strokeOpacity="0.35" strokeDasharray="8 10" />
      <circle className="lv-orbit-rev" cx="260" cy="180" r="72" stroke="#22D3EE" strokeOpacity="0.4" strokeDasharray="5 8" />
      <rect x="214" y="134" width="92" height="92" rx="24" fill="rgba(99,102,241,0.18)" stroke="url(#lvAi)" strokeWidth="2" />
      <circle className="lv-core" cx="260" cy="168" r="14" fill="#6366F1" />
      <rect x="232" y="192" width="56" height="8" rx="4" fill="#22D3EE" opacity="0.7" />
      <rect x="242" y="208" width="36" height="6" rx="3" fill="#6366F1" opacity="0.5" />
      <circle r="7" fill="#22D3EE">
        <animateMotion dur="7s" repeatCount="indefinite" path="M370,180 A110,110 0 1,1 369,181" />
      </circle>
      <circle r="5" fill="#6366F1">
        <animateMotion dur="5s" repeatCount="indefinite" path="M332,140 A72,72 0 1,0 333,140" />
      </circle>
    </svg>
  )
}

function EcommerceVisual() {
  return (
    <svg viewBox="0 0 520 360" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lvEcom" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#3B82F6" />
          <stop offset="1" stopColor="#34D399" />
        </linearGradient>
      </defs>
      <rect className="lv-float" x="80" y="60" width="360" height="220" rx="18" fill="rgba(8,16,30,0.9)" stroke="url(#lvEcom)" strokeOpacity="0.6" />
      <rect x="80" y="60" width="360" height="40" rx="18" fill="rgba(255,255,255,0.04)" />
      <rect x="108" y="74" width="120" height="12" rx="6" fill="#3B82F6" opacity="0.5" />
      <circle className="lv-notif" cx="400" cy="80" r="12" fill="#34D399" opacity="0.85" />
      {[0, 1, 2].map((i) => (
        <g key={i} className="lv-product" style={{ animationDelay: `${i * 0.18}s` }}>
          <rect x={110 + i * 110} y="124" width="90" height="110" rx="12" fill="rgba(59,130,246,0.1)" stroke="#3B82F6" strokeOpacity="0.35" />
          <rect x={122 + i * 110} y="138" width="66" height="46" rx="8" fill="url(#lvEcom)" opacity="0.55" />
          <rect x={122 + i * 110} y="196" width="50" height="8" rx="4" fill="#34D399" opacity="0.6" />
          <rect x={122 + i * 110} y="212" width="36" height="6" rx="3" fill="#3B82F6" opacity="0.4" />
        </g>
      ))}
    </svg>
  )
}

function CrmVisual() {
  return (
    <svg viewBox="0 0 520 360" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lvCrm" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#3B82F6" />
          <stop offset="1" stopColor="#A78BFA" />
        </linearGradient>
      </defs>
      {['Lead', 'Qualified', 'Won'].map((label, i) => (
        <g key={label} className="lv-kanban" style={{ animationDelay: `${i * 0.15}s` }}>
          <rect x={70 + i * 140} y="70" width="120" height="220" rx="14" fill="rgba(59,130,246,0.07)" stroke="url(#lvCrm)" strokeOpacity="0.4" />
          <text x={90 + i * 140} y="100" fill="#94A3B8" fontSize="13" fontFamily="monospace">
            {label}
          </text>
          {[0, 1, 2 - i].map((j) => (
            <rect
              key={j}
              x={84 + i * 140}
              y={120 + j * 50}
              width="92"
              height="36"
              rx="8"
              fill={i === 2 ? 'rgba(167,139,250,0.35)' : 'rgba(59,130,246,0.25)'}
            />
          ))}
        </g>
      ))}
      <path className="lv-flow" d="M190 170 H210" stroke="#A78BFA" strokeWidth="2" />
      <path className="lv-flow" d="M330 170 H350" stroke="#A78BFA" strokeWidth="2" />
    </svg>
  )
}

function EstimationVisual() {
  return (
    <svg viewBox="0 0 520 360" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lvEst" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#F59E0B" />
          <stop offset="1" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
      <rect x="70" y="50" width="380" height="260" rx="14" fill="rgba(15,23,42,0.9)" stroke="#3B82F6" strokeOpacity="0.35" />
      <g stroke="#3B82F6" strokeOpacity="0.12" strokeWidth="0.8">
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`h${i}`} x1="70" y1={50 + i * 32} x2="450" y2={50 + i * 32} />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={`v${i}`} x1={70 + i * 32} y1="50" x2={70 + i * 32} y2="310" />
        ))}
      </g>
      <path className="lv-blueprint" d="M140 250 L240 110 L360 200 L330 280 L120 280 Z" stroke="url(#lvEst)" strokeWidth="2.5" fill="rgba(245,158,11,0.1)" />
      <line className="lv-measure" x1="140" y1="180" x2="300" y2="180" stroke="#22D3EE" strokeWidth="2" />
      <text x="190" y="172" fill="#22D3EE" fontSize="12" fontFamily="monospace">
        48.2m
      </text>
      <rect className="lv-float" x="340" y="70" width="90" height="70" rx="10" fill="rgba(59,130,246,0.2)" stroke="#3B82F6" strokeOpacity="0.5" />
      <text x="354" y="100" fill="#E2E8F0" fontSize="11" fontFamily="monospace">
        EST
      </text>
      <text x="354" y="118" fill="#94A3B8" fontSize="10" fontFamily="monospace">
        $248k
      </text>
    </svg>
  )
}

function BoqVisual() {
  return (
    <svg viewBox="0 0 520 360" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lvBoq" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#3B82F6" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <rect className="lv-float" x="60" y="50" width="200" height="260" rx="14" fill="rgba(15,23,42,0.92)" stroke="#3B82F6" strokeOpacity="0.45" />
      <text x="84" y="88" fill="#94A3B8" fontSize="12" fontFamily="monospace">
        DRAWING
      </text>
      <path className="lv-blueprint" d="M95 140 L155 90 L210 150 L190 250 L90 250 Z" stroke="#3B82F6" strokeWidth="2" fill="rgba(59,130,246,0.12)" />
      <line className="lv-measure" x1="110" y1="170" x2="180" y2="170" stroke="#F59E0B" strokeWidth="2" />
      <rect className="lv-float-delayed" x="290" y="50" width="170" height="260" rx="14" fill="rgba(15,23,42,0.92)" stroke="#F59E0B" strokeOpacity="0.45" />
      <text x="314" y="88" fill="#94A3B8" fontSize="12" fontFamily="monospace">
        BOQ
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="314" y={110 + i * 34} width="122" height="22" rx="6" fill="rgba(245,158,11,0.12)" />
          <rect
            className="lv-bar"
            x="314"
            y={110 + i * 34}
            width={70 + i * 10}
            height="22"
            rx="6"
            fill="url(#lvBoq)"
            opacity="0.55"
            style={{ animationDelay: `${i * 0.1}s` }}
          />
        </g>
      ))}
      <path className="lv-flow" d="M270 180 H290" stroke="#F59E0B" strokeWidth="2" markerEnd="url(#lvArrow)" />
      <defs>
        <marker id="lvArrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6" fill="#F59E0B" />
        </marker>
      </defs>
    </svg>
  )
}

const VISUALS: Record<LandingVisualId, () => ReactNode> = {
  web: WebVisual,
  software: SoftwareVisual,
  mobile: MobileVisual,
  ai: AiVisual,
  ecommerce: EcommerceVisual,
  crm: CrmVisual,
  estimation: EstimationVisual,
  boq: BoqVisual,
}

export function LandingGraphic({ visual, variant = 'hero', className = '' }: Props) {
  const Graphic = VISUALS[visual]
  return (
    <Wrap variant={variant} className={className}>
      <Graphic />
    </Wrap>
  )
}
