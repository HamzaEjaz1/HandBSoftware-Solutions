import fs from 'node:fs'
import path from 'node:path'
import { INDUSTRY_COPY } from './industry-copy.mjs'

const root = process.cwd()
const coverageDir = path.join(root, 'src', 'content', 'coverage')

function words(copy) {
  const text = [
    copy.lead,
    ...copy.sections.flatMap((section) => [section.heading, section.body]),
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

const byPath = new Map()
for (const file of walk(coverageDir)) {
  const page = JSON.parse(fs.readFileSync(file, 'utf8'))
  byPath.set(page.path, file)
}

for (const [url, copy] of Object.entries(INDUSTRY_COPY)) {
  const count = words(copy)
  const desc = copy.description.length
  if (count < 600) throw new Error(`${url} has ${count} words`)
  if (desc < 140 || desc > 160) throw new Error(`${url} description is ${desc} characters`)
  if (copy.title.length > 60) throw new Error(`${url} title is ${copy.title.length} characters`)
  const file = byPath.get(url)
  if (!file) throw new Error(`Missing ${url}`)
  const current = JSON.parse(fs.readFileSync(file, 'utf8'))
  const next = {
    ...current,
    indexable: true,
    title: copy.title,
    description: copy.description,
    headline: copy.headline,
    lead: copy.lead,
    sections: copy.sections,
    faqs: copy.faqs,
    links: copy.links,
    linksTitle: 'Where to go next',
    updated: '2026-12-10',
  }
  fs.writeFileSync(file, `${JSON.stringify(next, null, 2)}\n`)
  console.log(`${url} ${count} words`)
}
