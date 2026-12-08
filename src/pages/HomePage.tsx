import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ShaderBackground } from '../components/ShaderBackground'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { ClientSuccess } from '../components/ClientSuccess'
import { ServicesBento } from '../components/ServicesBento'
import { LandingServicesStrip } from '../components/LandingServicesStrip'
import { WhyUsCompare } from '../components/WhyUsCompare'
import { GlobalPresence } from '../components/GlobalPresence'
import { CoverageStrip } from '../components/CoverageStrip'
import { Construction } from '../components/Construction'
import { Careers } from '../components/Careers'
import { BlogsSection } from '../components/BlogsSection'
import { CTA } from '../components/CTA'
import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'
import { BookCallBar } from '../components/BookCallBar'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { LOCAL_FAQS, LocalPresence } from '../components/LocalPresence'
import { Seo } from '../components/Seo'
import { PageGuide } from '../components/PageGuide'
import { getMoneyGuide } from '../content/moneyGuides'
import { HOME_SEO, SITE, absoluteUrl } from '../data/site'
import { professionalServiceJsonLd } from '../lib/jsonld'
import { ROUTES } from '../lib/routes'

const homeJsonLd = [
  professionalServiceJsonLd(),
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: absoluteUrl('/'),
    name: SITE.name,
    publisher: { '@id': `${SITE.url}/#business` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${SITE.url}/#webpage`,
    url: absoluteUrl('/'),
    name: HOME_SEO.title,
    description: HOME_SEO.description,
    isPartOf: { '@id': `${SITE.url}/#website` },
    about: { '@id': `${SITE.url}/#business` },
    primaryImageOfPage: SITE.logo,
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: LOCAL_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  },
]

export function HomePage() {
  return (
    <>
      <Seo
        title={HOME_SEO.title}
        description={HOME_SEO.description}
        path="/"
        jsonLd={homeJsonLd}
      />
      <Hero />
      <ClientSuccess />
      <ServicesBento />
      <LandingServicesStrip />
      <WhyUsCompare />
      <GlobalPresence />
      <CoverageStrip />
      <LocalPresence />
      <Construction />
      <BlogsSection />
      <Careers />
      <section className="section">
        <div className="container">
          <PageGuide guide={getMoneyGuide('/')!} />
        </div>
      </section>
      <CTA />
      <Contact />
    </>
  )
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Link className="skip-link" to={ROUTES.homeSections.home}>
        Skip to content
      </Link>
      <ShaderBackground />
      <Header />
      <main>{children}</main>
      <Footer />
      <BookCallBar />
      <WhatsAppButton />
    </>
  )
}
