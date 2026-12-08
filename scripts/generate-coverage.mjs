import fs from 'node:fs'
import path from 'node:path'
import { createServer } from 'vite'

const root = process.cwd()
const outDir = path.join(root, 'src', 'content', 'coverage')
const updated = new Date().toISOString().slice(0, 10)

function fitDescription(input) {
  let text = String(input).replace(/\s+/g, ' ').trim()
  if (text.length >= 140 && text.length <= 160) return text
  const pads = [
    ' Team based at D-12 Markaz, Islamabad.',
    ' H&B Software Solutions, Islamabad.',
    ' Call +923439024736.',
  ]
  if (text.length < 140) {
    if (text && !/[.!?]$/.test(text)) text += '.'
    for (const pad of pads) {
      if (text.length >= 140) break
      if (text.length + pad.length <= 160) text += pad
    }
  }
  if (text.length > 160) {
    let cut = text.slice(0, 160)
    const space = cut.lastIndexOf(' ')
    if (space >= 140) cut = cut.slice(0, space)
    cut = cut.replace(/[\s,;:–—-]+$/u, '')
    if (!/[.!?]$/.test(cut)) {
      if (cut.length >= 160) cut = cut.slice(0, 159).replace(/[\s,;:–—-]+$/u, '')
      cut += '.'
    }
    if (cut.length > 160) cut = `${cut.slice(0, 159).replace(/[\s,;:–—-]+$/u, '')}.`
    text = cut
  }
  if (text.length < 140 || text.length > 160) {
    throw new Error(`Meta description is ${text.length} characters: ${text}`)
  }
  return text
}

function writePage(page) {
  const rel = page.path === '/' ? 'home' : page.path.replace(/^\//, '')
  const file = path.join(outDir, `${rel}.json`)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  if (fs.existsSync(file) && !process.argv.includes('--force')) return
  fs.writeFileSync(file, `${JSON.stringify(page, null, 2)}\n`)
}

const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})

const { MARKETS } = await vite.ssrLoadModule('/src/data/markets.ts')
const { SERVICES } = await vite.ssrLoadModule('/src/data/services.ts')
const { INDUSTRIES } = await vite.ssrLoadModule('/src/data/industries.ts')
const { SITE } = await vite.ssrLoadModule('/src/data/site.ts')
await vite.close()

const home = { to: '/', label: 'Home' }
const serviceNames =
  'Web development, apps, AI agents, chatbots, SaaS, UI/UX, staff augmentation, digital transformation, RAG pipelines, and construction technology.'

function hubIndexable(pagePath) {
  const parts = pagePath.split('/').filter(Boolean)
  if (pagePath === '/industries') return true
  if (parts.length === 1) return true
  if (parts.length === 2 && parts[0] === 'industries') return true
  return false
}

