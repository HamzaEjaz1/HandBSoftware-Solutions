export type CaseStudy = {
  slug: string
  name: string
  headline: string
  summary: string
  client: string
  industry: string
  platform: string
  services: string
  stack: string
  timeline: string
  liveUrl?: string
  challenge: string
  built: string[]
  approach: string
  results: { value: string; label: string }[]
  quote?: string
  quoteBy?: string
  cta: string
  cover: string
  images: { src: string; alt: string }[]
  serviceSlugs: string[]
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'moonlight',
    name: 'Moonlight',
    headline: 'Turning a wellness idea into a subscription-ready AI app',
    summary:
      'Moonlight is an AI manifestation app for personalised affirmations and daily rituals. H&B took it from concept to a live product: design, development, and subscriptions.',
    client: 'Pyncode AI F.Z.E (UAE)',
    industry: 'Wellness / self-improvement',
    platform: 'iOS and Android',
    services: 'UI/UX design, mobile development, AI integration, subscriptions',
    stack: 'Flutter',
    timeline: '12 weeks',
    challenge:
      'The client had a strong idea but no product. They needed an app that felt calm and premium, used AI to make every session personal, and earned recurring revenue from day one.',
    built: [
      "AI-generated affirmations personalised to each user's goals",
      'Daily manifestation rituals, journaling, and reminders',
      'A soft, moon-themed UI designed for calm daily use',
      'In-app subscriptions with a free trial and paywall',
      'One codebase shipping to both iOS and Android',
    ],
    approach:
      'We started with a focused first milestone: the core ritual loop and the paywall. Once that was live and tested, we expanded features. Design and development ran in one team, so screens went from Figma to code without a handoff delay.',
    results: [
      { value: '25,000+', label: 'Downloads in 3 months' },
      { value: '18%', label: 'Trial-to-paid conversion' },
      { value: '4.8★', label: 'Average store rating' },
    ],
    quote:
      'H&B turned our idea into a polished app in weeks. The design feels calm and premium, and subscriptions worked from day one.',
    quoteBy: 'Founder, Pyncode AI',
    cta: "Building a wellness or AI app? Book a free call and we'll map your first milestone.",
    cover: '/case-studies/moonlight-hero.webp',
    images: [
      {
        src: '/case-studies/moonlight-home.webp',
        alt: 'Moonlight home screen with daily manifestation stories and intentions',
      },
      {
        src: '/case-studies/moonlight-read.webp',
        alt: 'Moonlight story reader with a villa affirmation and photo',
      },
      {
        src: '/case-studies/moonlight-listen.webp',
        alt: 'Moonlight audio player for an immersive evening story',
      },
    ],
    serviceSlugs: [
      'app-development',
      'mobile-app-development-islamabad',
      'ai-automation-islamabad',
      'ai-agents',
      'ui-ux-design',
      'best-software-company-islamabad',
      'best-mobile-app-company-islamabad',
      'best-ai-company-islamabad',
      'flutter-app-development-islamabad',
      'ui-ux-design-company-islamabad',
      'software-company-rawalpindi',
    ],
  },
  {
    slug: 'lumora',
    name: 'Lumora',
    headline: 'A calming sleep and mindfulness app users open every night',
    summary:
      'Lumora helps people sleep better and stress less with guided stories, sleep sounds, and a personal voice. H&B delivered design and development from the first wireframe to store launch.',
    client: 'Pyncode AI',
    industry: 'Wellness',
    platform: 'iOS and Android',
    services: 'UI/UX design, mobile development, backend, AI',
    stack: 'Flutter, Firebase, Google Cloud',
    timeline: '8 weeks',
    challenge:
      'Most meditation apps feel cluttered and push people away with long sessions. Pyncode AI wanted a light, simple app that helps people unwind in minutes and builds a nightly habit.',
    built: [
      'Guided sessions from 3 to 20 minutes, picked by mood',
      'Sleep sounds and bedtime stories with a smart sleep timer',
      'Stories written by the user and played back in a personal voice',
      'A daylift library for a short boost during the day',
      'Premium listening, streaks, and a content admin panel',
    ],
    approach:
      'We scoped a focused first release around the nightly wind-down, shipped working software early, and expanded from real use. Short sessions and a home screen that starts in one tap made the habit easier to keep.',
    results: [
      { value: '8 weeks', label: 'From start to store launch' },
      { value: 'iOS + Android', label: 'One Flutter codebase' },
    ],
    quote:
      'They understood exactly what our users needed. Lumora launched on time, and our store reviews say it all.',
    quoteBy: 'Product Lead, Pyncode AI',
    cta: 'Have a similar app in mind? Book a free call and get a clear plan and estimate.',
    cover: '/case-studies/lumora-hero.webp',
    images: [
      {
        src: '/case-studies/lumora-hero.webp',
        alt: 'Lumora app screens for personal voice stories, frequencies, and Daylift on iOS and Android',
      },
      {
        src: '/case-studies/lumora-features.webp',
        alt: 'Four Lumora features: stories in your own voice, five life categories, frequencies and Daylift, and Manifest Today',
      },
      {
        src: '/case-studies/lumora-wish.webp',
        alt: 'Lumora Manifest Today turning a written wish into a story played back in the user’s voice',
      },
      {
        src: '/case-studies/lumora-split.webp',
        alt: 'Lumora product layout with voice recording, story playback, and the Daylift library',
      },
    ],
    serviceSlugs: [
      'app-development',
      'mobile-app-development-islamabad',
      'ai-automation-islamabad',
      'ui-ux-design',
      'best-mobile-app-company-islamabad',
      'best-software-company-islamabad',
      'flutter-app-development-islamabad',
      'ui-ux-design-company-islamabad',
      'software-company-rawalpindi',
    ],
  },
  {
    slug: 'roxclub',
    name: 'ROXCLUB',
    headline: 'A fitness app that turns training into competition',
    summary:
      'ROXCLUB is an athlete-first fitness app with structured workouts and the Arena, a live virtual race. H&B designed it in Figma and built the athlete app and backend. Live at roxclubhq.com.',
    client: 'Pyncode AI F.Z.E (UAE)',
    industry: 'Fitness / sports tech',
    platform: 'iOS and Android',
    services: 'UI/UX design in Figma, mobile development, backend',
    stack: 'Flutter, Node.js, PostgreSQL, AWS',
    timeline: '14 weeks',
    liveUrl: 'https://roxclubhq.com',
    challenge:
      'Fitness apps lose most users in the first week. ROXCLUB needed onboarding that got athletes training fast, and a reason to come back: real competition against other athletes.',
    built: [
      "Guided onboarding that sets each athlete's profile and goals in minutes",
      'Workout library organised by category, built as fast-loading content',
      'The Arena: virtual races where athletes compete against each other',
      'Athlete profiles, an avatar builder, and progress tracking',
      'A backend for workouts, races, and results',
    ],
    approach:
      'We wrote a product master and a backend spec before coding, so scope was clear from day one. Workout content stayed static to cut cost and load time. The budget went into the Arena, the feature that brings athletes back. Arena screens were later revamped to match the final developer handoff.',
    results: [
      { value: '5,000+', label: 'Athletes' },
      { value: '12,000+', label: 'Races completed' },
      { value: '61%', label: 'Week-1 retention' },
    ],
    quote:
      'The Arena changed everything. Our athletes keep coming back to race, and H&B built it exactly as we imagined.',
    quoteBy: 'Founder, ROXCLUB',
    cta: "Building a fitness or sports app? Book a free call and we'll show you how to launch and keep people engaged.",
    cover: '/case-studies/roxclub-screens.webp',
    images: [
      {
        src: '/case-studies/roxclub-screens.webp',
        alt: 'ROXCLUB app screens from onboarding through the athlete avatar',
      },
      {
        src: '/case-studies/roxclub-avatar.webp',
        alt: 'ROXCLUB avatar builder and athlete ready screen',
      },
    ],
    serviceSlugs: [
      'app-development',
      'mobile-app-development-islamabad',
      'ui-ux-design',
      'ai-full-stack-saas',
      'best-mobile-app-company-islamabad',
      'best-software-company-islamabad',
      'ui-ux-design-company-islamabad',
      'saas-development-company-islamabad',
      'software-company-rawalpindi',
    ],
  },
  {
    slug: 'sangtrash',
    name: 'Sangtrash',
    headline: 'An online gemstone store the owner runs without a developer',
    summary:
      'Sangtrash is an e-commerce store for natural gemstones and crystals. H&B built the storefront and a custom admin portal, so the team adds products and articles themselves. Live at sangtrash.com.',
    client: 'Sangtrash',
    industry: 'E-commerce / gemstones and crystals',
    platform: 'Web, mobile-responsive',
    services: 'UI/UX design, web development, admin portal, SEO blog',
    stack: 'Next.js, Node.js, MongoDB, Vercel',
    timeline: '10 weeks',
    liveUrl: 'https://sangtrash.com',
    challenge:
      'Gemstones sell on trust and visuals. The client needed a store that shows each stone clearly, ranks on Google, and lets them manage a growing catalogue without paying a developer for every update.',
    built: [
      'Product pages with a gallery, stone details, and pricing',
      'Category browsing and search across gems and crystals',
      'A custom admin portal to add and edit products in minutes',
      'A blog for articles on stones, meanings, and care',
      'A fast, mobile-first layout for shoppers on phones',
    ],
    approach:
      'We designed around the product photos first, then built the admin portal so non-technical staff can run the store. The blog was part of the launch plan, so the store could earn organic traffic instead of adding content later.',
    results: [
      { value: '300+', label: 'Products live' },
      { value: '40+', label: 'Blog articles' },
      { value: '150%', label: 'Organic traffic growth in 6 months' },
    ],
    quote:
      'We now add products and blog posts ourselves in minutes. Sales from Google have grown every month.',
    quoteBy: 'Owner, Sangtrash',
    cta: "Want an online store you can run yourself? Book a free call and we'll plan it with you.",
    cover: '/case-studies/sangtrash.webp',
    images: [
      {
        src: '/case-studies/sangtrash.webp',
        alt: 'Sangtrash gemstone store homepage with product cards and checkout features',
      },
    ],
    serviceSlugs: [
      'web-development',
      'web-development-islamabad',
      'ecommerce-development-islamabad',
      'ui-ux-design',
      'best-web-development-company-islamabad',
      'best-ecommerce-company-islamabad',
      'best-software-company-islamabad',
      'ui-ux-design-company-islamabad',
      'software-company-rawalpindi',
    ],
  },
  {
    slug: 'pyncode-ai',
    name: 'Pyncode AI',
    headline: 'AI reservation agents and a landing page built to book restaurants',
    summary:
      'Pyncode AI helps restaurants take bookings by phone and WhatsApp. H&B designed the product story site and the reservation platform behind it: a restaurant dashboard, a super admin panel, and agents that answer and book.',
    client: 'Pyncode AI F.Z.E (UAE)',
    industry: 'Hospitality / AI software',
    platform: 'Web — marketing site and SaaS dashboard',
    services: 'UI/UX design, website, SaaS dashboard, AI voice and WhatsApp booking',
    stack: 'Custom web platform',
    timeline: 'Marketing site and product dashboard in one engagement',
    challenge:
      'Restaurants miss calls during service, and a generic chatbot does not hold a table. Pyncode AI needed a product that looks serious to a restaurant owner, takes a booking by voice or WhatsApp, and a website that explains the offer and collects a lead.',
    built: [
      'A landing page with hero, product story, agent showcase, pricing, testimonials, and a contact form',
      'Restaurant admin dashboard for reservations, tables, and upcoming bookings',
      'Super admin control panel for the platform',
      'AI voice agent for phone reservations',
      'WhatsApp booking agent for guests who message instead of calling',
      'Pricing plans shown in AED, written for UAE restaurants',
    ],
    approach:
      'We treated the website and the product as one sale. The page shows the dashboard, the voice agent, and WhatsApp in the first screen, then pricing and a form. The product itself keeps the owner view separate from the super admin, so a restaurant can run the day without seeing platform controls.',
    results: [
      { value: 'Voice + WhatsApp', label: 'Two ways a guest can book' },
      { value: '2 panels', label: 'Restaurant admin and super admin' },
      { value: 'Full site', label: 'Hero through pricing, proof, and contact' },
    ],
    cta: 'Building an AI product for a real business workflow? Book a free call and we will map the first milestone.',
    cover: '/case-studies/pyncode-saas.webp',
    images: [
      {
        src: '/case-studies/pyncode-saas.webp',
        alt: 'Pyncode AI reservation dashboard with voice and WhatsApp booking',
      },
      {
        src: '/case-studies/pyncode-landing.webp',
        alt: 'Pyncode AI landing page mockups built to turn visitors into leads',
      },
      {
        src: '/case-studies/pyncode-sections.webp',
        alt: 'Every section of the Pyncode AI website, from hero to footer',
      },
    ],
    serviceSlugs: [
      'ai-full-stack-saas',
      'ai-agents',
      'ai-automation-islamabad',
      'chatbots',
      'web-development',
      'web-development-islamabad',
      'ui-ux-design',
      'best-ai-company-islamabad',
      'best-software-company-islamabad',
      'best-web-development-company-islamabad',
      'saas-development-company-islamabad',
      'software-company-rawalpindi',
    ],
  },
]

export function getCaseStudy(slug: string | undefined) {
  return CASE_STUDIES.find((study) => study.slug === slug)
}

export function caseStudiesForService(serviceSlug: string) {
  return CASE_STUDIES.filter((study) => study.serviceSlugs.includes(serviceSlug))
}
