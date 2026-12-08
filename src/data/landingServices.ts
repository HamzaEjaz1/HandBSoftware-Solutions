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
    locationLabel: 'D-12 Markaz · Islamabad & Rawalpindi',
    title: 'Web Development Islamabad',
    metaTitle: 'Web Development in Islamabad & Rawalpindi | D-12 Markaz | H&B',
    metaDescription:
      'Website development for businesses in Islamabad and Rawalpindi. H&B Software Solutions is based at Swiss Center, D-12 Markaz — fast, SEO-ready sites and web apps.',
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
    locationLabel: 'D-12 Markaz · Islamabad & Rawalpindi',
    title: 'Software Development Islamabad',
    metaTitle: 'Software Development in Islamabad & Rawalpindi | D-12 Markaz | H&B',
    metaDescription:
      'Custom software development in Islamabad and Rawalpindi. Visit H&B at Office number 256, Swiss Center, D-12 Markaz for SaaS, tools, APIs, and cloud systems.',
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
    locationLabel: 'D-12 Markaz · Islamabad & Rawalpindi',
    title: 'Mobile App Development Islamabad',
    metaTitle: 'Mobile App Development in Islamabad & Rawalpindi | H&B',
    metaDescription:
      'iOS and Android app development in Islamabad and Rawalpindi. H&B Software Solutions, Swiss Center, D-12 Markaz — native and cross-platform apps.',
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
    locationLabel: 'D-12 Markaz · Islamabad & Rawalpindi',
    title: 'AI Automation Islamabad',
    metaTitle: 'AI Automation in Islamabad & Rawalpindi | D-12 Markaz | H&B',
    metaDescription:
      'AI automation, chatbots, and workflow agents for Islamabad and Rawalpindi businesses. Office at Swiss Center, D-12 Markaz, Islamabad.',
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
    locationLabel: 'D-12 Markaz · Islamabad & Rawalpindi',
    title: 'Ecommerce Development Islamabad',
    metaTitle: 'Ecommerce Development in Islamabad & Rawalpindi | H&B',
    metaDescription:
      'Ecommerce website development in Islamabad and Rawalpindi. Online stores built by H&B Software Solutions at Swiss Center, D-12 Markaz.',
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
    locationLabel: 'D-12 Markaz · Islamabad & Rawalpindi',
    title: 'CRM & ERP Development Islamabad',
    metaTitle: 'CRM & ERP Development in Islamabad & Rawalpindi | H&B',
    metaDescription:
      'Custom CRM and ERP systems for Islamabad and Rawalpindi companies. H&B Software Solutions, Office number 256, Swiss Center, D-12 Markaz.',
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
  {
    id: 'best-software-isb',
    slug: 'best-software-company-islamabad',
    visual: 'software',
    locationLabel: 'D-12 Markaz · Islamabad, Pakistan',
    title: 'Best Software Company in Islamabad',
    metaTitle: 'Best Software Company in Islamabad, Pakistan | H&B | D-12 Markaz',
    metaDescription:
      'Looking for the best software company in Islamabad? H&B Software Solutions builds custom software, apps, and AI from Swiss Center, D-12 Markaz. Visit the office or WhatsApp a brief.',
    eyebrow: 'Software company · Islamabad',
    headline: 'Best software company in Islamabad',
    lead: 'H&B Software Solutions is a software company you can visit in Islamabad. Teams come to Office number 256, Swiss Center, D-12 Markaz for custom software, websites, mobile apps, and AI products they own after launch.',
    stats: [
      { value: 'D-12', label: 'Office you can visit' },
      { value: 'Onsite', label: 'Islamabad meetings' },
      { value: 'Owned', label: 'Code handed over' },
    ],
    benefits: [
      {
        title: 'A company, not a freelancer chain',
        detail: 'Design, engineering, and project follow-up sit in one Islamabad office, so the people who scope the work are the people who build it.',
      },
      {
        title: 'Proof you can open',
        detail: 'Published products include Moonlight, Lumora, ROXCLUB, Sangtrash, and Pyncode AI. You can review the case studies before you hire.',
      },
      {
        title: 'Scope that stays honest',
        detail: 'We start with the workflow that makes money or saves time, then add modules. You see a working release before the project grows.',
      },
      {
        title: 'Islamabad and beyond',
        detail: 'Local companies meet us in D-12 Markaz. The same team also delivers for Rawalpindi, the UAE, the US, the UK, the GCC, and Australia.',
      },
    ],
    features: [
      'Custom software and internal tools',
      'Websites and web applications',
      'iOS and Android apps, including Flutter',
      'AI agents, chatbots, and automation',
      'Ecommerce stores and CRM / ERP systems',
      'UI/UX design before engineering starts',
    ],
    deliverables: [
      'A written plan, timeline, and estimate',
      'Designs you can click through',
      'Production software and source handover',
      'Training for the people who will run it',
      'A path for the next release after launch',
    ],
    process: [
      { step: 'Meet', detail: 'Call, WhatsApp, or visit Swiss Center. We learn the business problem before we talk about tools.' },
      { step: 'Plan', detail: 'You get a clear first release: what ships, what waits, and what it costs.' },
      { step: 'Build', detail: 'Weekly progress you can see, with design and engineering in the same team.' },
      { step: 'Launch', detail: 'We go live, hand over the code, and stay available for the next version.' },
    ],
    technologies: ['React', 'Node.js', 'Flutter', 'Python', 'PostgreSQL', 'Firebase', 'AWS'],
    faqs: [
      {
        q: 'What makes a software company in Islamabad worth hiring?',
        a: 'Look for a real office, work you can review, a written scope, and ownership of the code. H&B meets clients at Swiss Center, D-12 Markaz, and publishes case studies for the products we have shipped.',
      },
      {
        q: 'Do you only work with large companies?',
        a: 'No. Startups, shops, and established firms in Islamabad and Rawalpindi hire us for a first product or for a system that replaces spreadsheets.',
      },
      {
        q: 'Can we meet in person before we start?',
        a: 'Yes. Office number 256, 2nd Floor, Swiss Center, D-12 Markaz, Islamabad. You can also start on WhatsApp at +92 343 9024736.',
      },
    ],
    ctaTitle: 'Compare us on a real project, not a slogan',
    ctaLead: 'Send the problem you want software to solve. We will reply with a practical first release.',
  },
  {
    id: 'best-mobile-isb',
    slug: 'best-mobile-app-company-islamabad',
    visual: 'mobile',
    locationLabel: 'D-12 Markaz · Islamabad, Pakistan',
    title: 'Best Mobile App Company in Islamabad',
    metaTitle: 'Best Mobile App Company in Islamabad, Pakistan | H&B',
    metaDescription:
      'Best mobile app company in Islamabad, Pakistan. H&B designs and builds iOS and Android apps with Flutter from Swiss Center, D-12 Markaz. See Lumora, Moonlight, and ROXCLUB.',
    eyebrow: 'Mobile app company · Islamabad',
    headline: 'Best mobile app company in Islamabad, Pakistan',
    lead: 'H&B builds iOS and Android apps in Islamabad for founders who need a store-ready product, not a prototype that stalls. Flutter is our usual path when one codebase should cover both stores.',
    stats: [
      { value: 'iOS', label: 'and Android' },
      { value: 'Flutter', label: 'One codebase' },
      { value: 'D-12', label: 'Islamabad office' },
    ],
    benefits: [
      {
        title: 'Apps people keep opening',
        detail: 'Lumora, Moonlight, and ROXCLUB show how we design a daily habit, not a pile of screens.',
      },
      {
        title: 'Design and build together',
        detail: 'UI/UX and engineering sit in the same team, so the app that ships matches the flows you approved.',
      },
      {
        title: 'A backend the app can trust',
        detail: 'Accounts, content, payments, and admin tools are part of the build when the product needs them.',
      },
      {
        title: 'A company you can visit in Pakistan',
        detail: 'Meet the team at Swiss Center, D-12 Markaz, Islamabad, or run the project remotely after the first call.',
      },
    ],
    features: [
      'Flutter apps for iOS and Android',
      'Product UX, prototypes, and store screenshots',
      'Voice, AI, and content features where the product needs them',
      'Admin panels for the team that runs the app',
      'Store listing support for App Store and Google Play',
      'Updates after the first release',
    ],
    deliverables: [
      'Clickable app flows before full build',
      'iOS and Android builds',
      'API and admin tools when required',
      'Store assets and a launch checklist',
      'Source code and a maintenance option',
    ],
    process: [
      { step: 'Idea', detail: 'We cut the first version to the screens users will actually open.' },
      { step: 'Design', detail: 'You review the app on a phone-sized prototype, not a slide deck.' },
      { step: 'Build', detail: 'Flutter, backend, and content tools move in the same sprint rhythm.' },
      { step: 'Ship', detail: 'We prepare store builds and stay on for the fixes that follow real users.' },
    ],
    technologies: ['Flutter', 'Firebase', 'Node.js', 'Swift', 'Kotlin', 'React Native'],
    faqs: [
      {
        q: 'Are you a mobile app company in Islamabad or an overseas reseller?',
        a: 'The office is in Islamabad: Office number 256, 2nd Floor, Swiss Center, D-12 Markaz. Design and development are run from there.',
      },
      {
        q: 'Can one app cover iOS and Android?',
        a: 'Yes. Lumora shipped on both stores from one Flutter codebase. We still use native work when a feature needs it.',
      },
      {
        q: 'How do I start?',
        a: 'WhatsApp +92 343 9024736 or email handbsoftwaresolutions@gmail.com with the app idea, who it is for, and whether you need iOS, Android, or both.',
      },
    ],
    ctaTitle: 'Planning an app in Islamabad?',
    ctaLead: 'Send the idea. We will tell you what belongs in version one and what can wait.',
  },
  {
    id: 'best-web-isb',
    slug: 'best-web-development-company-islamabad',
    visual: 'web',
    locationLabel: 'D-12 Markaz · Islamabad & Rawalpindi',
    title: 'Best Web Development Company in Islamabad',
    metaTitle: 'Best Web Development Company in Islamabad | H&B Software Solutions',
    metaDescription:
      'Best web development company in Islamabad for business websites, web apps, and online stores. H&B is at Swiss Center, D-12 Markaz, and also serves Rawalpindi.',
    eyebrow: 'Web development company · Islamabad',
    headline: 'Best web development company in Islamabad',
    lead: 'H&B designs and builds websites that bring inquiries: company sites, landing pages, web apps, and stores. The work is done from D-12 Markaz for businesses in Islamabad and Rawalpindi.',
    stats: [
      { value: 'SEO', label: 'Pages built to rank' },
      { value: 'Leads', label: 'Clear calls to action' },
      { value: 'Fast', label: 'Mobile-first builds' },
    ],
    benefits: [
      {
        title: 'A site that explains the business',
        detail: 'Headlines, services, and contact paths are written for the customer you want, not filled with placeholder blocks.',
      },
      {
        title: 'Search-ready structure',
        detail: 'Clean URLs, titles, local address details, and pages for the services people already search for.',
      },
      {
        title: 'Something your team can update',
        detail: 'Daily content should not need a developer. We set that up where the business will change prices, posts, or products.',
      },
      {
        title: 'Web apps when a brochure is not enough',
        detail: 'Dashboards, bookings, and customer portals are part of the same practice as marketing sites.',
      },
    ],
    features: [
      'Company and service websites',
      'Landing pages for Islamabad and Rawalpindi search',
      'Web applications and client portals',
      'Ecommerce, as with the Sangtrash store',
      'Speed, SSL, and analytics setup',
      'WhatsApp and contact forms that reach a real person',
    ],
    deliverables: [
      'Page map and copy structure',
      'Design of the key screens',
      'Live website on your domain',
      'Search and analytics baseline',
      'A short handover for your team',
    ],
    process: [
      { step: 'Message', detail: 'We agree what the site must make a visitor do: call, book, or buy.' },
      { step: 'Design', detail: 'You approve the pages before we build the rest of the site.' },
      { step: 'Build', detail: 'We develop, connect forms, and check the site on phones.' },
      { step: 'Publish', detail: 'Launch on your domain, with the office details and tracking in place.' },
    ],
    technologies: ['React', 'Next.js', 'WordPress', 'Node.js', 'Vercel', 'GA4'],
    faqs: [
      {
        q: 'What should I ask a web development company in Islamabad?',
        a: 'Ask who writes the pages, whether you can edit them later, how leads reach you, and whether the address and phone on the site match a real office. Ours is Swiss Center, D-12 Markaz.',
      },
      {
        q: 'Do you rebuild old websites?',
        a: 'Yes. We can keep the content that still ranks and replace the design, speed, and enquiry path.',
      },
      {
        q: 'Do you work with Rawalpindi companies too?',
        a: 'Yes. Many clients visit D-12 Markaz from Rawalpindi, or run the project on calls and WhatsApp.',
      },
    ],
    ctaTitle: 'Need a website that brings Islamabad customers?',
    ctaLead: 'Tell us the pages you need. We will suggest the smallest site that can start generating enquiries.',
  },
  {
    id: 'best-ai-isb',
    slug: 'best-ai-company-islamabad',
    visual: 'ai',
    locationLabel: 'D-12 Markaz · Islamabad, Pakistan',
    title: 'Best AI Company in Islamabad',
    metaTitle: 'Best AI Software Company in Islamabad | Agents & Automation | H&B',
    metaDescription:
      'AI software company in Islamabad for agents, chatbots, and products like Pyncode AI. H&B Software Solutions, Swiss Center, D-12 Markaz, builds AI you can put in front of customers.',
    eyebrow: 'AI company · Islamabad',
    headline: 'Best AI software company in Islamabad',
    lead: 'H&B builds AI that does a job: answer customers, book a table, draft a story, or search your own documents. Pyncode AI is one example, with voice and WhatsApp reservation agents plus an admin panel.',
    stats: [
      { value: 'Agents', label: 'That take action' },
      { value: 'WhatsApp', label: 'And web chat' },
      { value: 'D-12', label: 'Islamabad team' },
    ],
    benefits: [
      {
        title: 'One workflow first',
        detail: 'We pick a repetitive job with clear inputs and outputs, then automate that before adding a second one.',
      },
      {
        title: 'Your data, not a generic bot',
        detail: 'Answers can come from your menus, policies, or product docs, with a person taking over when the bot should stop.',
      },
      {
        title: 'A product, not a demo',
        detail: 'Pyncode AI includes the customer experience and the admin tools the operator needs after launch.',
      },
      {
        title: 'AI inside apps as well',
        detail: 'Moonlight and Lumora use AI inside mobile products. The same Islamabad team can add it to software you already have.',
      },
    ],
    features: [
      'AI agents for bookings, leads, and support',
      'WhatsApp and website chatbots',
      'Document search for internal teams',
      'AI features inside mobile apps',
      'Admin panels to review what the agent did',
      'Handoff to a person on your team',
    ],
    deliverables: [
      'A short list of workflows worth automating',
      'A working agent or chatbot on a pilot',
      'Connections to the tools you already use',
      'A simple way to see conversations and failures',
      'Training for the staff who supervise it',
    ],
    process: [
      { step: 'Pick', detail: 'We choose one task with enough volume to matter.' },
      { step: 'Ground', detail: 'The agent uses your content and stops when it is unsure.' },
      { step: 'Pilot', detail: 'A small group of real conversations shows what to fix.' },
      { step: 'Expand', detail: 'We add channels or tasks only after the first one holds up.' },
    ],
    technologies: ['OpenAI', 'Python', 'Node.js', 'WhatsApp API', 'Vector search', 'React'],
    faqs: [
      {
        q: 'Can a small Islamabad business use AI without a huge budget?',
        a: 'Yes, if the first release is one workflow. Booking questions, lead replies, and document lookup are common starting points.',
      },
      {
        q: 'Will the bot invent answers?',
        a: 'We limit it to your content and send unclear cases to a person. That is part of the design, not an extra.',
      },
      {
        q: 'Where is the team based?',
        a: 'H&B Software Solutions, Office number 256, 2nd Floor, Swiss Center, D-12 Markaz, Islamabad, Pakistan.',
      },
    ],
    ctaTitle: 'Have one task AI should take off your team?',
    ctaLead: 'Describe the task and where it happens today: WhatsApp, phone, email, or a spreadsheet.',
  },
  {
    id: 'best-ecom-isb',
    slug: 'best-ecommerce-company-islamabad',
    visual: 'ecommerce',
    locationLabel: 'D-12 Markaz · Islamabad, Pakistan',
    title: 'Best Ecommerce Company in Islamabad',
    metaTitle: 'Best Ecommerce Development Company in Islamabad | H&B',
    metaDescription:
      'Ecommerce company in Islamabad for online stores the owner can run. H&B built Sangtrash and works from Swiss Center, D-12 Markaz for Pakistan and overseas shoppers.',
    eyebrow: 'Ecommerce company · Islamabad',
    headline: 'Best ecommerce company in Islamabad',
    lead: 'H&B builds online stores for businesses that want orders without calling a developer for every product change. Sangtrash is a live example: a gemstone catalog the owner can run.',
    stats: [
      { value: 'Store', label: 'Owner can update' },
      { value: 'Pay', label: 'Checkout ready' },
      { value: 'D-12', label: 'Islamabad office' },
    ],
    benefits: [
      {
        title: 'A catalog that is easy to run',
        detail: 'Products, prices, and photos should be editable by the business, not locked inside code.',
      },
      {
        title: 'Checkout people finish',
        detail: 'We keep the path from product to payment short, on the phone as well as the desktop.',
      },
      {
        title: 'Local and overseas buyers',
        detail: 'Stores can serve Pakistan customers and international shoppers when shipping and currency need it.',
      },
      {
        title: 'A visit, not only a chat thread',
        detail: 'Islamabad and Rawalpindi owners can review the store with us at Swiss Center, D-12 Markaz.',
      },
    ],
    features: [
      'Custom stores and Shopify or WooCommerce builds',
      'Product pages, filters, and collections',
      'Cart, checkout, and payment setup',
      'Order and inventory screens for the owner',
      'Search-friendly product URLs',
      'A launch checklist for the first campaign',
    ],
    deliverables: [
      'Store structure and page designs',
      'A live shop on your domain',
      'Payment and shipping setup',
      'Training so daily edits do not need us',
      'Notes for the first marketing push',
    ],
    process: [
      { step: 'Catalog', detail: 'We learn how many products you have and how orders are fulfilled.' },
      { step: 'Design', detail: 'Home, collection, and product pages are approved on a phone layout.' },
      { step: 'Connect', detail: 'Payments, shipping, and the admin your staff will use.' },
      { step: 'Open', detail: 'We test an order, then launch and watch the first sales with you.' },
    ],
    technologies: ['Shopify', 'WooCommerce', 'Next.js', 'Stripe', 'PayFast', 'GA4'],
    faqs: [
      {
        q: 'Should my Islamabad store be custom or on Shopify?',
        a: 'If you need a catalog, checkout, and simple marketing, a platform is usually faster. We build custom when the buying process does not fit a theme.',
      },
      {
        q: 'Can you move an existing shop?',
        a: 'Yes. We plan products, customers, and old links so the move does not throw away the traffic you already have.',
      },
      {
        q: 'Do you have a store we can look at?',
        a: 'Yes. The Sangtrash case study shows an ecommerce build from this team. It is linked on this page.',
      },
    ],
    ctaTitle: 'Opening an online store from Islamabad?',
    ctaLead: 'Tell us what you sell and how orders are packed. We will recommend the store setup.',
  },
  {
    id: 'software-rwp',
    slug: 'software-company-rawalpindi',
    visual: 'software',
    locationLabel: 'Rawalpindi · Meet us in D-12 Markaz',
    title: 'Software Company for Rawalpindi',
    metaTitle: 'Software Company in Rawalpindi | Visit D-12 Markaz, Islamabad | H&B',
    metaDescription:
      'Software company for Rawalpindi businesses. Meet H&B at Swiss Center, D-12 Markaz, Islamabad for websites, mobile apps, ecommerce, CRM, and AI.',
    eyebrow: 'Software company · Rawalpindi',
    headline: 'Software company for Rawalpindi businesses',
    lead: 'Rawalpindi companies hire H&B for websites, apps, stores, and internal software. The office is a short visit away at Swiss Center, D-12 Markaz, Islamabad, and projects also run fully on calls.',
    stats: [
      { value: 'RWP', label: 'Clients welcome' },
      { value: 'D-12', label: 'Nearby office' },
      { value: 'Remote', label: 'Or onsite kickoff' },
    ],
    benefits: [
      {
        title: 'Close enough to meet',
        detail: 'Bahria Town, DHA, PWD, Saddar, and the rest of Rawalpindi can sit with the team in D-12 instead of managing an overseas vendor.',
      },
      {
        title: 'The same services as Islamabad',
        detail: 'Websites, mobile apps, ecommerce, CRM and ERP, AI automation, and construction software.',
      },
      {
        title: 'Urdu and English projects',
        detail: 'We write the product in the language your customers use, including bilingual sites and apps.',
      },
      {
        title: 'A quote without a long chase',
        detail: 'WhatsApp +92 343 9024736 or email handbsoftwaresolutions@gmail.com with what you need built.',
      },
    ],
    features: [
      'Business websites for Rawalpindi companies',
      'Android and iOS apps',
      'Online stores and booking systems',
      'CRM, ERP, and internal dashboards',
      'AI chat and WhatsApp automation',
      'Onsite kickoff at D-12 Markaz',
    ],
    deliverables: [
      'A visit or a video call to scope the work',
      'A written first release',
      'Design and working software',
      'Training for your Rawalpindi team',
      'Support after go-live',
    ],
    process: [
      { step: 'Reach', detail: 'Message us or book a time at Swiss Center.' },
      { step: 'Scope', detail: 'We write what the first version includes for your Rawalpindi operation.' },
      { step: 'Deliver', detail: 'You review working software, not only status emails.' },
      { step: 'Handover', detail: 'Your team can run it, with us available for the next change.' },
    ],
    technologies: ['React', 'Flutter', 'Node.js', 'WordPress', 'PostgreSQL', 'WhatsApp API'],
    faqs: [
      {
        q: 'Do you have an office in Rawalpindi?',
        a: 'The office is in Islamabad, at Office number 256, 2nd Floor, Swiss Center, D-12 Markaz. Rawalpindi clients visit there or work remotely.',
      },
      {
        q: 'Which Rawalpindi areas do you work with?',
        a: 'Bahria Town, DHA, PWD, Saddar, and other Rawalpindi businesses. Location is not a limit once the project starts.',
      },
      {
        q: 'What should I send for a quote?',
        a: 'What the software must do, who will use it, and any example you like. A short voice note on WhatsApp is enough to start.',
      },
    ],
    ctaTitle: 'Rawalpindi company, Islamabad software team',
    ctaLead: 'Tell us the system you want. We will suggest a first version you can launch.',
  },
  {
    id: 'uiux-isb',
    slug: 'ui-ux-design-company-islamabad',
    visual: 'web',
    locationLabel: 'D-12 Markaz · Islamabad',
    title: 'UI/UX Design Company in Islamabad',
    metaTitle: 'UI/UX Design Company in Islamabad | Product Design | H&B',
    metaDescription:
      'UI/UX design company in Islamabad for apps and websites. H&B designs product screens at Swiss Center, D-12 Markaz, then builds them in the same team.',
    eyebrow: 'UI/UX · Islamabad',
    headline: 'UI/UX design company in Islamabad',
    lead: 'H&B designs the screens people actually use: app flows, websites, and dashboards. Designers and developers share the D-12 Markaz office, so the file does not die in a handoff.',
    stats: [
      { value: 'UX', label: 'Before code' },
      { value: 'UI', label: 'Phone and desktop' },
      { value: 'Build', label: 'Same team ships it' },
    ],
    benefits: [
      {
        title: 'Flows, not only pretty frames',
        detail: 'We map the task first: book, buy, listen, or train. Visual design follows that path.',
      },
      {
        title: 'Seen in our case studies',
        detail: 'Lumora, Moonlight, ROXCLUB, Sangtrash, and Pyncode AI each started as a designed product, not a theme.',
      },
      {
        title: 'Design you can build',
        detail: 'Screens are prepared for engineering. If you want, the same Islamabad team writes the code.',
      },
      {
        title: 'Senior and growing design capacity',
        detail: 'The studio hires UI/UX designers in D-12 Markaz and keeps product design inside client work.',
      },
    ],
    features: [
      'App UX for iOS and Android',
      'Website and landing page design',
      'Dashboards and admin UI',
      'Design systems for ongoing products',
      'Clickable prototypes for approval',
      'Handoff into Flutter, React, or your team',
    ],
    deliverables: [
      'User flows for the main tasks',
      'High-fidelity screens',
      'A prototype you can click',
      'Notes for development',
      'Optional build by the same team',
    ],
    process: [
      { step: 'Tasks', detail: 'We list what a user must finish in the first version.' },
      { step: 'Wire', detail: 'Structure comes before color, so the path is obvious.' },
      { step: 'Visual', detail: 'You review a polished UI on the real screen size.' },
      { step: 'Ship', detail: 'We build it here, or hand a clean file to your developers.' },
    ],
    technologies: ['Figma', 'Flutter', 'React', 'Design systems', 'Prototypes'],
    faqs: [
      {
        q: 'Can you only design, without development?',
        a: 'Yes. Many projects start with UX and UI. Development can stay with us or move to your team.',
      },
      {
        q: 'Do you design in Figma?',
        a: 'Yes. ROXCLUB, for example, was designed in Figma and then built by this team.',
      },
      {
        q: 'Where do design reviews happen?',
        a: 'At Office number 256, Swiss Center, D-12 Markaz, or on a call if you are outside Islamabad.',
      },
    ],
    ctaTitle: 'Need product design in Islamabad?',
    ctaLead: 'Share the app or site. We will propose the screens that belong in the first version.',
  },
  {
    id: 'flutter-isb',
    slug: 'flutter-app-development-islamabad',
    visual: 'mobile',
    locationLabel: 'D-12 Markaz · Islamabad, Pakistan',
    title: 'Flutter App Development in Islamabad',
    metaTitle: 'Flutter App Development Company in Islamabad | iOS & Android | H&B',
    metaDescription:
      'Flutter app development in Islamabad for iOS and Android. H&B Software Solutions at Swiss Center, D-12 Markaz built Lumora with Flutter and ships store-ready apps.',
    eyebrow: 'Flutter · Islamabad',
    headline: 'Flutter app development company in Islamabad',
    lead: 'H&B uses Flutter when an Islamabad product should reach iPhone and Android without two separate codebases. Lumora is a Flutter app we designed and built for both stores.',
    stats: [
      { value: '1', label: 'Flutter codebase' },
      { value: '2', label: 'Stores, iOS and Android' },
      { value: 'D-12', label: 'Islamabad engineers' },
    ],
    benefits: [
      {
        title: 'Both stores from one build',
        detail: 'Shared UI and logic keep the apps in step, with native pieces only where the phone requires them.',
      },
      {
        title: 'A team that already ships Flutter',
        detail: 'Lumora went from design to a store launch on Flutter. We also hire Flutter developers at the D-12 office.',
      },
      {
        title: 'Product design included',
        detail: 'Screens are designed for the app, then implemented. You are not bridging two vendors.',
      },
      {
        title: 'Care after the store release',
        detail: 'OS updates and the next feature set can stay with the same team.',
      },
    ],
    features: [
      'Flutter apps for iOS and Android',
      'Firebase or custom backends',
      'Accounts, media, and payments',
      'Admin tools for content and users',
      'Store builds and release support',
      'Maintenance after launch',
    ],
    deliverables: [
      'Flutter architecture for version one',
      'Designed screens and a working app',
      'Test builds on both platforms',
      'Store submission support',
      'Source code your company owns',
    ],
    process: [
      { step: 'Fit', detail: 'We confirm Flutter is the right choice for the product.' },
      { step: 'Design', detail: 'Shared components keep iOS and Android consistent.' },
      { step: 'Develop', detail: 'Features land in testable builds on real phones.' },
      { step: 'Release', detail: 'We prepare store listings and the first update plan.' },
    ],
    technologies: ['Flutter', 'Dart', 'Firebase', 'Node.js', 'App Store', 'Google Play'],
    faqs: [
      {
        q: 'Why Flutter instead of two native apps?',
        a: 'When the product is the same on both phones, one Flutter codebase is faster to build and easier to keep updated. We say so when native is the better fit.',
      },
      {
        q: 'Have you launched a Flutter app?',
        a: 'Yes. Lumora is a Flutter app for iOS and Android, designed and built by H&B. The case study is linked on this page.',
      },
      {
        q: 'Can our own developer join the project?',
        a: 'Yes. We can pair with your team or hand over a codebase that a Flutter developer can continue.',
      },
    ],
    ctaTitle: 'Want a Flutter app built in Islamabad?',
    ctaLead: 'Describe the app and the stores you need. We will outline the first Flutter release.',
  },
  {
    id: 'saas-isb',
    slug: 'saas-development-company-islamabad',
    visual: 'software',
    locationLabel: 'D-12 Markaz · Islamabad, Pakistan',
    title: 'SaaS Development Company in Islamabad',
    metaTitle: 'SaaS Development Company in Islamabad | H&B Software Solutions',
    metaDescription:
      'SaaS development company in Islamabad. H&B builds multi-tenant products, admin panels, and billing-ready web apps from Swiss Center, D-12 Markaz.',
    eyebrow: 'SaaS company · Islamabad',
    headline: 'SaaS development company in Islamabad',
    lead: 'H&B builds software products other businesses log into: accounts, roles, billing-ready plans, and an admin side for the operator. Pyncode AI is one shape of that work, with a customer site plus restaurant and super-admin panels.',
    stats: [
      { value: 'SaaS', label: 'Product teams' },
      { value: 'Admin', label: 'Operator tools' },
      { value: 'D-12', label: 'Islamabad build' },
    ],
    benefits: [
      {
        title: 'A first version customers can pay for',
        detail: 'We ship the core workflow, accounts, and a way to manage customers before extra modules.',
      },
      {
        title: 'Separate admin and customer views',
        detail: 'Operators need controls the end user should never see. We design both.',
      },
      {
        title: 'Room to add tenants',
        detail: 'The data model can grow from one customer to many without a rewrite of the first release.',
      },
      {
        title: 'Built where you can visit the team',
        detail: 'Product reviews happen at Swiss Center, D-12 Markaz, or on a working demo link.',
      },
    ],
    features: [
      'Multi-user SaaS web apps',
      'Role-based admin panels',
      'Customer dashboards',
      'API access for integrations',
      'Subscription-ready account structure',
      'Deployment and handover',
    ],
    deliverables: [
      'Product scope for version one',
      'UX for customer and admin',
      'A deployed web application',
      'Documentation for your team',
      'A backlog for version two',
    ],
    process: [
      { step: 'Core', detail: 'We name the one job the product must do for a paying customer.' },
      { step: 'Model', detail: 'Accounts, roles, and data are designed before the UI spreads.' },
      { step: 'Demo', detail: 'You click through a hosted build, not a static mock alone.' },
      { step: 'Launch', detail: 'The first customers get a stable release and you keep the code.' },
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Python', 'AWS', 'Stripe'],
    faqs: [
      {
        q: 'Can you build a SaaS if we only have an idea?',
        a: 'Yes. We turn the idea into a small first product: who logs in, what they do, and how you administer it.',
      },
      {
        q: 'Do you include payments?',
        a: 'We can structure plans and connect a payment provider when charging is part of version one. If you are still validating demand, we can launch accounts first.',
      },
      {
        q: 'Who owns the product?',
        a: 'You do. Custom SaaS work includes source handover under the project agreement.',
      },
    ],
    ctaTitle: 'Building a SaaS from Islamabad?',
    ctaLead: 'Tell us the user and the job they hire the product to do. We will sketch version one.',
  },
]

export function getLandingServiceBySlug(slug: string): LandingService | undefined {
  return LANDING_SERVICES.find((s) => s.slug === slug)
}
