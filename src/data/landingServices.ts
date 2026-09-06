export type LandingVisualId =
  | 'web'
  | 'software'
  | 'mobile'
  | 'ai'
  | 'ecommerce'
  | 'crm'
  | 'estimation'
  | 'boq'

export type LandingService = {
  id: string
  slug: string
  visual: LandingVisualId
  locationLabel: string
  title: string
  metaTitle: string
  metaDescription: string
  eyebrow: string
  headline: string
  lead: string
  stats: { value: string; label: string }[]
  benefits: { title: string; detail: string }[]
  features: string[]
  deliverables: string[]
  process: { step: string; detail: string }[]
  technologies: string[]
  faqs: { q: string; a: string }[]
  ctaTitle: string
  ctaLead: string
}

export const LANDING_SERVICES: LandingService[] = [
  {
    id: 'web-islamabad',
    slug: 'web-development-islamabad',
    visual: 'web',
    locationLabel: 'Islamabad · Pakistan',
    title: 'Web Development Islamabad',
    metaTitle: 'Website Development for Business in Islamabad | H&B Software Solutions',
    metaDescription:
      'Professional website development for businesses in Islamabad. Fast, SEO-ready corporate sites, web apps, and conversion-focused platforms built by H&B Software Solutions.',
    eyebrow: 'Website Development · Islamabad',
    headline: 'Website development for business in Islamabad',
    lead: 'We design and build high-performance websites for Islamabad companies that need stronger digital presence, faster load times, and measurable leads—from corporate sites to custom web platforms.',
    stats: [
      { value: '500+', label: 'Projects delivered' },
      { value: 'SEO', label: 'Built for search' },
      { value: 'CWV', label: 'Core Web Vitals' },
    ],
    benefits: [
      {
        title: 'Business-first websites',
        detail: 'Clear messaging, strong CTAs, and layouts designed to convert visitors into inquiries.',
      },
      {
        title: 'Islamabad-ready delivery',
        detail: 'Local collaboration hours, on-site workshops when needed, and remote-ready project tracking.',
      },
      {
        title: 'Performance & SEO',
        detail: 'Technical SEO foundations, mobile-first builds, and Core Web Vitals optimization.',
      },
      {
        title: 'Scalable stack',
        detail: 'Modern React/WordPress architectures that grow with your product and marketing team.',
      },
    ],
    features: [
      'Corporate & marketing website development',
      'Custom web applications & dashboards',
      'Responsive, mobile-first UI',
      'SEO structure, schema & analytics setup',
      'CMS / headless content workflows',
      'Speed, security & SSL hardening',
    ],
    deliverables: [
      'UI/UX design system & key page mockups',
      'Production website or web app',
      'CMS setup & content training',
      'SEO baseline & launch checklist',
      '30-day post-launch support',
    ],
    process: [
      { step: 'Discover', detail: 'Goals, audience, competitors, and content inventory for your Islamabad market.' },
      { step: 'Design', detail: 'Wireframes, brand-aligned visuals, and conversion-focused page flows.' },
      { step: 'Build', detail: 'Frontend, integrations, CMS, and performance tuning in agile sprints.' },
      { step: 'Launch', detail: 'QA, go-live, analytics, and handover with training for your team.' },
    ],
    technologies: ['React', 'Next.js', 'WordPress', 'Node.js', 'Tailwind', 'Vercel', 'GA4'],
    faqs: [
      {
        q: 'Do you build websites for Islamabad businesses only?',
        a: 'Islamabad is our headquarters market, but we also deliver for Dubai, UAE, Qatar, Saudi Arabia, and the USA with overlapping collaboration hours.',
      },
      {
        q: 'How long does a business website take?',
        a: 'A focused marketing site often ships in a few weeks. Custom web apps take longer and are planned in clear milestones with demos.',
      },
      {
        q: 'Will the site be SEO-ready?',
        a: 'Yes. We set technical SEO foundations, clean URL structure, metadata, schema where useful, and analytics tracking from day one.',
      },
    ],
    ctaTitle: 'Need a business website in Islamabad?',
    ctaLead: 'Tell us your goals—we’ll recommend the leanest path from brief to launch.',
  },
  {
    id: 'software-islamabad',
    slug: 'software-development-islamabad',
    visual: 'software',
    locationLabel: 'Islamabad · Pakistan',
    title: 'Software Development Islamabad',
    metaTitle: 'Custom Software Development in Islamabad | H&B Software Solutions',
    metaDescription:
      'Custom software development in Islamabad for growing businesses—SaaS platforms, internal tools, APIs, and cloud systems engineered for scale.',
    eyebrow: 'Custom Software · Islamabad',
    headline: 'Custom software development in Islamabad',
    lead: 'From internal ops tools to customer-facing SaaS, we engineer reliable software for Islamabad businesses that need ownership, speed, and systems built around real workflows.',
    stats: [
      { value: 'Full-stack', label: 'Product teams' },
      { value: 'Cloud', label: 'AWS-ready delivery' },
      { value: 'Agile', label: 'Weekly demos' },
    ],
    benefits: [
      {
        title: 'Built around your operations',
        detail: 'We map your processes first, then ship software that removes friction—not generic templates.',
      },
      {
        title: 'Secure & maintainable',
        detail: 'Clean architecture, access control, logging, and documentation your team can own.',
      },
      {
        title: 'MVP to scale',
        detail: 'Start with a focused release, then expand modules without rewriting the foundation.',
      },
      {
        title: 'Local + global delivery',
        detail: 'Islamabad-based engineering with delivery standards used for USA and GCC clients.',
      },
    ],
    features: [
      'Custom SaaS & internal platforms',
      'API design & third-party integrations',
      'Cloud architecture & DevOps pipelines',
      'Role-based access & audit trails',
      'Admin panels & reporting dashboards',
      'Ongoing product iteration support',
    ],
    deliverables: [
      'Architecture & roadmap document',
      'Production application & APIs',
      'Admin console & user portals',
      'CI/CD pipeline & environments',
      'Source code ownership & handover',
    ],
    process: [
      { step: 'Scope', detail: 'Requirements workshops, success metrics, and technical constraints.' },
      { step: 'Architect', detail: 'Data model, service boundaries, security, and deployment plan.' },
      { step: 'Develop', detail: 'Sprint delivery with demos, QA, and continuous integration.' },
      { step: 'Operate', detail: 'Launch, monitoring, training, and prioritized backlog for growth.' },
    ],
    technologies: ['React', 'Node.js', 'Python', 'PostgreSQL', 'Docker', 'AWS', 'Redis'],
    faqs: [
      {
        q: 'Can you rebuild or modernize existing software?',
        a: 'Yes. We assess legacy systems, plan phased modernization, and can keep operations running while modules are replaced.',
      },
      {
        q: 'Who owns the code?',
        a: 'For custom work, ownership terms are defined in your agreement—typically you receive rights to the deliverables you paid for.',
      },
      {
        q: 'Do you provide a dedicated team?',
        a: 'We can run fixed-scope projects or staff augmentation / dedicated pods depending on your roadmap.',
      },
    ],
    ctaTitle: 'Ready to build custom software in Islamabad?',
    ctaLead: 'Share your workflow pain points and we’ll outline architecture, timeline, and cost options.',
  },
  {
    id: 'mobile-islamabad',
    slug: 'mobile-app-development-islamabad',
    visual: 'mobile',
    locationLabel: 'Islamabad · Pakistan',
    title: 'Mobile App Development Islamabad',
    metaTitle: 'Mobile App Development in Islamabad | iOS & Android | H&B',
    metaDescription:
      'Mobile app development in Islamabad for iOS and Android—native and cross-platform apps with polished UX, robust backends, and store-ready launches.',
    eyebrow: 'Mobile Apps · Islamabad',
    headline: 'Mobile app development in Islamabad',
    lead: 'Launch iOS and Android products that feel fast, trustworthy, and ready for growth—built in Islamabad for startups and enterprises serving local and international users.',
    stats: [
      { value: 'iOS', label: '& Android' },
      { value: 'UX', label: 'Store-ready polish' },
      { value: 'API', label: 'Secure backends' },
    ],
    benefits: [
      {
        title: 'Delightful product UX',
        detail: 'Gesture-friendly flows, clear onboarding, and interfaces designed for daily use.',
      },
      {
        title: 'Cross-platform efficiency',
        detail: 'Shared architecture where it helps, native modules where performance matters.',
      },
      {
        title: 'Production backends',
        detail: 'Auth, notifications, payments, and admin tools built for real usage—not demos.',
      },
      {
        title: 'Launch & iterate',
        detail: 'App Store / Play Store support plus a roadmap for post-launch improvements.',
      },
    ],
    features: [
      'Native & cross-platform app development',
      'UI/UX design & interactive prototypes',
      'Push notifications & deep linking',
      'Payments, maps & device integrations',
      'Admin dashboard & analytics',
      'Store submission & release support',
    ],
    deliverables: [
      'App wireframes & high-fidelity UI',
      'iOS / Android builds',
      'Backend APIs & admin panel',
      'QA report & store assets',
      'Launch support & maintenance plan',
    ],
    process: [
      { step: 'Concept', detail: 'User journeys, feature priorities, and platform strategy.' },
      { step: 'Prototype', detail: 'Clickable flows validated before heavy engineering.' },
      { step: 'Build', detail: 'App + API sprints with device testing across OS versions.' },
      { step: 'Ship', detail: 'Store listing, compliance checks, release, and monitoring.' },
    ],
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'Node.js', 'Stripe'],
    faqs: [
      {
        q: 'Should we choose native or cross-platform?',
        a: 'It depends on UX depth, timeline, and budget. We recommend the lightest approach that still meets your performance and feature needs.',
      },
      {
        q: 'Can you connect the app to our existing systems?',
        a: 'Yes. We integrate CRMs, ERPs, payment gateways, and custom APIs with secure authentication.',
      },
      {
        q: 'Do you help after launch?',
        a: 'We offer retainers for updates, crash monitoring, OS upgrades, and feature iterations.',
      },
    ],
    ctaTitle: 'Planning a mobile app in Islamabad?',
    ctaLead: 'Send your idea or competitor links—we’ll propose scope, stack, and a realistic launch plan.',
  },
  {
    id: 'ai-islamabad',
    slug: 'ai-automation-islamabad',
    visual: 'ai',
    locationLabel: 'Islamabad · Pakistan',
    title: 'AI Automation Islamabad',
    metaTitle: 'AI Automation Services in Islamabad | Agents, Bots & Workflows | H&B',
    metaDescription:
      'AI automation in Islamabad for businesses—intelligent agents, chatbots, workflow automation, and RAG systems that reduce manual work and speed decisions.',
    eyebrow: 'AI & Automation · Islamabad',
    headline: 'AI automation for businesses in Islamabad',
    lead: 'Automate repetitive work with AI agents, chatbots, and intelligent workflows—designed for Islamabad teams that want measurable efficiency without hype.',
    stats: [
      { value: '24/7', label: 'Agent coverage' },
      { value: 'RAG', label: 'Knowledge systems' },
      { value: 'ROI', label: 'Ops time saved' },
    ],
    benefits: [
      {
        title: 'Agents that take action',
        detail: 'Not just chat—tools that update records, qualify leads, and route work to humans.',
      },
      {
        title: 'Grounded in your data',
        detail: 'RAG pipelines connect AI to your docs, policies, and product knowledge safely.',
      },
      {
        title: 'Guardrails first',
        detail: 'Logging, human handoff, and permission boundaries for production use.',
      },
      {
        title: 'Integrate with existing tools',
        detail: 'WhatsApp, web, CRM, email, and internal APIs—wired into one automation layer.',
      },
    ],
    features: [
      'AI agents for ops & customer workflows',
      'Chatbots for web, WhatsApp & social',
      'Document Q&A with RAG',
      'Lead qualification & appointment booking',
      'Process automation & integrations',
      'Monitoring, analytics & iteration',
    ],
    deliverables: [
      'Automation opportunity map',
      'Production AI agent / chatbot',
      'Knowledge base & retrieval setup',
      'Integration connectors',
      'Playbooks & team training',
    ],
    process: [
      { step: 'Audit', detail: 'Find high-ROI tasks: volume, rules, and data availability.' },
      { step: 'Design', detail: 'Conversation flows, tools, guardrails, and success metrics.' },
      { step: 'Deploy', detail: 'Pilot with real traffic, evaluate quality, then expand.' },
      { step: 'Optimize', detail: 'Prompt/tool improvements, analytics, and new use cases.' },
    ],
    technologies: ['OpenAI', 'LangChain', 'Python', 'Node.js', 'Vector DB', 'n8n', 'WhatsApp API'],
    faqs: [
      {
        q: 'Is AI automation useful for small businesses?',
        a: 'Yes—especially for FAQs, lead capture, appointment booking, and document search. We start with one high-impact workflow.',
      },
      {
        q: 'Will it replace our team?',
        a: 'Our goal is to remove repetitive load so your team focuses on judgment-heavy work, with clear human handoff paths.',
      },
      {
        q: 'How do you handle data privacy?',
        a: 'We align with your security needs—access controls, redaction where needed, and clear data-handling agreements.',
      },
    ],
    ctaTitle: 'Want AI automation in Islamabad?',
    ctaLead: 'Describe one repetitive process—we’ll show how an agent or bot could own it.',
  },
  {
    id: 'ecommerce-islamabad',
    slug: 'ecommerce-development-islamabad',
    visual: 'ecommerce',
    locationLabel: 'Islamabad · Pakistan',
    title: 'Ecommerce Development Islamabad',
    metaTitle: 'Ecommerce Website Development in Islamabad | Online Stores | H&B',
    metaDescription:
      'Ecommerce development in Islamabad—conversion-focused online stores, payment integrations, inventory workflows, and scalable storefronts for growing brands.',
    eyebrow: 'Ecommerce · Islamabad',
    headline: 'Ecommerce development for Islamabad businesses',
    lead: 'Launch and scale online stores that look premium, checkout smoothly, and handle real inventory, payments, and marketing—built for Pakistan and international shoppers.',
    stats: [
      { value: 'UX', label: 'Conversion-led' },
      { value: 'Pay', label: 'Gateway ready' },
      { value: 'Scale', label: 'Catalog growth' },
    ],
    benefits: [
      {
        title: 'Storefronts that sell',
        detail: 'Product discovery, trust signals, and checkout flows tuned for conversion.',
      },
      {
        title: 'Payments & logistics',
        detail: 'Integrate gateways, shipping rules, and order status workflows your ops team can run.',
      },
      {
        title: 'Marketing ready',
        detail: 'SEO product pages, analytics, and campaign landing flexibility.',
      },
      {
        title: 'Admin control',
        detail: 'Inventory, discounts, and order management without developer dependency for daily tasks.',
      },
    ],
    features: [
      'Custom & platform-based ecommerce stores',
      'Product catalogs, variants & filters',
      'Cart, checkout & payment gateways',
      'Order, inventory & shipping workflows',
      'Customer accounts & wishlists',
      'Performance, SEO & security hardening',
    ],
    deliverables: [
      'Store UX design & product templates',
      'Live ecommerce website',
      'Payment & shipping configuration',
      'Admin training & SOP notes',
      'Launch campaign checklist',
    ],
    process: [
      { step: 'Plan', detail: 'Catalog structure, payment methods, and fulfillment model.' },
      { step: 'Design', detail: 'Brand storefront, PDP layouts, and mobile checkout UX.' },
      { step: 'Integrate', detail: 'Payments, inventory, shipping, and marketing pixels.' },
      { step: 'Go live', detail: 'UAT, soft launch, monitoring, and conversion tweaks.' },
    ],
    technologies: ['Shopify', 'WooCommerce', 'Next.js', 'Stripe', 'PayFast', 'Algolia', 'GA4'],
    faqs: [
      {
        q: 'Custom build or Shopify/WooCommerce?',
        a: 'We recommend based on catalog size, customization needs, and growth plans. Many brands start on a platform and extend with custom features.',
      },
      {
        q: 'Can you migrate an existing store?',
        a: 'Yes—products, customers, and SEO redirects can be planned into a controlled migration.',
      },
      {
        q: 'Do you support multi-currency or international shipping?',
        a: 'We can configure region-ready checkout and shipping rules for local and overseas customers.',
      },
    ],
    ctaTitle: 'Building an online store in Islamabad?',
    ctaLead: 'Share your catalog size and sales goals—we’ll propose the right ecommerce stack.',
  },
  {
    id: 'crm-erp-islamabad',
    slug: 'crm-erp-development-islamabad',
    visual: 'crm',
    locationLabel: 'Islamabad · Pakistan',
    title: 'CRM & ERP Development Islamabad',
    metaTitle: 'CRM & ERP Development in Islamabad | Custom Business Systems | H&B',
    metaDescription:
      'Custom CRM and ERP development in Islamabad—sales pipelines, inventory, finance workflows, and operations systems tailored to how your business actually runs.',
    eyebrow: 'CRM / ERP · Islamabad',
    headline: 'CRM & ERP development in Islamabad',
    lead: 'Replace spreadsheets and fragmented tools with a CRM or ERP that mirrors your sales, inventory, finance, and service operations—built for Islamabad teams that need clarity and control.',
    stats: [
      { value: 'CRM', label: 'Pipeline control' },
      { value: 'ERP', label: 'Ops visibility' },
      { value: 'Roles', label: 'Secure access' },
    ],
    benefits: [
      {
        title: 'One source of truth',
        detail: 'Customers, deals, stock, and invoices connected instead of scattered across apps.',
      },
      {
        title: 'Workflows that match reality',
        detail: 'Approvals, statuses, and notifications designed around your team’s actual process.',
      },
      {
        title: 'Reporting that managers trust',
        detail: 'Dashboards for pipeline, fulfillment, and cashflow without manual spreadsheet stitching.',
      },
      {
        title: 'Grow without chaos',
        detail: 'Modular systems that expand as departments and locations grow.',
      },
    ],
    features: [
      'Custom CRM pipelines & lead management',
      'ERP modules for inventory, purchase & sales',
      'Role-based access & audit logs',
      'Invoicing, payments & reporting',
      'Integrations with email, WhatsApp & accounting',
      'Mobile-friendly ops dashboards',
    ],
    deliverables: [
      'Process map & system blueprint',
      'Configured CRM/ERP application',
      'User roles & permission matrix',
      'Import scripts & training sessions',
      'Support & enhancement roadmap',
    ],
    process: [
      { step: 'Map', detail: 'Document current tools, pain points, and must-have modules.' },
      { step: 'Model', detail: 'Entities, statuses, permissions, and reporting requirements.' },
      { step: 'Implement', detail: 'Module-by-module delivery with UAT by each department.' },
      { step: 'Adopt', detail: 'Training, data migration, go-live support, and stabilization.' },
    ],
    technologies: ['React', 'Node.js', '.NET', 'PostgreSQL', 'Power BI', 'Zapier', 'REST APIs'],
    faqs: [
      {
        q: 'Should we customize an existing CRM or build from scratch?',
        a: 'If 80% of needs fit a platform, we customize it. If your process is unique or tightly regulated, custom development often pays off.',
      },
      {
        q: 'Can you migrate data from Excel or legacy tools?',
        a: 'Yes. We clean, map, and import records with validation so teams start with trustworthy data.',
      },
      {
        q: 'How do you handle multi-branch businesses?',
        a: 'We design location-aware inventory, roles, and reporting so HQ and branches stay aligned.',
      },
    ],
    ctaTitle: 'Need a CRM or ERP in Islamabad?',
    ctaLead: 'Walk us through your current process—we’ll propose modules, timeline, and rollout plan.',
  },
  {
    id: 'construction-estimation',
    slug: 'construction-estimation-software',
    visual: 'estimation',
    locationLabel: 'Construction Tech · Global',
    title: 'Construction Estimation Software',
    metaTitle: 'Construction Estimation Software | Digital Takeoff & Bidding | H&B',
    metaDescription:
      'Construction estimation software and digital workflows for accurate bids—quantity takeoff, cost databases, and estimation platforms for contractors and consultants.',
    eyebrow: 'Construction Technology',
    headline: 'Construction estimation software that wins bids',
    lead: 'Digitize estimation with software workflows that improve accuracy, speed bidding cycles, and keep cost data consistent across projects—for contractors, consultants, and developers.',
    stats: [
      { value: 'BOQ', label: 'Ready outputs' },
      { value: 'Faster', label: 'Bid cycles' },
      { value: 'Audit', label: 'Traceable costs' },
    ],
    benefits: [
      {
        title: 'Faster, clearer estimates',
        detail: 'Standardized templates and digital takeoff reduce rework and late-night spreadsheet risk.',
      },
      {
        title: 'Consistent cost libraries',
        detail: 'Reusable rates and assemblies keep estimates aligned across estimators and projects.',
      },
      {
        title: 'Better bid confidence',
        detail: 'Visible assumptions, revisions, and margins help leadership approve with context.',
      },
      {
        title: 'Built for field + office',
        detail: 'Shareable outputs for procurement, PMs, and clients without losing version control.',
      },
    ],
    features: [
      'Digital estimation workflows & templates',
      'Cost databases & assembly libraries',
      'Revision tracking & version history',
      'Export to Excel, PDF & client formats',
      'Role-based collaboration for estimators',
      'Integration with takeoff & project tools',
    ],
    deliverables: [
      'Estimation workflow design',
      'Software platform or automation suite',
      'Cost library setup & training',
      'Report/export templates',
      'Ongoing estimation process support',
    ],
    process: [
      { step: 'Assess', detail: 'Current estimating tools, rate sources, and bid bottlenecks.' },
      { step: 'Design', detail: 'Templates, cost structures, and approval checkpoints.' },
      { step: 'Build', detail: 'Configure or develop software with real project dry-runs.' },
      { step: 'Embed', detail: 'Train estimators, lock standards, and refine after live bids.' },
    ],
    technologies: ['React', 'Python', 'PostgreSQL', 'Excel/CSV pipelines', 'PDF export', 'Cloud storage'],
    faqs: [
      {
        q: 'Do you build custom estimation software or improve existing tools?',
        a: 'Both. We can enhance current spreadsheets/tools with automation or build a dedicated estimation platform.',
      },
      {
        q: 'Can this work with material takeoff and BOQ processes?',
        a: 'Yes—estimation connects tightly with takeoff quantities and BOQ formatting. See our BOQ & material takeoff service for the upstream workflow.',
      },
      {
        q: 'Who is this for?',
        a: 'General contractors, subcontractors, quantity surveyors, and developers who need faster, more consistent bids.',
      },
    ],
    ctaTitle: 'Upgrade your construction estimation workflow',
    ctaLead: 'Show us a sample estimate—we’ll outline how software can cut time and improve accuracy.',
  },
  {
    id: 'boq-takeoff',
    slug: 'boq-material-takeoff',
    visual: 'boq',
    locationLabel: 'Construction Tech · Global',
    title: 'BOQ & Material Takeoff',
    metaTitle: 'BOQ & Material Takeoff Services | Quantity Surveying Tech | H&B',
    metaDescription:
      'BOQ and material takeoff services with digital quantity workflows—accurate bills of quantities, material lists, and takeoff support for construction projects.',
    eyebrow: 'BOQ · Material Takeoff',
    headline: 'BOQ & material takeoff with digital precision',
    lead: 'Get accurate bills of quantities and material takeoffs that procurement and site teams can trust—supported by modern digital measuring workflows and clear documentation.',
    stats: [
      { value: 'Qty', label: 'Measured clearly' },
      { value: 'BOQ', label: 'Client-ready' },
      { value: 'Trace', label: 'Drawing refs' },
    ],
    benefits: [
      {
        title: 'Quantity clarity',
        detail: 'Structured takeoffs tied to drawings so reviewers can verify assumptions quickly.',
      },
      {
        title: 'Procurement-ready outputs',
        detail: 'Material lists formatted for purchasing, not just engineering notebooks.',
      },
      {
        title: 'Fewer costly surprises',
        detail: 'Catch scope gaps early before they become change orders on site.',
      },
      {
        title: 'Works with estimation',
        detail: 'Feed clean quantities into estimation software for faster, more accurate bids.',
      },
    ],
    features: [
      'Digital material takeoff from drawings',
      'Bill of Quantities (BOQ) preparation',
      'Trade-wise & elemental breakdowns',
      'Revision comparison across drawing sets',
      'Export packages for estimators & buyers',
      'Optional estimation software integration',
    ],
    deliverables: [
      'Measured quantity schedules',
      'Formatted BOQ documents',
      'Material takeoff summaries',
      'Assumption & exclusion notes',
      'Handover package for bidding teams',
    ],
    process: [
      { step: 'Receive', detail: 'Collect drawings, specs, and measurement standards.' },
      { step: 'Measure', detail: 'Perform digital takeoff with trade structure and checks.' },
      { step: 'Compile', detail: 'Produce BOQ / material lists with clear references.' },
      { step: 'Review', detail: 'QA pass, clarifications, and packaging for estimation or tender.' },
    ],
    technologies: ['Digital takeoff tools', 'Excel/CSV', 'PDF markup', 'Cloud collaboration', 'Custom exporters'],
    faqs: [
      {
        q: 'What drawing formats do you accept?',
        a: 'Common PDF and CAD-derived drawing sets. Share what you have—we’ll confirm the best measurement approach.',
      },
      {
        q: 'Can you follow our measurement standard?',
        a: 'Yes. We align to your BOQ format, units, and coding structure so outputs drop into your existing process.',
      },
      {
        q: 'Do you also provide estimation software?',
        a: 'Yes. Pair takeoff outputs with our construction estimation software service for end-to-end bidding support.',
      },
    ],
    ctaTitle: 'Need BOQ or material takeoff support?',
    ctaLead: 'Send sample drawings—we’ll confirm scope, turnaround, and delivery format.',
  },
]

export function getLandingServiceBySlug(slug: string): LandingService | undefined {
  return LANDING_SERVICES.find((s) => s.slug === slug)
}
