import { LOCAL_FAQS, LocalPresence } from '../components/LocalPresence'
import { Seo } from '../components/Seo'
import { HOME_SEO, SITE, absoluteUrl } from '../data/site'

const title = 'Software Company in D-12 Markaz Islamabad & Rawalpindi | H&B'
const description =
  'Visit H&B Software Solutions at Office number 256, 2nd Floor, Swiss Center, D-12 Markaz, Islamabad. Web, app, and AI development for Islamabad and Rawalpindi.'

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': absoluteUrl(SITE.localPath),
    url: absoluteUrl(SITE.localPath),
    name: title,
    description,
    isPartOf: { '@id': `${SITE.url}/#website` },
    about: { '@id': `${SITE.url}/#business` },
    breadcrumb: { '@id': `${absoluteUrl(SITE.localPath)}#breadcrumb` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(SITE.localPath)}#breadcrumb`,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: absoluteUrl('/'),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'D-12 Markaz, Islamabad',
        item: absoluteUrl(SITE.localPath),
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: LOCAL_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  },
]

export function LocalPage() {
  return (
    <>
      <Seo
        title={title}
        description={description}
        keywords={HOME_SEO.keywords}
        path={SITE.localPath}
        jsonLd={jsonLd}
      />
      <LocalPresence variant="page" />
    </>
  )
}