for (const market of MARKETS) {
  const pagePath = `/${market.slug}`
  writePage({
    path: pagePath,
    indexable: true,
    title: `Software services for ${market.name} | Remote from Islamabad | H&B`,
    description: fitDescription(
      `${market.summary} Every H&B service is available remotely for ${market.name}.`,
    ),
    eyebrow: market.eyebrow,
    headline: `Software services for ${market.name}`,
    lead: `${market.summary} ${market.delivery}`,
    sections: [
      { heading: `How ${market.name} projects run`, body: market.delivery },
      { heading: 'Hours', body: market.hours },
    ],
    points: SERVICES.map((service) => service.title),
    linksTitle: `All services and industries for ${market.name}`,
    links: [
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
    ],
    faqs: [
      {
        q: `Do you work with ${market.name} clients remotely?`,
        a: `${market.delivery} ${market.hours}.`,
      },
      { q: 'Which services are available?', a: serviceNames },
      {
        q: 'Where is the team based?',
        a: `${SITE.name} is based at ${SITE.address.line}. ${market.name} work is delivered remotely.`,
      },
    ],
    crumbs: [home, { to: pagePath, label: market.name }],
    updated,
  })

  for (const service of SERVICES) {
    const servicePath = `/${market.slug}/${service.slug}`
    writePage({
      path: servicePath,
      indexable: false,
      title: `${service.title} for ${market.name} | Remote | H&B`,
      description: fitDescription(
        `Remote ${service.title} for ${market.name}. ${service.shortDescription} Delivered from D-12 Markaz, Islamabad.`,
      ),
      eyebrow: `${service.title} · ${market.short} · Remote`,
      headline: `${service.title} for ${market.name}`,
      lead: `${service.description} ${market.delivery}`,
      sections: [
        { heading: 'Delivery', body: market.delivery },
        { heading: 'What you receive', body: `${service.deliverables.join('. ')}.` },
      ],
      points: service.features,
      linksTitle: `${service.title} across industries`,
      links: INDUSTRIES.map((industry) => ({
        to: `/industries/${industry.slug}/${service.slug}`,
        label: industry.name,
        detail: `${service.title} for ${industry.name.toLowerCase()}, available remotely in ${market.name}.`,
      })),
      faqs: [
        {
          q: `Can ${market.name} teams hire you for ${service.title} without a local office?`,
          a: `Yes. ${market.delivery}`,
        },
        { q: 'What do we receive?', a: `${service.deliverables.join(', ')}.` },
        {
          q: 'How do we start?',
          a: `Email ${SITE.email} or use the contact form. Share the ${market.name} market, timeline, and what the product needs to do.`,
        },
      ],
      crumbs: [home, { to: pagePath, label: market.name }, { to: servicePath, label: service.title }],
      updated,
    })
  }

  for (const industry of INDUSTRIES) {
    const industryPath = `/${market.slug}/industries/${industry.slug}`
    writePage({
      path: industryPath,
      indexable: false,
      title: `${industry.name} software in ${market.name} | H&B`,
      description: fitDescription(
        `Remote software for ${industry.name.toLowerCase()} companies in ${market.name}. ${industry.summary}`,
      ),
      eyebrow: `${industry.name} · ${market.name}`,
      headline: `${industry.name} services in ${market.name}`,
      lead: `${industry.summary} For ${market.name}, ${industry.needs} ${market.delivery}`,
      sections: [
        { heading: `${industry.name} needs`, body: industry.needs },
        { heading: `${market.name} delivery`, body: market.delivery },
      ],
      points: SERVICES.map((service) => `${service.title}: ${service.shortDescription}`),
      linksTitle: 'Every service for this industry',
      links: SERVICES.map((service) => ({
        to: `/industries/${industry.slug}/${service.slug}`,
        label: service.title,
        detail: `${service.title} for ${industry.name.toLowerCase()}.`,
      })),
      faqs: [
        {
          q: `Do you serve ${industry.name.toLowerCase()} companies in ${market.name}?`,
          a: `Yes. ${market.summary}`,
        },
        { q: 'Is the work remote?', a: market.delivery },
        {
          q: 'Can we choose one service first?',
          a: 'Yes. Most teams start with a website, an app, or one internal tool, then expand.',
        },
      ],
      crumbs: [home, { to: pagePath, label: market.name }, { to: industryPath, label: industry.name }],
      updated,
    })
  }
}

writePage({
  path: '/industries',
  indexable: hubIndexable('/industries'),
  title: 'Software services by industry | H&B Software Solutions',
  description: fitDescription(
    'Remote software, websites, apps, and AI for construction, ecommerce, healthcare, finance, education, logistics, retail, startups, and small businesses.',
  ),
  eyebrow: 'Industries',
  headline: 'All services, for every industry we serve',
  lead: 'Each industry has its own page, and each service has a page inside that industry. Delivery is remote from our D-12 Markaz office, including for the UAE, the US, the UK, the GCC, and Australia.',
  sections: [
    {
      heading: 'Where the work is delivered',
      body: `Remote from ${SITE.address.line}. The same services are offered to the UAE, the United States, the United Kingdom, the GCC, and Australia.`,
    },
  ],
  points: INDUSTRIES.map((industry) => `${industry.name}: ${industry.needs}`),
  linksTitle: 'Industries',
  links: INDUSTRIES.map((industry) => ({
    to: `/industries/${industry.slug}`,
    label: industry.name,
    detail: industry.summary,
  })),
  faqs: [
    {
      q: 'Are industry pages only for Pakistan?',
      a: 'No. The same services are offered remotely to the UAE, the United States, the United Kingdom, the GCC, and Australia.',
    },
    { q: 'Where do we meet if we are in Islamabad?', a: SITE.address.line },
  ],
  crumbs: [home, { to: '/industries', label: 'Industries' }],
  updated,
})

