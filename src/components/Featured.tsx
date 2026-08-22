import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Reveal } from './Reveal'
import { useCountUp } from '../hooks/useCountUp'
import './Featured.css'

export function AppDevelopment() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { amount: 0.35, once: true })
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [60, -40])
  const rotateY = useTransform(scrollYProgress, [0.2, 0.6], [18, 0])
  const users = useCountUp(1284, inView)
  const uptime = useCountUp(99, inView)

  return (
    <section id="app-dev" className="section featured-section" ref={ref}>
      <div className="container featured-grid">
        <Reveal>
          <p className="eyebrow">App Development</p>
          <h2 className="section-title">Mobile experiences built for growth</h2>
          <p className="section-lead">
            Build powerful mobile experiences for your customers and teams with
            scalable applications designed around your business needs.
          </p>
        </Reveal>

        <motion.div
          className="phone-wrap"
          style={reduced ? undefined : { y, rotateY, transformPerspective: 900 }}
          initial={reduced ? false : { opacity: 0, y: 80, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={`phone ${inView ? 'is-active' : ''}`}>
            <div className="phone-notch" />
            <div className="phone-screen">
              <div className="app-header ui-item">Operations Hub</div>
              <div className="app-stats">
                <div className="ui-item stat">
                  <span>Active Users</span>
                  <strong>{users}</strong>
                </div>
                <div className="ui-item stat">
                  <span>Uptime</span>
                  <strong>{uptime}%</strong>
                </div>
              </div>
              <div className="app-chart ui-item">
                <span style={{ height: '42%' }} />
                <span style={{ height: '68%' }} />
                <span style={{ height: '55%' }} />
                <span style={{ height: '82%' }} />
                <span style={{ height: '70%' }} />
              </div>
              <div className="app-cards">
                <div className="ui-item mini-card">Orders synced</div>
                <div className="ui-item mini-card">Automation live</div>
              </div>
              <div className="app-toast ui-item">New insight ready →</div>
              <button type="button" className="app-cta ui-item">
                Open Dashboard
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export function AIAutomation() {
  const stages = ['User', 'AI Agent', 'Automation', 'Business Result']
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })

  return (
    <section id="ai" className="section section-soft">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">AI Agents & Automation</p>
          <h2 className="section-title">Intelligent workflows that compound efficiency</h2>
          <p className="section-lead">
            Automate repetitive work with AI agents that connect people, systems, and outcomes.
          </p>
        </Reveal>

        <div ref={ref} className={`ai-flow ${inView ? 'is-active' : ''}`}>
          {stages.map((stage, i) => (
            <div key={stage} className="ai-stage" style={{ '--i': i } as React.CSSProperties}>
              <div className={`ai-node ${i === 1 ? 'orb' : ''}`}>
                {i === 1 ? <span className="orb-core" /> : null}
                <strong>{stage}</strong>
              </div>
              {i < stages.length - 1 ? <div className="ai-line" aria-hidden="true" /> : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ChatbotDemo() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.45 })
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!inView) return
    const timers = [400, 1100, 1800, 2600, 3400].map((ms, i) =>
      window.setTimeout(() => setStep(i + 1), ms),
    )
    return () => timers.forEach(clearTimeout)
  }, [inView])

  return (
    <section id="chatbot" className="section">
      <div className="container featured-grid reverse">
        <Reveal>
          <p className="eyebrow">Chatbot Development</p>
          <h2 className="section-title">Conversations that support real business operations</h2>
          <p className="section-lead">
            Intelligent conversational solutions for customer support, lead generation,
            FAQs, and internal business workflows.
          </p>
        </Reveal>

        <div ref={ref} className={`chat-window ${step >= 1 ? 'show' : ''}`}>
          <div className="chat-top">
            <span className="dot" />
            <strong>H&B Business Assistant</strong>
          </div>
          {step >= 2 && (
            <div className="bubble user">Can you help me request a project estimate?</div>
          )}
          {step === 3 && (
            <div className="bubble typing" aria-label="Assistant is typing">
              <span />
              <span />
              <span />
            </div>
          )}
          {step >= 4 && (
            <div className="bubble bot">
              Absolutely. I can collect requirements for software, AI automation, or
              construction estimation and connect you with the right team.
            </div>
          )}
          {step >= 5 && (
            <div className="chat-suggestions">
              <button type="button">Software Project</button>
              <button type="button">AI Automation</button>
              <button type="button">Construction Estimate</button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export function DigitalTransformation() {
  const stages = ['Traditional Business', 'Digital Workflow', 'Automated Business']
  const [active, setActive] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })

  useEffect(() => {
    if (!inView) return
    const id = window.setInterval(() => {
      setActive((v) => (v + 1) % stages.length)
    }, 2200)
    return () => clearInterval(id)
  }, [inView, stages.length])

  return (
    <section id="digital" className="section section-soft">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Digital Transformation</p>
          <h2 className="section-title">From legacy process to automated growth</h2>
        </Reveal>
        <div ref={ref} className="transform-track">
          {stages.map((label, i) => (
            <div
              key={label}
              className={`transform-card ${active === i ? 'is-active' : ''} ${i < active ? 'is-done' : ''}`}
            >
              <span>0{i + 1}</span>
              <h3>{label}</h3>
              <p>
                {i === 0 && 'Manual steps, fragmented tools, and slow handoffs.'}
                {i === 1 && 'Connected systems, clearer workflows, and digital visibility.'}
                {i === 2 && 'Automated operations with measurable business outcomes.'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function UIUXShowcase() {
  const phases = ['Wireframe', 'Design', 'Final Product']
  const [phase, setPhase] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })

  useEffect(() => {
    if (!inView) return
    const id = window.setInterval(() => setPhase((p) => (p + 1) % 3), 2400)
    return () => clearInterval(id)
  }, [inView])

  return (
    <section id="uiux" className="section">
      <div className="container featured-grid">
        <Reveal>
          <p className="eyebrow">UI/UX Design</p>
          <h2 className="section-title">Wireframe to polished product</h2>
          <p className="section-lead">
            Simple, intuitive, and engaging digital experiences designed around users
            and business goals.
          </p>
          <div className="phase-pills">
            {phases.map((p, i) => (
              <button
                key={p}
                type="button"
                className={phase === i ? 'active' : ''}
                onClick={() => setPhase(i)}
              >
                {p}
              </button>
            ))}
          </div>
        </Reveal>

        <div ref={ref} className={`browser-frame phase-${phase}`}>
          <div className="browser-bar">
            <span />
            <span />
            <span />
          </div>
          <div className="browser-body">
            <div className="wire block a" />
            <div className="wire block b" />
            <div className="wire block c" />
            <div className="design panel" />
            <div className="final hero-block" />
            <div className="final cards-block">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function StaffAugmentation() {
  const roles = [
    { role: 'Developer', focus: 'Full-stack delivery' },
    { role: 'Designer', focus: 'Product experience' },
    { role: 'QA Engineer', focus: 'Quality & reliability' },
    { role: 'Project Lead', focus: 'Delivery & coordination' },
  ]

  return (
    <section id="staff" className="section section-soft">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Staff Augmentation</p>
          <h2 className="section-title">Extend your team with specialists who ship</h2>
        </Reveal>
        <div className="grid-4">
          {roles.map((r, i) => (
            <Reveal key={r.role} delay={i * 0.08} className="team-card card">
              <div className="avatar" aria-hidden="true">
                {r.role.slice(0, 1)}
              </div>
              <h3>{r.role}</h3>
              <p>{r.focus}</p>
              <div className="team-line" aria-hidden="true" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function RemoteTeam() {
  return (
    <section id="remote" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Remote Team Creation</p>
          <h2 className="section-title">Global Teams → Remote Collaboration → Business Growth</h2>
          <p className="section-lead">
            Build a dedicated remote technology team tailored to your stack and delivery model.
          </p>
        </Reveal>
        <Reveal className="remote-network">
          <svg viewBox="0 0 700 280" aria-hidden="true">
            <path className="map-path" d="M80 140 C200 40, 320 40, 420 140 S600 240, 640 120" stroke="#2F6FD6" fill="none" strokeWidth="2" />
            {[80, 220, 360, 500, 640].map((x, i) => (
              <g key={x}>
                <circle cx={x} cy={i % 2 === 0 ? 140 : 90 + i * 18} r="8" fill="#1F5CC5" />
                <circle cx={x} cy={i % 2 === 0 ? 140 : 90 + i * 18} r="16" fill="#2F6FD6" opacity="0.2" className="map-pulse" />
              </g>
            ))}
            <circle r="3.5" fill="#BFC3C8">
              <animateMotion dur="5s" repeatCount="indefinite" path="M80 140 C200 40, 320 40, 420 140 S600 240, 640 120" />
            </circle>
          </svg>
        </Reveal>
      </div>
    </section>
  )
}
