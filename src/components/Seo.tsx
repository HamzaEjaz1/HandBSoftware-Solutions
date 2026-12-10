import { useLayoutEffect, type ReactNode } from 'react'
import { SITE, absoluteUrl } from '../data/site'
import { clampMetaDescription } from '../lib/meta'

type JsonLd = Record<string, unknown>

export type SeoProps = {
  title: string
  description: string
  path?: string
  type?: 'website' | 'article'
  jsonLd?: JsonLd | JsonLd[]
  indexable?: boolean
  canonical?: boolean
  children?: ReactNode
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

function upsertLink(rel: string, href: string) {
  let el = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.rel = rel
    document.head.appendChild(el)
  }
  el.href = href
}

function upsertJsonLd(blocks: JsonLd[]) {
  const id = 'page-jsonld'
  let el = document.getElementById(id) as HTMLScriptElement | null
  const json = JSON.stringify(blocks).replace(/</g, '\\u003c')
  if (blocks.length === 0) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement('script')
    el.id = id
    el.type = 'application/ld+json'
    document.head.appendChild(el)
  }
  el.textContent = json
}

function applyPageSeo({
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

  document.title = title
  upsertMeta('name', 'description', meta)
  upsertMeta('property', 'og:title', title)
  upsertMeta('property', 'og:description', meta)
  upsertMeta('property', 'og:url', url)
  upsertMeta('property', 'og:type', type === 'article' ? 'article' : 'website')
  upsertMeta('property', 'og:image', SITE.logo)
  upsertMeta('name', 'twitter:card', 'summary_large_image')
  upsertMeta('name', 'twitter:title', title)
  upsertMeta('name', 'twitter:description', meta)
  upsertMeta('name', 'twitter:image', SITE.logo)
  upsertMeta('name', 'robots', indexable ? 'index,follow' : 'noindex,follow')
  if (canonical) upsertLink('canonical', url)
  upsertJsonLd(blocks)
}

export function SeoTags({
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

export function Seo({
  title,
  description,
  path = '/',
  type = 'website',
  jsonLd,
  indexable = true,
  canonical = true,
}: SeoProps) {
  const isServer = typeof window === 'undefined'

  useLayoutEffect(() => {
    applyPageSeo({ title, description, path, type, jsonLd, indexable, canonical })
  }, [title, description, path, type, jsonLd, indexable, canonical])

  if (isServer) {
    return (
      <SeoTags
        title={title}
        description={description}
        path={path}
        type={type}
        jsonLd={jsonLd}
        indexable={indexable}
        canonical={canonical}
      />
    )
  }

  return null
}