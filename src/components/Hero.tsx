import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  Bot,
  Building2,
  MapPin,
  MonitorSmartphone,
  Phone,
  Sparkles,
} from 'lucide-react'
import { MagneticButton } from './MagneticButton'
import { SITE } from '../data/site'
import { Stagger, StaggerItem } from './Stagger'
import { HeroBackground } from './HeroBackground'
import { useCountUp } from '../hooks/useCountUp'
import './Hero.css'

const services = [
  {
    id: 'websites',
    label: 'Website development',
    short: 'Websites',
    icon: MonitorSmartphone,
    to: '/services/web-development-islamabad',
    outcome: 'A fast business site that brings Islamabad and Rawalpindi inquiries.',
  },
  {
    id: 'apps',
    label: 'Web & mobile apps',
    short: 'Apps',
    icon: MonitorSmartphone,
    to: '/services/mobile-app-development-islamabad',
    outcome: 'An iOS, Android, or web app your customers can actually use.',
  },
  {
    id: 'ai',
    label: 'AI agents & automation',
    short: 'AI agents',
    icon: Bot,
    to: '/services/ai-automation-islamabad',
    outcome: 'Agents and workflows that take repetitive work off your team.',
  },
  {
    id: 'saas',
    label: 'Full-stack SaaS',
    short: 'SaaS',
    icon: Sparkles,
    to: '/services/software-development-islamabad',
    outcome: 'A product you own, from the first release through scale.',
  },
  {
    id: 'construction',
    label: 'Construction tech',
    short: 'Construction',
    icon: Building2,
    to: '/services/construction-estimation-software',
    outcome: 'Estimation, BOQ, and takeoff tools for construction teams.',
  },
] as const

const markets = [
  { label: 'Islamabad', to: SITE.localPath },
  { label: 'Rawalpindi', to: SITE.localPath },
  { label: 'UAE', to: '/uae' },
  { label: 'USA', to: '/usa' },
  { label: 'UK', to: '/uk' },
  { label: 'GCC', to: '/gcc' },
  { label: 'Australia', to: '/australia' },
  { label: 'Remote', to: '/remote' },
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
  const formRef = useRef<HTMLFormElement>(null)
  const [activeId, setActiveId] = useState<(typeof services)[number]['id']>('websites')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const active = services.find((service) => service.id === activeId) ?? services[0]

  const focusQuote = () => {
    formRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' })
    formRef.current?.querySelector<HTMLInputElement>('#hero-name')?.focus()
  }

  const onQuote = (event: FormEvent) => {
    event.preventDefault()
    const message = [
      'Hello H&B Software Solutions,',
      '',
      'I would like a quote.',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Service: ${active.label}`,
      '',
      'Please reply with the next step.',
    ].join('\n')
    window.open(
      `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <section id="home" className="hero section" aria-labelledby="hero-heading">
      <HeroBackground />

      <div className="container hero-layout">
        <Stagger className="hero-copy" stagger={0.08} delay={0.05}>
          <StaggerItem>
            <p className="eyebrow">D-12 Markaz · Islamabad &amp; Rawalpindi</p>
          </StaggerItem>

          <StaggerItem>
            <h1 id="hero-heading" className="hero-title">
              Software company in{' '}
              <span className="gradient-text">D-12 Markaz, Islamabad</span>
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="hero-lead">
              H&amp;B Software Solutions builds websites, mobile apps, AI agents, SaaS
              platforms, and construction technology from Office 256, Swiss Center,
              D-12 Markaz. We take onsite meetings in Islamabad and Rawalpindi, and we
              deliver the same work remotely for the UAE, USA, UK, GCC, and Australia.
            </p>
          </StaggerItem>

          <StaggerItem>
            <nav className="hero-markets" aria-label="Places we serve">
              <MapPin size={14} aria-hidden="true" />
              {markets.map((market) => (
                <Link key={market.label} to={market.to}>
                  {market.label}
                </Link>
              ))}
            </nav>
          </StaggerItem>

          <StaggerItem>
            <div className="btn-row hero-cta">
              <MagneticButton as="button" type="button" onClick={focusQuote} className="btn btn-primary glow-btn">
                Get a free quote <ArrowUpRight size={18} />
              </MagneticButton>
              <MagneticButton as="a" href={`tel:${SITE.phoneTel}`} className="btn btn-ghost">
                <Phone size={16} /> {SITE.phoneDisplay}
              </MagneticButton>
            </div>
          </StaggerItem>

          <StaggerItem>
            <ul className="hero-services" aria-label="Services">
              {services.map((service) => {
                const Icon = service.icon
                return (
                  <li key={service.id}>
                    <Link
                      to={service.to}
                      className={service.id === activeId ? 'is-active' : undefined}
                      onMouseEnter={() => setActiveId(service.id)}
                      onFocus={() => setActiveId(service.id)}
                    >
                      <Icon size={15} aria-hidden="true" />
                      {service.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </StaggerItem>

          <StaggerItem>
            <div className="hero-stats">
              <HeroStat end={500} label="Projects completed" />
              <HeroStat end={200} label="Clients worldwide" />
              <HeroStat end={7} label="Countries served" suffix="+" />
            </div>
          </StaggerItem>
        </Stagger>

        <motion.div
          className="hero-visual glass-panel"
          initial={reduced ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="hero-quote-kicker mono">Free quote · reply within 24 hours</p>
          <h2>Tell us what you want built</h2>

          <div className="hero-switch" role="tablist" aria-label="Choose a service">
            {services.map((service) => (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={service.id === activeId}
                className={service.id === activeId ? 'is-active' : undefined}
                onClick={() => setActiveId(service.id)}
              >
                {service.short}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={active.id}
              className="hero-outcome"
              role="status"
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {active.outcome}{' '}
              <Link to={active.to}>View this service</Link>
            </motion.p>
          </AnimatePresence>

          <form ref={formRef} id="hero-quote" className="hero-form" onSubmit={onQuote}>
            <label htmlFor="hero-name">
              Name
              <input
                id="hero-name"
                name="name"
                autoComplete="name"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
              />
            </label>
            <label htmlFor="hero-phone">
              WhatsApp number
              <input
                id="hero-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="+92 ..."
              />
            </label>
            <button type="submit" className="btn btn-primary glow-btn hero-submit">
              Send quote on WhatsApp <ArrowUpRight size={18} />
            </button>
            <p className="hero-form-note">
              Onsite at Swiss Center, D-12 Markaz, or fully remote. No spam, just a reply
              with the next step.
            </p>
          </form>
        </motion.div>
      </div>

      <div className="hero-fade" aria-hidden="true" />
    </section>
  )
}
