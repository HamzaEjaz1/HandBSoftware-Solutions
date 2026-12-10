import { Suspense, lazy, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { ShaderBackground } from '../components/ShaderBackground'
import { Footer } from '../components/Footer'
import { Seo } from '../components/Seo'
import { getMoneyGuide } from '../content/moneyGuides'
import { HOME_SEO, SITE, absoluteUrl } from '../data/site'
import { professionalServiceJsonLd } from '../lib/jsonld'
import { ROUTES } from '../lib/routes'
import { LOCAL_FAQS } from '../data/localFaqs'

const ClientSuccess = lazy(() =>
  import('../components/ClientSuccess').then((m) => ({ default: m.ClientSuccess })),
)
const ServicesBento = lazy(() =>
  import('../components/ServicesBento').then((m) => ({ default: m.ServicesBento })),
)
const LandingServicesStrip = lazy(() =>
  import('../components/LandingServicesStrip').then((m) => ({ default: m.LandingServicesStrip })),
)
const WhyUsCompare = lazy(() =>
  import('../components/WhyUsCompare').then((m) => ({ default: m.WhyUsCompare })),
)
const GlobalPresence = lazy(() =>
  import('../components/GlobalPresence').then((m) => ({ default: m.GlobalPresence })),
)
const CoverageStrip = lazy(() =>
  import('../components/CoverageStrip').then((m) => ({ default: m.CoverageStrip })),
)
const LocalPresence = lazy(() =>
  import('../components/LocalPresence').then((m) => ({ default: m.LocalPresence })),
)
const Construction = lazy(() => import('../components/Construction').then((m) => ({ default: m.Construction })))
const BlogsSection = lazy(() =>
  import('../components/BlogsSection').then((m) => ({ default: m.BlogsSection })),
)
const Careers = lazy(() => import('../components/Careers').then((m) => ({ default: m.Careers })))
const PageGuide = lazy(() => import('../components/PageGuide').then((m) => ({ default: m.PageGuide })))
const CTA = lazy(() => import('../components/CTA').then((m) => ({ default: m.CTA })))
const Contact = lazy(() => import('../components/Contact').then((m) => ({ default: m.Contact })))

const BookCallBar = lazy(() =>
  import('../components/BookCallBar').then((m) => ({ default: m.BookCallBar })),
)
const WhatsAppButton = lazy(() =>
  import('../components/WhatsAppButton').then((m) => ({ default: m.WhatsAppButton })),
)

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
      <Suspense fallback={null}>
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
      </Suspense>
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
      <Suspense fallback={null}>
        <BookCallBar />
        <WhatsAppButton />
      </Suspense>
    </>
  )
}