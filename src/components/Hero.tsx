import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { MagneticButton } from './MagneticButton'
import { Stagger, StaggerItem } from './Stagger'
import { HeroBackground } from './HeroBackground'
import './Hero.css'

const stats = [
  { value: '5+', label: 'Global Markets' },
  { value: '11+', label: 'Core Services' },
  { value: '100%', label: 'Client Focus' },
]

export function Hero() {
  const reduced = useReducedMotion()

  return (
    <section id="home" className="hero section">
      <HeroBackground />

      <div className="container hero-layout">
        <Stagger className="hero-copy" stagger={0.1} delay={0.05}>
          <StaggerItem>
            <p className="eyebrow">AI-First Software Agency</p>
          </StaggerItem>

          <StaggerItem>
            <h1 className="hero-title">
              We build the{' '}
              <span className="gradient-text">future</span>
              <br />
              of your business.
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="hero-lead">
              H&amp;B Software Solutions delivers premium web, mobile, AI automation,
              and construction technology, engineered for growth, efficiency, and
              global scale.
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="btn-row hero-cta">
              <MagneticButton as="a" href="#contact" className="btn btn-primary glow-btn">
                Get Started <ArrowUpRight size={18} />
              </MagneticButton>
              <MagneticButton as="a" href="#services" className="btn btn-ghost">
                View Services
              </MagneticButton>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="hero-stats">
              {stats.map((s) => (
                <div key={s.label} className="hero-stat">
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </StaggerItem>
        </Stagger>

        <motion.div
          className="hero-visual glass-panel"
          initial={reduced ? false : { opacity: 0, x: 48, rotateY: -8 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ delay: 0.35, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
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
