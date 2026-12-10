export function splitParagraphs(body: string) {
  return body
    .split('\n\n')
    .map((p) => p.trim())
    .filter(Boolean)
}

export function splitSentences(text: string) {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean)
}

export function sectionSlug(heading: string, index: number) {
  const base =
    heading
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'section'
  return `${base}-${index}`
}

export function isTimezoneHeading(heading: string) {
  return /time.?zone|working hours|overlap|overlap with/i.test(heading)
}