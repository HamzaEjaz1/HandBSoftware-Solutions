import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from './Reveal'
import { SectionBackdrop } from './SectionBackdrop'
import { LANDING_SERVICES } from '../data/landingServices'
import { SERVICE_REDIRECTS } from '../data/redirects'
import { ROUTES } from '../lib/routes'
import './LandingServicesStrip.css'

export function LandingServicesStrip() {
  return (
    <section id="specialized" className="section landing-strip">
      <SectionBackdrop variant="orbit" />
      <div className="container">
        <Reveal className="landing-strip-head">
          <p className="eyebrow">Specialized Pages</p>
          <h2 className="section-title section-title-wide">
            Islamabad &amp; construction service hubs
          </h2>
          <p className="section-lead">
            Dedicated landing pages for local search and construction workflows—built
            for clarity, conversion, and SEO.
          </p>
        </Reveal>

        <div className="landing-strip-grid">
          {LANDING_SERVICES.filter((service) => !SERVICE_REDIRECTS[service.slug]).map((service, i) => (
            <Reveal key={service.id} delay={i * 0.04}>
              <Link to={ROUTES.service(service.slug)} className="landing-strip-card glass-panel">
                <span className="landing-strip-loc">
                  <MapPin size={12} aria-hidden="true" />
                  {service.locationLabel}
                </span>
                <strong>{service.title}</strong>
                <span>{service.eyebrow}</span>
                <ArrowUpRight size={16} className="landing-strip-arrow" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
