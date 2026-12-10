import fs from 'node:fs'

const report = JSON.parse(fs.readFileSync('lh-mobile.json', 'utf8'))
const ids = Object.keys(report.audits).filter((id) => /lcp|network-dependency|agent-access|render-block|unused-javascript|bootup/i.test(id))
console.log(ids.join('\n'))

for (const id of ids) {
  const audit = report.audits[id]
  const text = JSON.stringify(audit.details ?? audit.description ?? '', null, 2)
  console.log('\n==== ' + id + ' ' + (audit.displayValue ?? '') + ' ====')
  console.log(text.slice(0, 2200))
}
