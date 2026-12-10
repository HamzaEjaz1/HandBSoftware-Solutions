import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const root = process.cwd()
const dir = path.join(root, 'public', 'case-studies')
const width = 480

const covers = new Set(
  [...fs.readFileSync(path.join(root, 'src', 'data', 'caseStudies.ts'), 'utf8').matchAll(/cover: '([^']+)'/g)].map(
    (m) => m[1],
  ),
)

for (const cover of covers) {
  const file = path.join(root, 'public', cover.slice(1))
  const out = file.replace(/\.webp$/, '-card.webp')
  if (!fs.existsSync(file)) {
    console.warn('skip missing', cover)
    continue
  }
  await sharp(file).resize({ width, withoutEnlargement: true }).webp({ quality: 72 }).toFile(out)
  console.log('wrote', path.relative(root, out))
}