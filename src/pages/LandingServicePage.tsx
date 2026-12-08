import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
} from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { LandingGraphic } from '../components/LandingGraphics'
import {
  LANDING_SERVICES,
  type LandingService,
} from '../data/landingServices'
import { RelatedCaseStudies } from '../components/CaseStudyCards'
import { PageGuide } from '../components/PageGuide'
import { QuoteActions } from '../components/QuoteActions'
import { getMoneyGuide } from '../content/moneyGuides'
import { Seo } from '../components/Seo'
import { SITE, absoluteUrl } from '../data/site'
import { ROUTES } from '../lib/routes'
import './LandingServicePage.css'

type Props = {
  service: LandingService
}

export function LandingServicePage({ service }: Props) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [service])

  const path = ROUTES.service(service.slug)
  const guide = getMoneyGuide(path)
  const related = guide
    ? []
    : LANDING_SERVICES.filter((item) => item.id !== service.id).slice(0, 2)
  const faqs = guide?.faqs.length ? guide.faqs : service.faqs
  const url = absoluteUrl(path)
  const title = guide?.title ?? service.metaTitle
  const description = guide?.description ?? service.metaDescription
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: title,
      description,
      url,
      serviceType: service.title,
      provider: { '@id': `${SITE.url}/#business` },
      areaServed: [
        { '@type': 'City', name: 'Islamabad' },
        { '@type': 'City', name: 'Rawalpindi' },
        { '@type': 'Place', name: 'D-12 Markaz' },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: service.title, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    },
  ]

  return (
    <div className="landing-page">
      <Seo
        title={title}
        description={description}
        path={path}
        jsonLd={jsonLd}
      />
      <div className="landing-page-bg" aria-hidden="true">
        <LandingGraphic visual={service.visual} variant="bg" />
      </div>

      <div className="container">
        <Reveal>
          <Link to={ROUTES.homeSections.services} className="landing-back">
            <ArrowLeft size={18} />
            All services
          </Link>
        </Reveal>

        <Reveal className="landing-hero">
          <div className="landing-hero-copy">
            <span className="landing-location">
              <MapPin size={14} aria-hidden="true" />
              {service.locationLabel}
            </span>
            <p className="eyebrow">{service.eyebrow}</p>
            <h1>{guide?.h1 ?? service.headline}</h1>
            <p className="landing-lead">{service.lead}</p>
            <p className="landing-lead">
              Meet us at {SITE.address.line}. We work with companies across Islamabad
              and Rawalpindi.
            </p>
            <QuoteActions />
          </div>
          <LandingGraphic visual={service.visual} variant="hero" />
        </Reveal>

        <Reveal className="landing-stats">
          {service.stats.map((stat) => (
            <div key={stat.label} className="landing-stat glass-panel">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </Reveal>

        <Reveal className="landing-section">
          <div className="landing-section-head">
            <h2>Why teams choose this service</h2>
            <p>Outcomes that matter for growth—not just deliverables on a checklist.</p>
          </div>
          <div className="landing-benefits">
            {service.benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.06} className="landing-benefit glass-panel">
                <span className="landing-benefit-index mono">{String(i + 1).padStart(2, '0')}</span>
                <h3>{b.title}</h3>
                <p>{b.detail}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal className="landing-showcase glass-panel">
          <div className="landing-showcase-copy">
            <p className="eyebrow">Built to look sharp</p>
            <h2>Visual systems that communicate clarity</h2>
            <p>
              Each engagement includes interface direction, motion, and structure so
              stakeholders can see progress—not just read status updates.
            </p>
          </div>
          <LandingGraphic visual={service.visual} variant="showcase" />
        </Reveal>

        <div className="landing-split">
          <Reveal className="landing-block glass-panel">
            <h2>What we deliver</h2>
            <ul className="landing-checklist">
              {service.features.map((f) => (
                <li key={f}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="landing-block glass-panel">
            <h2>Project deliverables</h2>
            <ul className="landing-list">
              {service.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="landing-section">
          <div className="landing-section-head">
            <h2>How we work</h2>
            <p>A clear path from discovery to launch with checkpoints you can trust.</p>
          </div>
          <div className="landing-process">
            {service.process.map((step, i) => (
              <div key={step.step} className="landing-process-step glass-panel">
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{step.step}</h3>
                  <p>{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="landing-tech glass-panel">
          <h2>Technologies & tools</h2>
          <div className="landing-tech-pills">
            {service.technologies.map((t) => (
              <span key={t} className="landing-tech-pill mono">
                {t}
              </span>
            ))}
          </div>
        </Reveal>

        {guide ? (
          <PageGuide guide={guide} />
        ) : (
          <Reveal className="landing-section">
            <div className="landing-section-head">
              <h2>Frequently asked questions</h2>
              <p>Straight answers before you book a call.</p>
            </div>
            <div className="landing-faqs">
              {service.faqs.map((faq) => (
                <details key={faq.q} className="landing-faq glass-panel">
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        )}

        <RelatedCaseStudies serviceSlug={service.slug} limit={2} />

        {!guide && (
        <Reveal className="landing-related">
          <h2>Related services</h2>
          <div className="landing-related-grid">
            {related.map((item) => (
              <Link
                key={item.id}
                to={ROUTES.service(item.slug)}
                className="landing-related-card glass-panel"
              >
                <strong>{item.title}</strong>
                <span>{item.lead}</span>
                <ArrowUpRight size={16} />
              </Link>
            ))}
          </div>
        </Reveal>
        )}

        <Reveal className="landing-cta glass-panel">
          <LandingGraphic visual={service.visual} variant="bg" className="landing-cta-visual" />
          <div className="landing-cta-content">
            <h2>{service.ctaTitle}</h2>
            <p>{service.ctaLead}</p>
            <QuoteActions />
          </div>
        </Reveal>
      </div>
    </div>
  )
}
