import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin, Navigation } from 'lucide-react'
import { LANDING_SERVICES } from '../data/landingServices'
import { SITE } from '../data/site'
import { ROUTES } from '../lib/routes'
import { Reveal } from './Reveal'
import { MagneticButton } from './MagneticButton'
import './LocalPresence.css'

export const LOCAL_FAQS = [
  {
    q: 'Where is H&B Software Solutions located?',
    a: 'Our office is Office number 256, 2nd Floor, Swiss Center, D-12 Markaz, Islamabad. We work with clients across Islamabad and Rawalpindi, including teams that visit D-12 Markaz.',
  },
  {
    q: 'Do you build websites and software for Rawalpindi businesses?',
    a: 'Yes. Rawalpindi companies can meet us at Swiss Center in D-12 Markaz or work with us remotely. We build websites, mobile apps, ecommerce stores, CRM and ERP systems, and AI automation.',
  },
  {
    q: 'Which Islamabad areas do you serve besides D-12 Markaz?',
    a: 'We regularly work with businesses in D-12, G-11, G-13, F-10, F-11, Blue Area, and the wider Islamabad Capital Territory, as well as Rawalpindi, Bahria Town, DHA, and PWD.',
  },
  {
    q: 'How do I start a project with your D-12 Markaz office?',
    a: 'Call or WhatsApp +92 343 9024736, email handbsoftwaresolutions@gmail.com, or use the contact form. Share the service you need and we reply with a clear plan.',
  },
]

const AREAS = [
  'D-12 Markaz',
  'Islamabad',
  'Rawalpindi',
  'G-11 Markaz',
  'G-13',
  'F-10',
  'Blue Area',
  'Bahria Town',
  'DHA Rawalpindi',
  'PWD',
]

type Props = {
  variant?: 'section' | 'page'
}

export function LocalPresence({ variant = 'section' }: Props) {
  const isPage = variant === 'page'
  const TitleTag = isPage ? 'h1' : 'h2'

  return (
    <section
      id={isPage ? undefined : 'local'}
      className={`section local-section${isPage ? ' local-section-page' : ''}`}
      aria-labelledby="local-heading"
    >
      <div className="container">
        {isPage && (
          <nav className="local-crumbs" aria-label="Breadcrumb">
            <Link to={ROUTES.home}>Home</Link>
            <span aria-hidden="true">/</span>
            <span>D-12 Markaz, Islamabad</span>
          </nav>
        )}

        <div className="local-layout">
          <Reveal>
            <p className="eyebrow">Islamabad · Rawalpindi · D-12 Markaz</p>
            <TitleTag id="local-heading" className="section-title section-title-wide">
              Software company in D-12 Markaz, Islamabad and Rawalpindi
            </TitleTag>
            <p className="section-lead local-lead">
              H&amp;B Software Solutions is based at Swiss Center in D-12 Markaz. We
              design websites, mobile apps, ecommerce stores, CRM and ERP systems, and
              AI automation for companies in Islamabad and Rawalpindi.
            </p>

            <address className="local-nap glass-panel">
              <MapPin size={18} aria-hidden="true" />
              <div>
                <strong>{SITE.name}</strong>
                <span>{SITE.address.line}</span>
                <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </div>
            </address>

            <div className="btn-row">
              <MagneticButton as="a" href={SITE.mapsUrl} className="btn btn-primary glow-btn">
                Get directions <Navigation size={18} />
              </MagneticButton>
              {!isPage && (
                <MagneticButton as="a" to={SITE.localPath} className="btn btn-ghost">
                  D-12 office page <ArrowUpRight size={18} />
                </MagneticButton>
              )}
              {isPage && (
                <MagneticButton as="a" to={ROUTES.homeSections.contact} className="btn btn-ghost">
                  Contact the office
                </MagneticButton>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="local-map glass-panel">
            <iframe
              title="Map of H&B Software Solutions at Swiss Center, D-12 Markaz, Islamabad"
              src={SITE.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
              Open H&amp;B Software Solutions on Google Maps
            </a>
          </Reveal>
        </div>

        <Reveal className="local-reviews glass-panel">
          <div>
            <p className="eyebrow">Google reviews</p>
            <h2>Reviews on our Google listing</h2>
            <p>
              Client reviews for H&amp;B Software Solutions Private Limited are published
              on Google. The map pin is our office at Swiss Center, D-12 Markaz.
            </p>
          </div>
          <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
            Read Google reviews
          </a>
        </Reveal>

        <Reveal className="local-areas">
          <h2>Areas we serve from D-12 Markaz</h2>
          <ul>
            {AREAS.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="local-services">
          <h2>Services for Islamabad and Rawalpindi businesses</h2>
          <div className="local-service-grid">
            {LANDING_SERVICES.slice(0, 6).map((service) => (
              <Link key={service.id} to={ROUTES.service(service.slug)} className="glass-panel">
                <strong>{service.title}</strong>
                <span>{service.lead}</span>
              </Link>
            ))}
          </div>
        </Reveal>

        <Reveal className="local-faqs">
          <h2>Local questions</h2>
          {LOCAL_FAQS.map((faq) => (
            <details key={faq.q} className="glass-panel">
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
