import fs from 'fs'

const readSlugs = (file) =>
  [...fs.readFileSync(file, 'utf8').matchAll(/slug: '([^']+)'/g)].map((match) => match[1])

const services = readSlugs('src/data/services.ts')
const markets = readSlugs('src/data/markets.ts')
const industries = readSlugs('src/data/industries.ts')
const landing = readSlugs('src/data/landingServices.ts')
const blogs = readSlugs('src/data/blogs.ts')
const base = 'https://www.handbsoftwaresolutions.com'
const paths = new Set([
  '/',
  '/blogs',
  '/careers',
  '/industries',
  '/software-company-d12-markaz-islamabad',
])

for (const service of services) paths.add(`/services/${service}`)
for (const service of landing) paths.add(`/services/${service}`)
for (const blog of blogs) paths.add(`/blogs/${blog}`)
for (const study of ['moonlight', 'lumora', 'roxclub', 'sangtrash', 'pyncode-ai']) {
  paths.add(`/case-studies/${study}`)
}
paths.add('/case-studies')

for (const market of markets) {
  paths.add(`/${market}`)
  for (const service of services) paths.add(`/${market}/${service}`)
  for (const industry of industries) paths.add(`/${market}/industries/${industry}`)
}

for (const industry of industries) {
  paths.add(`/industries/${industry}`)
  for (const service of services) paths.add(`/industries/${industry}/${service}`)
}

const urls = [...paths].sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)))
const body = urls
  .map(
    (path) => `  <url>
    <loc>${base}${path === '/' ? '/' : path}</loc>
    <lastmod>2026-12-09</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${path === '/' ? '1.0' : '0.7'}</priority>
  </url>`,
  )
  .join('\n')

fs.writeFileSync(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`,
)

console.log(`urls ${urls.length}`)
