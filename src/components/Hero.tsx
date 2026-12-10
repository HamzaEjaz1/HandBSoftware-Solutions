import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useInViewOnce } from '../hooks/useInViewOnce'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import {
  ArrowUpRight,
  Bot,
  Building2,
  MonitorSmartphone,
  Phone,
  Smartphone,
  Sparkles,
} from 'lucide-react'
import { MagneticButton } from './MagneticButton'
import { SITE } from '../data/site'
import { HeroBackground } from './HeroBackground'
import { useCountUp } from '../hooks/useCountUp'
import './Hero.css'

const services = [
  {
    id: 'websites',
    label: 'Business websites',
    short: 'Websites',
    icon: MonitorSmartphone,
    to: '/services/web-development-islamabad',
    sells: 'A site that explains what you sell and sends you the inquiry.',
    outcome: 'Company sites, service pages, and landing pages, with a contact path that reaches you.',
  },
  {
    id: 'apps',
    label: 'Mobile apps',
    short: 'Apps',
    icon: Smartphone,
    to: '/services/mobile-app-development-islamabad',
    sells: 'An iOS and Android app your customers open, usually from one Flutter build.',
    outcome: 'Store-ready iOS and Android apps, plus the admin tools behind them.',
  },
  {
    id: 'ai',
    label: 'AI agents',
    short: 'AI agents',
    icon: Bot,
    to: '/services/ai-automation-islamabad',
    sells: 'A bot that answers, books, or qualifies leads on your site or WhatsApp.',
    outcome: 'Agents and chatbots that handle one repetitive job, then hand off to a person.',
  },
  {
    id: 'saas',
    label: 'SaaS products',
    short: 'SaaS',
    icon: Sparkles,
    to: '/services/software-development-islamabad',
    sells: 'Software your customers log into, with an admin side your team controls.',
    outcome: 'A first version you own: accounts, the main workflow, and an admin panel.',
  },
  {
    id: 'construction',
    label: 'Construction software',
    short: 'Construction',
    icon: Building2,
    to: '/services/construction-estimation-software',
    sells: 'Estimates, bills of quantities, and material takeoff for contractors.',
    outcome: 'Estimation and BOQ tools that replace the spreadsheet your estimators fight with.',
  },
] as const

function HeroStat({
  end,
  label,
  suffix = '+',
}: {
  end: number
  label: string
  suffix?: string
}) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>(0.6)
  const value = useCountUp(end, inView, 1600, suffix)

  return (
    <div ref={ref} className="hero-stat glass-panel">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  )
}

export function Hero() {
  const reduced = usePrefersReducedMotion()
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
        <div className="hero-copy">
          <div>
            <p className="eyebrow">What we build</p>
          </div>

          <div>
            <h1 id="hero-heading" className="hero-title">
              Software company in Islamabad for{' '}
              <span className="gradient-text">websites, apps, and AI</span>
            </h1>
          </div>

          <div>
            <p className="hero-lead">
              Pick the product. We design it, build it, and hand over something your
              team can run.
            </p>
          </div>

          <div>
            <ul className="hero-offers" aria-label="Services we sell">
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
                      <Icon size={18} aria-hidden="true" />
                      <strong>{service.label}</strong>
                      <span>{service.sells}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

          <div>
            <div className="btn-row hero-cta">
              <MagneticButton as="button" type="button" onClick={focusQuote} className="btn btn-primary glow-btn">
                Get a free quote <ArrowUpRight size={18} />
              </MagneticButton>
              <MagneticButton as="a" href={`tel:${SITE.phoneTel}`} className="btn btn-ghost">
                <Phone size={16} /> {SITE.phoneDisplay}
              </MagneticButton>
            </div>
          </div>

          <div>
            <p className="hero-place">
              Office 256, Swiss Center, D-12 Markaz. Onsite in Islamabad and Rawalpindi.
            </p>
          </div>

          <div>
            <div className="hero-stats">
              <HeroStat end={500} label="Projects completed" />
              <HeroStat end={200} label="Clients worldwide" />
              <HeroStat end={7} label="Countries served" suffix="+" />
            </div>
          </div>
        </div>

        <div className="hero-visual glass-panel">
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

          <p key={active.id} className="hero-outcome" role="status">
            {active.outcome}{' '}
            <Link to={active.to}>{active.label}</Link>
          </p>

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
              We reply with the next step for the service you picked. No spam.
            </p>
          </form>
        </div>
      </div>

      <div className="hero-fade" aria-hidden="true" />
    </section>
  )
}
