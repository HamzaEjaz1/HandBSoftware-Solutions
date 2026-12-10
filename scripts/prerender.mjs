import fs from 'node:fs'
import path from 'node:path'
import { createServer } from 'vite'

const root = process.cwd()
const dist = path.join(root, 'dist')
const base = 'https://handbsoftwaresolutions.com'
const redirectSlugs = new Set(
  [...fs.readFileSync(path.join(root, 'src', 'data', 'redirects.ts'), 'utf8').matchAll(/^\s+'([^']+)':/gm)].map(
    (match) => match[1],
  ),
)

function readSlugs(file) {
  return [...fs.readFileSync(path.join(root, file), 'utf8').matchAll(/slug: '([^']+)'/g)].map((match) => match[1])
}

function isoDate(file) {
  return fs.statSync(file).mtime.toISOString().slice(0, 10)
}

function walkJson(dir, found = []) {
  if (!fs.existsSync(dir)) return found
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walkJson(full, found)
    else if (entry.name.endsWith('.json')) found.push(full)
  }
  return found
}

const coverage = walkJson(path.join(root, 'src', 'content', 'coverage')).map((file) => {
  const page = JSON.parse(fs.readFileSync(file, 'utf8'))
  return { path: page.path, indexable: page.indexable === true, file, lastmod: page.updated || isoDate(file) }
})

const serviceRoutes = [...readSlugs('src/data/services.ts'), ...readSlugs('src/data/landingServices.ts')]
  .filter((slug) => !redirectSlugs.has(slug))
  .map((slug) => ({
    path: `/services/${slug}`,
    indexable: true,
    file: path.join(root, 'src', 'data', 'services.ts'),
    lastmod: isoDate(path.join(root, 'src', 'data', 'landingServices.ts')),
  }))

const blogFiles = ['src/data/blogs.ts', 'src/content/draftPosts.ts']
const blogText = blogFiles
  .map((file) => fs.readFileSync(path.join(root, file), 'utf8'))
  .join('\n')
const blogPieces = blogText.split(/slug: '/).slice(1)
const blogs = blogPieces.map((piece) => {
  const slug = piece.slice(0, piece.indexOf("'"))
  const draft = /draft:\s*true/.test(piece.slice(0, 600))
  const dateMatch = piece.match(/date: '([^']+)'/)
  const parsed = dateMatch ? new Date(dateMatch[1]) : new Date(NaN)
  const lastmod = Number.isNaN(parsed.getTime())
    ? isoDate(path.join(root, 'src', 'data', 'blogs.ts'))
    : parsed.toISOString().slice(0, 10)
  return { path: `/blogs/${slug}`, indexable: !draft, lastmod }
})

const studies = readSlugs('src/data/caseStudies.ts').map((slug) => ({
  path: `/case-studies/${slug}`,
  indexable: true,
  lastmod: isoDate(path.join(root, 'src', 'data', 'caseStudies.ts')),
}))

const staticPages = [
  { path: '/', file: 'src/pages/HomePage.tsx' },
  { path: '/blogs', file: 'src/pages/BlogsPage.tsx' },
  { path: '/careers', file: 'src/pages/CareersPage.tsx' },
  { path: '/case-studies', file: 'src/pages/CaseStudiesPage.tsx' },
  { path: '/software-company-d12-markaz-islamabad', file: 'src/pages/LocalPage.tsx' },
  { path: '/contact', file: 'src/pages/ContactPage.tsx' },
].map((page) => ({
  path: page.path,
  indexable: true,
  lastmod: isoDate(path.join(root, page.file)),
}))

const routes = [...staticPages, ...serviceRoutes, ...blogs, ...studies, ...coverage]
const byPath = new Map()
for (const route of routes) {
  if (!byPath.has(route.path)) byPath.set(route.path, route)
}
const allRoutes = [...byPath.values()].sort((a, b) => a.path.localeCompare(b.path))
const indexableRoutes = allRoutes.filter((route) => route.indexable)

