import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  Bot,
  Building2,
  CheckCircle2,
  Code2,
  Layout,
  MessageSquare,
  MonitorSmartphone,
  RefreshCw,
  Smartphone,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { MagneticButton } from '../components/MagneticButton'
import { getServiceBySlug, SERVICES } from '../data/services'
import './ServiceDetailPage.css'

const ICONS: Record<string, LucideIcon> = {
  saas: Code2,
  agents: Bot,
  rag: RefreshCw,
  web: MonitorSmartphone,
  mobile: Smartphone,
  chatbot: MessageSquare,
  digital: RefreshCw,
  uiux: Layout,
  staff: Users,
  construction: Building2,
}

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const service = slug ? getServiceBySlug(slug) : undefined

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!service) {
    return <Navigate to="/" replace />
  }

  const Icon = ICONS[service.id] ?? Code2
  const related = SERVICES.filter((s) => s.id !== service.id).slice(0, 3)

  return (
    <div className="service-page">
      <div className="container">
        <Reveal>
          <Link to="/#services" className="service-back">
            <ArrowLeft size={18} />
            All services
          </Link>
        </Reveal>

        <Reveal className="service-hero glass-panel">
          <div className={`service-hero-icon accent-${service.accent}`}>
            <Icon size={28} />
          </div>
          <div>
            <p className="eyebrow">Service</p>
            <h1>{service.title}</h1>
            <p className="service-hero-lead">{service.description}</p>
            <div className="btn-row">
              <MagneticButton as="a" href="/#contact" className="btn btn-primary glow-btn">
                Get a Quote <ArrowUpRight size={18} />
              </MagneticButton>
              <MagneticButton as="a" href="https://wa.me/923439024736" className="btn btn-ghost">
                WhatsApp Us
              </MagneticButton>
            </div>
          </div>
        </Reveal>

        <div className="service-grid">
          <Reveal className="service-block glass-panel">
            <h2>What we deliver</h2>
            <ul className="service-checklist">
              {service.features.map((f) => (
                <li key={f}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="service-block glass-panel">
            <h2>Deliverables</h2>
            <ul className="service-list">
              {service.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="service-process">
          <h2>How we work</h2>
          <div className="process-steps">
            {service.process.map((p, i) => (
              <div key={p.step} className="process-step glass-panel">
                <span className="process-num mono">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{p.step}</h3>
                  <p>{p.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="service-tech glass-panel">
          <h2>Technologies & tools</h2>
          <div className="tech-pills">
            {service.technologies.map((t) => (
              <span key={t} className="tech-pill mono">
                {t}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal className="service-related">
          <h2>Related services</h2>
          <div className="related-grid">
            {related.map((s) => {
              const RelIcon = ICONS[s.id] ?? Code2
              return (
                <Link key={s.id} to={`/services/${s.slug}`} className="related-card glass-panel">
                  <RelIcon size={20} />
                  <div>
                    <strong>{s.title}</strong>
                    <span>{s.shortDescription}</span>
                  </div>
                  <ArrowUpRight size={16} />
                </Link>
              )
            })}
          </div>
        </Reveal>

        <Reveal className="service-cta glass-panel">
          <h2>Ready to start your {service.title.toLowerCase()} project?</h2>
          <p>Tell us about your goals and we&apos;ll respond with a tailored plan and timeline.</p>
          <MagneticButton as="a" href="/#contact" className="btn btn-primary glow-btn">
            Start a Project <ArrowUpRight size={18} />
          </MagneticButton>
        </Reveal>
      </div>
    </div>
  )
}
