const COVER_SIZE: Record<string, { width: number; height: number }> = {
  '/case-studies/lumora-features.webp': { width: 1024, height: 640 },
  '/case-studies/lumora-hero.webp': { width: 1024, height: 576 },
  '/case-studies/lumora-split.webp': { width: 1024, height: 640 },
  '/case-studies/lumora-wish.webp': { width: 1024, height: 1024 },
  '/case-studies/moonlight-hero.webp': { width: 1024, height: 576 },
  '/case-studies/moonlight-home.webp': { width: 472, height: 1024 },
  '/case-studies/moonlight-listen.webp': { width: 472, height: 1024 },
  '/case-studies/moonlight-read.webp': { width: 472, height: 1024 },
  '/case-studies/pyncode-landing.webp': { width: 1024, height: 576 },
  '/case-studies/pyncode-saas.webp': { width: 1024, height: 615 },
  '/case-studies/pyncode-sections.webp': { width: 1024, height: 576 },
  '/case-studies/roxclub-avatar.webp': { width: 1024, height: 576 },
  '/case-studies/roxclub-screens.webp': { width: 1024, height: 576 },
  '/case-studies/sangtrash.webp': { width: 960, height: 720 },
}

const CARD_WIDTH = 480

export function coverSize(src: string) {
  return COVER_SIZE[src]
}

export function coverCardSrc(src: string) {
  return src.replace(/\.webp$/, '-card.webp')
}

export function coverCardSize(src: string) {
  const full = coverSize(src)
  if (!full) return { width: CARD_WIDTH, height: 270 }
  return {
    width: CARD_WIDTH,
    height: Math.round((full.height / full.width) * CARD_WIDTH),
  }
}

export function coverSrcSet(src: string) {
  const card = coverCardSrc(src)
  const full = coverSize(src)
  const fullWidth = full?.width ?? 1024
  return `${card} ${CARD_WIDTH}w, ${src} ${fullWidth}w`
}
