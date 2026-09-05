import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  Bot,
  Building2,
  Globe2,
  MonitorSmartphone,
  Sparkles,
} from 'lucide-react'
import { MagneticButton } from './MagneticButton'
import { ROUTES } from '../lib/routes'
import { Stagger, StaggerItem } from './Stagger'
import { HeroBackground } from './HeroBackground'
import { useCountUp } from '../hooks/useCountUp'
import './Hero.css'

const serviceHighlights = [
  { icon: Bot, label: 'AI Agents & Automation' },
  { icon: MonitorSmartphone, label: 'Web & Mobile Apps' },
  { icon: Sparkles, label: 'Full-Stack SaaS' },
  { icon: Building2, label: 'Construction Tech' },
]

function HeroStat({
  end,
  label,
  suffix = '+',
}: {
  end: number
  label: string
  suffix?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const value = useCountUp(end, inView, 1600, suffix)

  return (
    <div ref={ref} className="hero-stat glass-panel">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  )
}

export function Hero() {
  const reduced = useReducedMotion()

  return (
    <section id="home" className="hero section">
      <HeroBackground />

      <div className="container hero-layout">
        <Stagger className="hero-copy" stagger={0.1} delay={0.05}>
          <StaggerItem>
            <p className="eyebrow">Trusted Across 7 Countries</p>
          </StaggerItem>

          <StaggerItem>
            <h1 className="hero-title">
              We build{' '}
              <span className="gradient-text">AI-powered software</span>
              <br />
              that scales worldwide.
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="hero-lead">
              H&amp;B Software Solutions delivers website development for business,
              web &amp; mobile apps, AI agents, SaaS platforms, and construction
              technology from Islamabad to Dubai, UAE, Qatar, Saudi Arabia, and the
              USA—helping companies automate smarter, ship faster, and grow with
              confidence.
            </p>
          </StaggerItem>

          <StaggerItem>
            <ul className="hero-services" aria-label="Core services">
              {serviceHighlights.map(({ icon: Icon, label }) => (
                <li key={label}>
                  <Icon size={15} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem>
            <div className="btn-row hero-cta">
              <MagneticButton as="a" to={ROUTES.homeSections.contact} className="btn btn-primary glow-btn">
                Start Your Project <ArrowUpRight size={18} />
              </MagneticButton>
              <MagneticButton as="a" to={ROUTES.homeSections.services} className="btn btn-ghost">
                Explore Services
              </MagneticButton>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="hero-stats">
              <HeroStat end={500} label="Projects Completed" />
              <HeroStat end={200} label="Clients Worldwide" />
              <HeroStat end={7} label="Countries Served" suffix="+" />
            </div>
          </StaggerItem>
        </Stagger>

        <motion.div
          className="hero-visual glass-panel"
          initial={reduced ? false : { opacity: 0, x: 48, rotateY: -8 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ delay: 0.35, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-trust-banner">
            <Globe2 size={16} aria-hidden="true" />
            <span>500+ projects · 200+ clients · 24/7 global delivery</span>
          </div>

          <div className="hero-visual-grid" aria-hidden="true">
            <div className="hv-cell hv-large">
              <span className="mono">AI Agents</span>
              <div className="hv-bar" />
              <div className="hv-bar short" />
            </div>
            <div className="hv-cell">
              <span className="mono">RAG</span>
            </div>
            <div className="hv-cell hv-accent">
              <span className="mono">SaaS</span>
            </div>
            <div className="hv-cell">
              <span className="mono">BOQ</span>
            </div>
            <div className="hv-cell hv-wide">
              <span className="mono">Full-Stack · Cloud · Automation</span>
            </div>
          </div>
          <p className="hero-visual-caption mono">
            // Build. Automate. Scale.
          </p>
        </motion.div>
      </div>

      <div className="hero-fade" aria-hidden="true" />
    </section>
  )
}