for (const industry of INDUSTRIES) {
  const pagePath = `/industries/${industry.slug}`
  writePage({
    path: pagePath,
    indexable: true,
    title: `${industry.name} software services | H&B Software Solutions`,
    description: fitDescription(
      `${industry.summary} Remote delivery for the UAE, US, UK, GCC, Australia, and Pakistan.`,
    ),
    eyebrow: industry.name,
    headline: `Software for ${industry.name}`,
    lead: `${industry.summary} ${industry.needs}`,
    sections: [
      { heading: 'Typical starting point', body: industry.needs },
      {
        heading: 'Markets',
        body: `${MARKETS.map((market) => market.name).join(', ')}, plus Islamabad and Rawalpindi.`,
      },
    ],
    points: SERVICES.map((service) => service.title),
    linksTitle: `All services for ${industry.name}`,
    links: SERVICES.map((service) => ({
      to: `/industries/${industry.slug}/${service.slug}`,
      label: service.title,
      detail: service.shortDescription,
    })),
    faqs: [
      {
        q: `What do ${industry.name.toLowerCase()} teams usually need first?`,
        a: industry.needs,
      },
      {
        q: 'Which countries do you cover?',
        a: `${MARKETS.map((market) => market.name).join(', ')}, plus Islamabad and Rawalpindi.`,
      },
    ],
    crumbs: [home, { to: '/industries', label: 'Industries' }, { to: pagePath, label: industry.name }],
    updated,
  })

  for (const service of SERVICES) {
    const servicePath = `/industries/${industry.slug}/${service.slug}`
    const focus = `${industry.needs.charAt(0).toLowerCase()}${industry.needs.slice(1)}`
    writePage({
      path: servicePath,
      indexable: false,
      title: `${service.title} for ${industry.name} | Remote | H&B`,
      description: fitDescription(
        `${service.title} for ${industry.name.toLowerCase()}. ${service.shortDescription} Available remotely in the UAE, US, UK, GCC, and Australia.`,
      ),
      eyebrow: `${service.title} · ${industry.name}`,
      headline: `${service.title} for ${industry.name}`,
      lead: `${service.description} For ${industry.name.toLowerCase()} teams, the work focuses on ${focus}`,
      sections: [
        { heading: `${industry.name} focus`, body: industry.needs },
        { heading: 'Included', body: `${service.deliverables.join('. ')}.` },
      ],
      points: service.features,
      linksTitle: 'This service in each market',
      links: MARKETS.map((market) => ({
        to: `/${market.slug}/${service.slug}`,
        label: `${service.title} · ${market.short}`,
        detail: market.summary,
      })),
      faqs: [
        {
          q: `Is ${service.title} offered remotely for ${industry.name.toLowerCase()}?`,
          a: 'Yes. Remote delivery is available for the UAE, the United States, the United Kingdom, the GCC, Australia, and other time zones we schedule with you.',
        },
        { q: 'What is included?', a: `${service.deliverables.join(', ')}.` },
        {
          q: 'How do we brief the team?',
          a: `Email ${SITE.email} with your industry, market, and the outcome you want from ${service.title.toLowerCase()}.`,
        },
      ],
      crumbs: [
        home,
        { to: '/industries', label: 'Industries' },
        { to: pagePath, label: industry.name },
        { to: servicePath, label: service.title },
      ],
      updated,
    })
  }
}

const count = fs.readdirSync(outDir, { recursive: true }).filter((file) => String(file).endsWith('.json')).length
console.log(`coverage files ${count}`)
