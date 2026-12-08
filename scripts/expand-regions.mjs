import fs from 'node:fs'
import path from 'node:path'
import { REGION_COPY } from './region-copy.mjs'
import { REGION_EXTRA } from './region-extra.mjs'
import { REGION_SERVICES } from './region-services.mjs'

const root = process.cwd()
const coverageDir = path.join(root, 'src', 'content', 'coverage')
const pages = { ...REGION_COPY, ...REGION_SERVICES }

function sectionsFor(url, copy) {
  const extra = REGION_EXTRA[url]
  if (!extra) return copy.sections
  return [...copy.sections, { heading: 'How the engagement is held', body: extra }]
}

function words(url, copy) {
  const text = [
    copy.lead,
    ...sectionsFor(url, copy).flatMap((section) => [section.heading, section.body]),
    ...copy.faqs.flatMap((faq) => [faq.q, faq.a]),
  ].join(' ')
  return text.split(/\s+/).filter(Boolean).length
}

function walk(dir, found = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, found)
    else if (entry.name.endsWith('.json')) found.push(full)
  }
  return found
}

const files = walk(coverageDir)
const byPath = new Map()
for (const file of files) {
  const page = JSON.parse(fs.readFileSync(file, 'utf8'))
  byPath.set(page.path, file)
}

const bodies = []
for (const [url, copy] of Object.entries(pages)) {
  const count = words(url, copy)
  const desc = copy.description.length
  if (count < 600) throw new Error(`${url} has ${count} words`)
  if (desc < 140 || desc > 160) throw new Error(`${url} description is ${desc} characters`)
  for (const section of sectionsFor(url, copy)) {
    if (bodies.includes(section.body)) throw new Error(`Shared paragraph on ${url}: ${section.heading}`)
    bodies.push(section.body)
  }
  const file = byPath.get(url)
  if (!file) throw new Error(`Missing content file for ${url}`)
  const current = JSON.parse(fs.readFileSync(file, 'utf8'))
  const studyLinks = copy.studies.map((to) => ({
    to,
    label: to.split('/').pop(),
    detail: 'Case study from the Islamabad studio.',
  }))
  const existing = (current.links || []).filter((link) => !copy.studies.includes(link.to))
  const next = {
    ...current,
    indexable: true,
    title: copy.title,
    description: copy.description,
    headline: copy.headline,
    lead: copy.lead,
    sections: sectionsFor(url, copy),
    faqs: copy.faqs,
    links: [...studyLinks, ...existing],
    updated: '2026-12-09',
  }
  fs.writeFileSync(file, `${JSON.stringify(next, null, 2)}\n`)
  console.log(`${url} ${count} words`)
}
