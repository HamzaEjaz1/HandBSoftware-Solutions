import {
  Bot,
  Building2,
  Code2,
  Layout,
  MessageSquare,
  MonitorSmartphone,
  RefreshCw,
  Smartphone,
  Users,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from './Reveal'
import { Stagger, StaggerItem } from './Stagger'
import { TiltCard } from './TiltCard'
import { SERVICES } from '../data/services'
import { ROUTES } from '../lib/routes'
import { SectionBackdrop } from './SectionBackdrop'
import './ServicesBento.css'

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

export function ServicesBento() {
  return (
    <section id="services" className="section services-bento">
      <SectionBackdrop variant="circuit" />
      <div className="container">
        <Reveal className="section-head bento-head">
          <div>
            <p className="eyebrow">What We Build</p>
            <h2 className="section-title section-title-wide">
              Services engineered for the AI era
            </h2>
          </div>
          <p className="section-lead bento-lead">
            From website development for business to AI platforms, we deliver
            technology that drives growth in Islamabad, Dubai, UAE, Qatar, Saudi
            Arabia, and the USA.
          </p>
        </Reveal>

        <Stagger className="bento-grid" stagger={0.07}>
          {SERVICES.map((tile) => {
            const Icon = ICONS[tile.id] ?? Code2
            return (
              <StaggerItem
                key={tile.id}
                className={`bento-item bento-${tile.span} accent-${tile.accent}`}
              >
                <TiltCard className="bento-card glass-panel">
                  <div className="bento-icon">
                    <Icon size={22} />
                  </div>
                  <h3>{tile.title}</h3>
                  <p>{tile.shortDescription}</p>
                  <Link to={ROUTES.service(tile.slug)} className="bento-link">
                    {tile.title} <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </TiltCard>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
