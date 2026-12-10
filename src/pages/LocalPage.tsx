import { LocalPresence } from '../components/LocalPresence'
import { LOCAL_FAQS } from '../data/localFaqs'
import { PageGuide } from '../components/PageGuide'
import { getMoneyGuide } from '../content/moneyGuides'
import { Seo } from '../components/Seo'
import { SITE, absoluteUrl } from '../data/site'

const guide = getMoneyGuide(SITE.localPath)!
const title = guide.title
const description = guide.description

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
        path={SITE.localPath}
        jsonLd={jsonLd}
      />
      <LocalPresence variant="page" />
      <section className="section">
        <div className="container">
          <PageGuide guide={guide} />
        </div>
      </section>
    </>
  )
}
