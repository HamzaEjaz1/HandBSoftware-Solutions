/** Keep meta descriptions inside the 140–160 character range without cutting a word in half. */
export function clampMetaDescription(input: string) {
  let text = input.replace(/\s+/g, ' ').trim()
  if (text.length >= 140 && text.length <= 160) return text

  const pads = [
    ' Team based at D-12 Markaz, Islamabad.',
    ' H&B Software Solutions, Islamabad.',
    ' Call +923439024736.',
  ]

  if (text.length < 140) {
    if (text && !/[.!?]$/.test(text)) text += '.'
    for (const pad of pads) {
      if (text.length >= 140) break
      if (text.length + pad.length <= 160) text += pad
    }
  }

  if (text.length > 160) {
    let cut = text.slice(0, 160)
    const space = cut.lastIndexOf(' ')
    if (space >= 140) cut = cut.slice(0, space)
    cut = cut.replace(/[\s,;:–—-]+$/u, '')
    if (!/[.!?]$/.test(cut)) {
      if (cut.length >= 160) cut = cut.slice(0, 159).replace(/[\s,;:–—-]+$/u, '')
      cut += '.'
    }
    if (cut.length > 160) cut = `${cut.slice(0, 159).replace(/[\s,;:–—-]+$/u, '')}.`
    text = cut
  }

  if (text.length < 140 || text.length > 160) {
    throw new Error(`Meta description is ${text.length} characters: ${text}`)
  }
  return text
}
