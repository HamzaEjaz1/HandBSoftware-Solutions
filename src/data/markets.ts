export type Market = {
  slug: string
  name: string
  short: string
  eyebrow: string
  summary: string
  delivery: string
  hours: string
}

export const MARKETS: Market[] = [
  {
    slug: 'uae',
    name: 'UAE',
    short: 'UAE',
    eyebrow: 'Dubai · Abu Dhabi · UAE',
    summary:
      'Remote software delivery for companies in Dubai, Abu Dhabi, Sharjah, and the wider UAE. We plan around Gulf business hours and build websites, apps, and AI systems that fit how UAE teams sell and operate.',
    delivery:
      'Projects run remotely from our D-12 Markaz office, with calls that overlap UAE morning and afternoon hours.',
    hours: 'Overlap with GST (UTC+4)',
  },
  {
    slug: 'usa',
    name: 'United States',
    short: 'US',
    eyebrow: 'United States',
    summary:
      'Remote product engineering for US startups and established companies. We build SaaS, websites, mobile apps, and AI workflows with written updates that suit US time zones.',
    delivery:
      'Delivery is fully remote. Standups and reviews are scheduled for US East or West Coast overlap.',
    hours: 'Overlap with US Eastern and Pacific hours',
  },
  {
    slug: 'uk',
    name: 'United Kingdom',
    short: 'UK',
    eyebrow: 'United Kingdom',
    summary:
      'Remote software services for businesses across England, Scotland, Wales, and Northern Ireland. We design and build products with UK audiences, privacy expectations, and working hours in mind.',
    delivery:
      'Work is delivered remotely from Islamabad, with collaboration windows that match UK business hours.',
    hours: 'Overlap with UK business hours',
  },
  {
    slug: 'gcc',
    name: 'GCC',
    short: 'GCC',
    eyebrow: 'GCC · Saudi · Qatar · UAE · Kuwait · Bahrain · Oman',
    summary:
      'Remote software delivery across the Gulf Cooperation Council, including Saudi Arabia, Qatar, the UAE, Kuwait, Bahrain, and Oman. One team can support Arabic and English products for regional companies.',
    delivery:
      'Engagements are remote, coordinated from D-12 Markaz, Islamabad, with Gulf-friendly meeting times.',
    hours: 'Overlap with Gulf business hours',
  },
  {
    slug: 'australia',
    name: 'Australia',
    short: 'Australia',
    eyebrow: 'Australia',
    summary:
      'Remote software, websites, apps, and construction technology for Australian businesses. We support Sydney, Melbourne, Brisbane, Perth, and teams that need estimation, web, and product engineering without a local hire.',
    delivery:
      'Delivery is remote from Islamabad, with calls placed for Australian morning or late-afternoon overlap.',
    hours: 'Overlap with AEST and AWST',
  },
  {
    slug: 'remote',
    name: 'Remote',
    short: 'Remote',
    eyebrow: 'Remote delivery · Worldwide',
    summary:
      'Every H&B service is available as a remote engagement. You get the same Islamabad engineering team, shared project tracking, and scheduled calls, without needing an on-site visit.',
    delivery:
      'Remote clients work with us by video, chat, and shared boards. The office at Swiss Center, D-12 Markaz remains available for Islamabad and Rawalpindi meetings.',
    hours: 'Scheduled to your time zone',
  },
]

export function getMarket(slug: string | undefined) {
  return MARKETS.find((market) => market.slug === slug)
}
