import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const dist = path.join(root, 'dist')

function fileFor(urlPath) {
  if (urlPath === '/') return path.join(dist, 'index.html')
  return path.join(dist, urlPath.slice(1), 'index.html')
}

function textOf(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
}

const routes = [
  '/',
  '/services/mobile-app-development-islamabad',
  '/services/web-development-islamabad',
  '/uae/app-development',
  '/usa/web-development',
  '/blogs',
  '/case-studies/moonlight',
]

for (const route of routes) {
  const html = fs.readFileSync(fileFor(route), 'utf8')
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]
  const canonical = html.match(/rel="canonical" href="([^"]*)"/)?.[1]
  const robots = html.match(/name="robots" content="([^"]*)"/)?.[1]
  const h1 = textOf(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '')
  const words = textOf(html).split(' ').filter(Boolean).length
  console.log(JSON.stringify({ route, title, canonical, robots, h1, words }, null, 2))
}

const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8')
const robotsTxt = fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8')
const wwwInSitemap = (sitemap.match(/www\./g) || []).length
let wwwCanonical = 0
let wwwJson = 0
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full)
    else if (entry.name.endsWith('.html')) {
      const html = fs.readFileSync(full, 'utf8')
      const canonicals = [...html.matchAll(/rel="canonical" href="([^"]*)"/g)].map((match) => match[1])
      if (canonicals.some((href) => href.includes('www.'))) wwwCanonical += 1
      const jsonBlocks = [...html.matchAll(/application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => match[1])
      if (jsonBlocks.some((block) => block.includes('www.'))) wwwJson += 1
    }
  }
}
walk(dist)
const unknown = path.join(dist, 'this-page-does-not-exist', 'index.html')
const best = path.join(dist, 'services', 'best-mobile-app-company-islamabad', 'index.html')
console.log(
  JSON.stringify(
    {
      sitemapUrls: (sitemap.match(/<loc>/g) || []).length,
      wwwInSitemap,
      wwwCanonicalPages: wwwCanonical,
      wwwJsonLdPages: wwwJson,
      robotsTxt,
      unknownHtmlExists: fs.existsSync(unknown),
      notFoundHtmlExists: fs.existsSync(path.join(dist, '404.html')),
      bestMobileHtmlExists: fs.existsSync(best),
      notFoundRobots: fs.readFileSync(path.join(dist, '404.html'), 'utf8').match(/name="robots" content="([^"]*)"/)?.[1],
    },
    null,
    2,
  ),
)
