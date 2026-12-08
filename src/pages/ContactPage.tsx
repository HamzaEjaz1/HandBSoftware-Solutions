import { Contact } from '../components/Contact'
import '../components/PageGuide.css'
import { Seo } from '../components/Seo'
import { SITE, absoluteUrl } from '../data/site'
import { breadcrumbJsonLd, professionalServiceJsonLd } from '../lib/jsonld'

const title = 'Contact H&B Software Solutions | Islamabad'
const description =
  'Contact H&B Software Solutions at Office 256, Swiss Center, D-12 Markaz, Islamabad. Call, WhatsApp, or send the brief. Get a free quote in 24 hours.'

export function ContactPage() {
  return (
    <>
      <Seo
        title={title}
        description={description}
        path="/contact"
        jsonLd={[
          professionalServiceJsonLd(),
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: title,
            url: absoluteUrl('/contact'),
            about: { '@id': `${SITE.url}/#business` },
          },
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />
      <Contact heading="h1" />
      <section className="office-map">
        <div className="container">
          <h2>Office map</h2>
          <p>
            {SITE.legalName}, {SITE.address.street}, {SITE.address.locality} {SITE.address.postalCode},{' '}
            {SITE.address.country}. Phone {SITE.phoneDisplay}.
          </p>
          <iframe
            title="Map of H&B Software Solutions at Swiss Center, D-12 Markaz, Islamabad"
            src={SITE.mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  )
}
