/** Old "best company" URLs permanently redirect to the matching service page. */
export const SERVICE_REDIRECTS: Record<string, string> = {
  'best-software-company-islamabad': 'software-development-islamabad',
  'best-mobile-app-company-islamabad': 'mobile-app-development-islamabad',
  'best-web-development-company-islamabad': 'web-development-islamabad',
  'best-ai-company-islamabad': 'ai-automation-islamabad',
  'best-ecommerce-company-islamabad': 'ecommerce-development-islamabad',
}

export function redirectTarget(slug: string | undefined) {
  if (!slug) return undefined
  return SERVICE_REDIRECTS[slug]
}
