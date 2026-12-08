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
import { ServiceGraphic } from '../components/ServiceGraphics'
import { getLandingServiceBySlug } from '../data/landingServices'
import { redirectTarget } from '../data/redirects'
import { getServiceBySlug, SERVICES } from '../data/services'
import { RelatedCaseStudies } from '../components/CaseStudyCards'
import { PageGuide } from '../components/PageGuide'
import { QuoteActions } from '../components/QuoteActions'
import { getMoneyGuide } from '../content/moneyGuides'
import { Seo } from '../components/Seo'
import { SITE, absoluteUrl } from '../data/site'
import { ROUTES } from '../lib/routes'
import { NotFoundPage } from './NotFoundPage'
import { LandingServicePage } from './LandingServicePage'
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
  const landing = slug ? getLandingServiceBySlug(slug) : undefined
  const service = slug ? getServiceBySlug(slug) : undefined
  const redirected = redirectTarget(slug)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (redirected) {
    return <Navigate to={ROUTES.service(redirected)} replace />
  }

  if (landing) {
    return <LandingServicePage service={landing} />
  }

  if (!service) {
    return <NotFoundPage />
  }

  const Icon = ICONS[service.id] ?? Code2
  const path = ROUTES.service(service.slug)
  const guide = getMoneyGuide(path)
  const related = SERVICES.filter((item) => item.id !== service.id).slice(0, 2)
  const title = guide?.title ?? `${service.title} in Islamabad & Rawalpindi | H&B Software Solutions`
  const description =
    guide?.description ??
    `${service.shortDescription} Based at Swiss Center, D-12 Markaz, Islamabad, serving Rawalpindi and clients worldwide.`

  return (
    <div className="service-page">
      <Seo
        title={title}
        description={description}
        path={path}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.title,
            description,
            url: absoluteUrl(path),
            provider: { '@id': `${SITE.url}/#business` },
            areaServed: ['Islamabad', 'Rawalpindi', 'D-12 Markaz'],
          },
          ...(guide
            ? [
                {
                  '@context': 'https://schema.org',
                  '@type': 'FAQPage',
                  mainEntity: guide.faqs.map((faq) => ({
                    '@type': 'Question',
                    name: faq.q,
                    acceptedAnswer: { '@type': 'Answer', text: faq.a },
                  })),
                },
              ]
            : []),
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
              { '@type': 'ListItem', position: 2, name: service.title, item: absoluteUrl(path) },
            ],
          },
        ]}
      />
      <div className="service-page-bg" aria-hidden="true">
        <ServiceGraphic serviceId={service.id} variant="cta" />
      </div>

      <div className="container">
        <Reveal>
          <Link to={ROUTES.homeSections.services} className="service-back">
            <ArrowLeft size={18} />
            All services
          </Link>
        </Reveal>

        <Reveal className="service-hero glass-panel">
          <div className="service-hero-main">
            <div className={`service-hero-icon accent-${service.accent}`}>
              <Icon size={28} />
            </div>
            <div>
              <p className="eyebrow">Service</p>
              <h1>{guide?.h1 ?? service.title}</h1>
              <p className="service-hero-lead">{service.description}</p>
              <QuoteActions />
            </div>
          </div>
          <ServiceGraphic serviceId={service.id} variant="hero" />
        </Reveal>

        <div className="service-grid">
          <Reveal className="service-block glass-panel">
            <div className="service-block-head">
              <h2>What we deliver</h2>
              <ServiceGraphic serviceId={service.id} variant="deliver" />
            </div>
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
            <div className="service-block-head">
              <h2>Deliverables</h2>
              <ServiceGraphic serviceId={service.id} variant="deliver" />
            </div>
            <ul className="service-list">
              {service.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="service-process">
          <div className="service-section-banner glass-panel">
            <div>
              <h2>How we work</h2>
              <p className="service-banner-lead">
                A proven process tailored for {service.title.toLowerCase()} projects.
              </p>
            </div>
            <ServiceGraphic serviceId={service.id} variant="process" />
          </div>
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
          <div className="service-tech-inner">
            <div>
              <h2>Technologies & tools</h2>
              <div className="tech-pills">
                {service.technologies.map((t) => (
                  <span key={t} className="tech-pill mono">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <ServiceGraphic serviceId={service.id} variant="tech" />
          </div>
        </Reveal>

        {guide && <PageGuide guide={guide} />}

        <RelatedCaseStudies serviceSlug={service.slug} limit={2} />

        {!guide && (
        <Reveal className="service-related">
          <h2>Related services</h2>
          <div className="related-grid">
            {related.map((s) => {
              const RelIcon = ICONS[s.id] ?? Code2
              return (
                <Link key={s.id} to={ROUTES.service(s.slug)} className="related-card glass-panel">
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
        )}

        <Reveal className="service-cta glass-panel">
          <ServiceGraphic serviceId={service.id} variant="cta" className="service-cta-graphic" />
          <div className="service-cta-content">
            <h2>Ready to start your {service.title.toLowerCase()} project?</h2>
            <p>Tell us about your goals and we&apos;ll respond with a tailored plan and timeline.</p>
            <QuoteActions />
          </div>
        </Reveal>
      </div>
    </div>
  )
}
