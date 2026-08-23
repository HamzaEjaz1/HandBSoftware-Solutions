import { ArrowUpRight, Building2, MapPin } from 'lucide-react'
import { Reveal } from './Reveal'
import { Stagger, StaggerItem } from './Stagger'
import { SectionBackdrop } from './SectionBackdrop'
import { DAUGHTER_COMPANIES, PARENT_COMPANY } from '../data/companies'
import './DaughterCompanies.css'

export function DaughterCompanies() {
  return (
    <section id="companies" className="section daughter-section">
      <SectionBackdrop variant="network" />
      <div className="container">
        <Reveal className="section-head daughter-head">
          <div>
            <p className="eyebrow">Our Companies</p>
            <h2 className="section-title section-title-wide">
              Daughter companies of H&amp;B Software Solutions
            </h2>
          </div>
          <p className="section-lead daughter-lead">
            Wrapify Solutions, Aussie Takeoff, and Wrapify Labs are daughter companies
            of H&amp;B Software Solutions PVT Limited, operating from Pakistan.
          </p>
        </Reveal>

        <Reveal delay={0.06} className="daughter-parent glass-panel">
          <Building2 size={18} aria-hidden="true" />
          <div>
            <strong>{PARENT_COMPANY.name}</strong>
            <p>
              <MapPin size={14} aria-hidden="true" />
              Registered in {PARENT_COMPANY.country} · Parent company of Wrapify Solutions,
              Aussie Takeoff &amp; Wrapify Labs
            </p>
          </div>
        </Reveal>

        <Stagger className="daughter-grid" stagger={0.1}>
          {DAUGHTER_COMPANIES.map((company) => (
            <StaggerItem key={company.id}>
              <a
                href={company.href}
                className="daughter-card glass-panel"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className={`daughter-logo-wrap daughter-logo-wrap--${company.id}`}>
                  <img
                    src={company.logo}
                    alt={company.logoAlt}
                    className="daughter-logo"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="daughter-body">
                  <p className="daughter-tag mono">
                    <Building2 size={13} aria-hidden="true" />
                    {company.tagline}
                  </p>
                  <h3>{company.name}</h3>
                  <p>{company.description}</p>
                  <p className="daughter-parent-note mono">
                    Operates under H&amp;B Software Solutions PVT Limited · Pakistan
                  </p>
                  <span className="daughter-link">
                    Visit website <ArrowUpRight size={16} />
                  </span>
                </div>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