function loc(pathname) {
  return pathname === '/' ? `${base}/` : `${base}${pathname}`
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexableRoutes
  .map(
    (route) => `  <url>
    <loc>${loc(route.path)}</loc>
    <lastmod>${route.lastmod}</lastmod>
  </url>`,
  )
  .join('\n')}
</urlset>
`

fs.writeFileSync(path.join(root, 'public', 'sitemap.xml'), sitemap)
fs.writeFileSync(path.join(root, 'public', 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${base}/sitemap.xml
`)

const templatePath = path.join(dist, 'index.html')
if (!fs.existsSync(templatePath)) {
  console.log(`sitemap ${indexableRoutes.length}`)
  process.exit(0)
}

const originalTemplate = fs.readFileSync(templatePath, 'utf8')
const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})
const { renderPath } = await vite.ssrLoadModule('/src/entry-server.tsx')

function decode(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

function extractHead(markup) {
  const tags = []
  const body = markup.replace(
    /<title>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*>|<script\b[^>]*type="application\/ld\+json"[\s\S]*?<\/script>/g,
    (tag) => {
      tags.push(tag)
      return ''
    },
  )
  return { tags: tags.join('\n    '), body }
}

function inlineStyles(html) {
  return html.replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g, (tag, href) => {
    const file = path.join(dist, href.slice(1))
    if (!fs.existsSync(file)) return tag
    const css = fs.readFileSync(file, 'utf8').replace(/<\/style/gi, '<\\/style')
    return `<style>${css}</style>`
  })
}

async function pageHtml(pathname) {
  const rendered = await renderPath(pathname)
  const { tags, body } = extractHead(rendered)
  const withHead = originalTemplate.replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, `<!--seo-->\n    ${tags}\n    <!--/seo-->`)
  return inlineStyles(withHead.replace('<div id="root"></div>', `<div id="root">${body}</div>`))
}

function writeRoute(pathname, html) {
  if (pathname === '/') {
    fs.writeFileSync(templatePath, html)
    return
  }
  const folder = path.join(dist, pathname.replace(/^\//, ''))
  fs.mkdirSync(folder, { recursive: true })
  fs.writeFileSync(path.join(folder, 'index.html'), html)
}

const failures = []
for (const route of allRoutes) {
  const html = await pageHtml(route.path)
  writeRoute(route.path, html)
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim() ?? '')
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? ''
  const h1 = decode(
    html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1]?.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() ?? '',
  )
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '')
  const robots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1] ?? ''
  const expectedCanonical = loc(route.path)
  if (!title || !h1) failures.push(`${route.path} missing title or h1`)
  if (canonical !== expectedCanonical) failures.push(`${route.path} canonical ${canonical}`)
  if (description.length < 140 || description.length > 160) {
    failures.push(`${route.path} description ${description.length}`)
  }
  if (route.indexable && !robots.startsWith('index,follow')) failures.push(`${route.path} robots ${robots}`)
  if (!route.indexable && !robots.startsWith('noindex,follow')) failures.push(`${route.path} robots ${robots}`)
  const og = decode(html.match(/<meta property="og:title" content="([^"]*)"/)?.[1] ?? '')
  const twitter = decode(html.match(/<meta name="twitter:title" content="([^"]*)"/)?.[1] ?? '')
  if (og !== title || twitter !== title) failures.push(`${route.path} title mismatch`)
}

const notFound = await pageHtml('/this-page-does-not-exist')
fs.writeFileSync(path.join(dist, '404.html'), notFound)
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
fs.writeFileSync(path.join(dist, 'robots.txt'), fs.readFileSync(path.join(root, 'public', 'robots.txt')))

await vite.close()

if (failures.length) {
  console.error(failures.slice(0, 20).join('\n'))
  process.exit(1)
}

console.log(`prerendered ${allRoutes.length} routes, sitemap ${indexableRoutes.length}`)
