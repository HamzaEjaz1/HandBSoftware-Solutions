import type { ReactNode } from 'react'
import { SITE, absoluteUrl } from '../data/site'
import { clampMetaDescription } from '../lib/meta'

type JsonLd = Record<string, unknown>

type SeoProps = {
  title: string
  description: string
  path?: string
  type?: 'website' | 'article'
  jsonLd?: JsonLd | JsonLd[]
  indexable?: boolean
  canonical?: boolean
  children?: ReactNode
}

export function Seo({
  title,
  description,
  path = '/',
  type = 'website',
  jsonLd,
  indexable = true,
  canonical = true,
}: SeoProps) {
  const url = absoluteUrl(path)
  const meta = clampMetaDescription(description)
  const blocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []
  const json = JSON.stringify(blocks).replace(/</g, '\\u003c')

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={meta} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={meta} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type === 'article' ? 'article' : 'website'} />
      <meta property="og:image" content={SITE.logo} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={meta} />
      <meta name="twitter:image" content={SITE.logo} />
      {canonical ? <link rel="canonical" href={url} /> : null}
      <meta name="robots" content={indexable ? 'index,follow' : 'noindex,follow'} />
      {blocks.length > 0 ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      ) : null}
    </>
  )
}
