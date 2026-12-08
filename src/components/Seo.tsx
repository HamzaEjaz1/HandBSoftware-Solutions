import { useEffect } from 'react'
import { absoluteUrl } from '../data/site'

type JsonLd = Record<string, unknown>

type SeoProps = {
  title: string
  description: string
  path?: string
  keywords?: string
  type?: 'website' | 'article'
  jsonLd?: JsonLd | JsonLd[]
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  const selector = `meta[${attr}="${key}"]`
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function Seo({
  title,
  description,
  path = '/',
  keywords,
  type = 'website',
  jsonLd,
}: SeoProps) {
  const json = jsonLd ? JSON.stringify(jsonLd) : ''

  useEffect(() => {
    const url = absoluteUrl(path)
    document.title = title
    upsertMeta('name', 'description', description)
    if (keywords) upsertMeta('name', 'keywords', keywords)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:type', type === 'article' ? 'article' : 'website')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertCanonical(url)

    const existing = document.getElementById('route-jsonld')
    existing?.remove()

    if (!json) return

    const script = document.createElement('script')
    script.id = 'route-jsonld'
    script.type = 'application/ld+json'
    script.text = json
    document.head.appendChild(script)

    return () => {
      script.remove()
    }
  }, [title, description, path, keywords, type, json])

  return null
}
