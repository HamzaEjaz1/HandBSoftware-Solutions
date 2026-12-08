import { Link } from 'react-router-dom'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { Seo } from '../components/Seo'
import { MagneticButton } from '../components/MagneticButton'
import { Reveal } from '../components/Reveal'
import { SITE, absoluteUrl } from '../data/site'
import { ROUTES } from '../lib/routes'
import './OfferPage.css'

export type OfferLink = {
  to: string
  label: string
  detail: string
}

type Crumb = { to: string; label: string }

type Props = {
  title: string
  description: string
  path: string
  eyebrow: string
  headline: string
  lead: string
  points: string[]
  linksTitle: string
  links: OfferLink[]
  faqs: { q: string; a: string }[]
  crumbs: Crumb[]
  sections?: { heading: string; body: string }[]
  indexable?: boolean
  updated?: string
}

export function OfferPage({
  title,
  description,
  path,
  eyebrow,
  headline,
  lead,
  points,
  linksTitle,
  links,
  faqs,
  crumbs,
  sections = [],
  indexable = true,
}: Props) {
  const url = absoluteUrl(path)
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: title,
      description,
      url,
      isPartOf: { '@id': `${SITE.url}/#website` },
      about: { '@id': `${SITE.url}/#business` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.label,
        item: absoluteUrl(crumb.to),
      })),
    },
    ...(faqs.length
      ? [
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
      : []),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: headline,
      description,
      url,
      provider: { '@id': `${SITE.url}/#business` },
      areaServed: headline,
    },
  ]

  return (
    <article className="offer-page">
      <Seo
        title={title}
        description={description}
        path={path}
        jsonLd={jsonLd}
        indexable={indexable}
      />
      <div className="container">
        <nav className="offer-crumbs" aria-label="Breadcrumb">
          {crumbs.map((crumb, index) => (
            <span key={crumb.to}>
              {index > 0 && <span aria-hidden="true"> / </span>}
              {index === crumbs.length - 1 ? (
                <span>{crumb.label}</span>
              ) : (
                <Link to={crumb.to}>{crumb.label}</Link>
              )}
            </span>
          ))}
        </nav>

        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="section-title section-title-wide">{headline}</h1>
          <p className="section-lead offer-lead">{lead}</p>
          <p className="offer-note">
            Delivered remotely by {SITE.name}. Office: {SITE.address.line}.
          </p>
          {sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </section>
          ))}
          <div className="btn-row">
            <MagneticButton as="a" to={ROUTES.homeSections.contact} className="btn btn-primary glow-btn">
              Start a project <ArrowUpRight size={18} />
            </MagneticButton>
            <MagneticButton as="a" href={`mailto:${SITE.email}`} className="btn btn-ghost">
              {SITE.email}
            </MagneticButton>
          </div>
        </Reveal>

        <Reveal className="offer-points">
          <h2>What this covers</h2>
          <ul>
            {points.map((point) => (
              <li key={point}>
                <CheckCircle2 size={18} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="offer-links">
          <h2>{linksTitle}</h2>
          <div className="offer-link-grid">
            {links.map((link) => (
              <Link key={link.to} to={link.to} className="glass-panel">
                <strong>{link.label}</strong>
                <span>{link.detail}</span>
              </Link>
            ))}
          </div>
        </Reveal>

        <Reveal className="offer-faqs">
          <h2>Questions</h2>
          {faqs.map((faq) => (
            <details key={faq.q} className="glass-panel">
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </article>
  )
}
