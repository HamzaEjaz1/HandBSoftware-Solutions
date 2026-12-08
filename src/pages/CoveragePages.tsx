import { Navigate, useParams } from 'react-router-dom'
import { getIndustry, INDUSTRIES } from '../data/industries'
import { getMarket, MARKETS } from '../data/markets'
import { getServiceBySlug, SERVICES } from '../data/services'
import { SITE } from '../data/site'
import { OfferPage } from './OfferPage'

function homeCrumb() {
  return { to: '/', label: 'Home' }
}

export function MarketHubPage({ marketSlug }: { marketSlug: string }) {
  const market = getMarket(marketSlug)
  if (!market) return <Navigate to="/" replace />

  const path = `/${market.slug}`
  return (
    <OfferPage
      path={path}
      title={`${market.name} software services | Remote delivery | H&B`}
      description={`${market.summary} Every H&B service is available remotely for ${market.name}.`}
      eyebrow={market.eyebrow}
      headline={`Software services for ${market.name}`}
      lead={`${market.summary} ${market.delivery}`}
      points={SERVICES.map((service) => service.title)}
      linksTitle={`All services and industries for ${market.name}`}
      links={[
        ...SERVICES.map((service) => ({
          to: `/${market.slug}/${service.slug}`,
          label: service.title,
          detail: service.shortDescription,
        })),
        ...INDUSTRIES.map((industry) => ({
          to: `/${market.slug}/industries/${industry.slug}`,
          label: `${industry.name} · ${market.short}`,
          detail: industry.summary,
        })),
      ]}
      faqs={[
        {
          q: `Do you work with ${market.name} clients remotely?`,
          a: `${market.delivery} ${market.hours}.`,
        },
        {
          q: 'Which services are available?',
          a: 'Web development, apps, AI agents, chatbots, SaaS, UI/UX, staff augmentation, digital transformation, RAG pipelines, and construction technology.',
        },
        {
          q: 'Where is the team based?',
          a: `${SITE.name} is based at ${SITE.address.line}. ${market.name} work is delivered remotely.`,
        },
      ]}
      crumbs={[homeCrumb(), { to: path, label: market.name }]}
    />
  )
}

export function MarketServicePage({ marketSlug }: { marketSlug: string }) {
  const { serviceSlug } = useParams<{ serviceSlug: string }>()
  const market = getMarket(marketSlug)
  const service = getServiceBySlug(serviceSlug)
  if (!market || !service) return <Navigate to="/" replace />

  const path = `/${market.slug}/${service.slug}`
  return (
    <OfferPage
      path={path}
      title={`${service.title} in ${market.name} | Remote | H&B Software Solutions`}
      description={`Remote ${service.title} for ${market.name}. ${service.shortDescription} Delivered from D-12 Markaz, Islamabad.`}
      eyebrow={`${service.title} · ${market.short} · Remote`}
      headline={`${service.title} for ${market.name}`}
      lead={`${service.description} ${market.delivery}`}
      points={service.features}
      linksTitle={`${service.title} across industries`}
      links={INDUSTRIES.map((industry) => ({
        to: `/industries/${industry.slug}/${service.slug}`,
        label: industry.name,
        detail: `${service.title} for ${industry.name.toLowerCase()}, available remotely in ${market.name}.`,
      }))}
      faqs={[
        {
          q: `Can ${market.name} teams hire you for ${service.title} without a local office?`,
          a: `Yes. ${market.delivery}`,
        },
        {
          q: 'What do we receive?',
          a: service.deliverables.join(', ') + '.',
        },
        {
          q: 'How do we start?',
          a: `Email ${SITE.email} or use the contact form. Share the ${market.name} market, timeline, and what the product needs to do.`,
        },
      ]}
      crumbs={[
        homeCrumb(),
        { to: `/${market.slug}`, label: market.name },
        { to: path, label: service.title },
      ]}
    />
  )
}

export function MarketIndustryPage({ marketSlug }: { marketSlug: string }) {
  const { industrySlug } = useParams<{ industrySlug: string }>()
  const market = getMarket(marketSlug)
  const industry = getIndustry(industrySlug)
  if (!market || !industry) return <Navigate to="/" replace />

  const path = `/${market.slug}/industries/${industry.slug}`
  return (
    <OfferPage
      path={path}
      title={`${industry.name} software in ${market.name} | H&B`}
      description={`Remote software services for ${industry.name.toLowerCase()} companies in ${market.name}. ${industry.summary}`}
      eyebrow={`${industry.name} · ${market.name}`}
      headline={`${industry.name} services in ${market.name}`}
      lead={`${industry.summary} For ${market.name}, ${industry.needs} ${market.delivery}`}
      points={SERVICES.map((service) => `${service.title}: ${service.shortDescription}`)}
      linksTitle="Every service for this industry"
      links={SERVICES.map((service) => ({
        to: `/industries/${industry.slug}/${service.slug}`,
        label: service.title,
        detail: `${service.title} for ${industry.name.toLowerCase()}.`,
      }))}
      faqs={[
        {
          q: `Do you serve ${industry.name.toLowerCase()} companies in ${market.name}?`,
          a: `Yes. ${market.summary}`,
        },
        {
          q: 'Is the work remote?',
          a: market.delivery,
        },
        {
          q: 'Can we choose one service first?',
          a: 'Yes. Most teams start with a website, an app, or one internal tool, then expand.',
        },
      ]}
      crumbs={[
        homeCrumb(),
        { to: `/${market.slug}`, label: market.name },
        { to: path, label: industry.name },
      ]}
    />
  )
}

export function IndustriesIndexPage() {
  return (
    <OfferPage
      path="/industries"
      title="Software services by industry | H&B Software Solutions"
      description="Remote software, websites, apps, and AI for construction, ecommerce, healthcare, finance, education, logistics, retail, startups, and small businesses."
      eyebrow="Industries"
      headline="All services, for every industry we serve"
      lead="Each industry has its own page, and each service has a page inside that industry. Delivery is remote from our D-12 Markaz office, including for the UAE, the US, the UK, the GCC, and Australia."
      points={INDUSTRIES.map((industry) => `${industry.name}: ${industry.needs}`)}
      linksTitle="Industries"
      links={INDUSTRIES.map((industry) => ({
        to: `/industries/${industry.slug}`,
        label: industry.name,
        detail: industry.summary,
      }))}
      faqs={[
        {
          q: 'Are industry pages only for Pakistan?',
          a: 'No. The same services are offered remotely to the UAE, the United States, the United Kingdom, the GCC, and Australia.',
        },
        {
          q: 'Where do we meet if we are in Islamabad?',
          a: SITE.address.line,
        },
      ]}
      crumbs={[homeCrumb(), { to: '/industries', label: 'Industries' }]}
    />
  )
}

export function IndustryHubPage() {
  const { industrySlug } = useParams<{ industrySlug: string }>()
  const industry = getIndustry(industrySlug)
  if (!industry) return <Navigate to="/industries" replace />

  const path = `/industries/${industry.slug}`
  return (
    <OfferPage
      path={path}
      title={`${industry.name} software services | H&B Software Solutions`}
      description={`${industry.summary} Remote delivery for the UAE, US, UK, GCC, Australia, and Pakistan.`}
      eyebrow={industry.name}
      headline={`Software for ${industry.name}`}
      lead={`${industry.summary} ${industry.needs}`}
      points={SERVICES.map((service) => service.title)}
      linksTitle={`All services for ${industry.name}`}
      links={SERVICES.map((service) => ({
        to: `/industries/${industry.slug}/${service.slug}`,
        label: service.title,
        detail: service.shortDescription,
      }))}
      faqs={[
        {
          q: `What do ${industry.name.toLowerCase()} teams usually need first?`,
          a: industry.needs,
        },
        {
          q: 'Which countries do you cover?',
          a: MARKETS.map((market) => market.name).join(', ') + ', plus Islamabad and Rawalpindi.',
        },
      ]}
      crumbs={[homeCrumb(), { to: '/industries', label: 'Industries' }, { to: path, label: industry.name }]}
    />
  )
}

export function IndustryServicePage() {
  const { industrySlug, serviceSlug } = useParams<{ industrySlug: string; serviceSlug: string }>()
  const industry = getIndustry(industrySlug)
  const service = getServiceBySlug(serviceSlug)
  if (!industry || !service) return <Navigate to="/industries" replace />

  const path = `/industries/${industry.slug}/${service.slug}`
  return (
    <OfferPage
      path={path}
      title={`${service.title} for ${industry.name} | Remote | H&B`}
      description={`${service.title} for ${industry.name.toLowerCase()}. ${service.shortDescription} Available remotely in the UAE, US, UK, GCC, and Australia.`}
      eyebrow={`${service.title} · ${industry.name}`}
      headline={`${service.title} for ${industry.name}`}
      lead={`${service.description} For ${industry.name.toLowerCase()} teams, the work focuses on ${industry.needs.charAt(0).toLowerCase()}${industry.needs.slice(1)}`}
      points={service.features}
      linksTitle="This service in each market"
      links={MARKETS.map((market) => ({
        to: `/${market.slug}/${service.slug}`,
        label: `${service.title} · ${market.short}`,
        detail: market.summary,
      }))}
      faqs={[
        {
          q: `Is ${service.title} offered remotely for ${industry.name.toLowerCase()}?`,
          a: 'Yes. Remote delivery is available for the UAE, the United States, the United Kingdom, the GCC, Australia, and other time zones we schedule with you.',
        },
        {
          q: 'What is included?',
          a: service.deliverables.join(', ') + '.',
        },
        {
          q: 'How do we brief the team?',
          a: `Email ${SITE.email} with your industry, market, and the outcome you want from ${service.title.toLowerCase()}.`,
        },
      ]}
      crumbs={[
        homeCrumb(),
        { to: '/industries', label: 'Industries' },
        { to: `/industries/${industry.slug}`, label: industry.name },
        { to: path, label: service.title },
      ]}
    />
  )
}
