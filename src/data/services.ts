export type ServiceAccent = 'blue' | 'purple' | 'neutral'
export type ServiceSpan = 'large' | 'tall' | 'wide' | 'normal'

export type Service = {
  id: string
  slug: string
  title: string
  shortDescription: string
  description: string
  features: string[]
  deliverables: string[]
  process: { step: string; detail: string }[]
  technologies: string[]
  span: ServiceSpan
  accent: ServiceAccent
}

export const SERVICES: Service[] = [
  {
    id: 'saas',
    slug: 'ai-full-stack-saas',
    title: 'AI Full-Stack SaaS',
    shortDescription:
      'End-to-end product engineering, from architecture to deployment, built to scale globally.',
    description:
      'We design and build production-ready SaaS platforms with AI at the core. From MVP to enterprise scale, our teams handle architecture, development, DevOps, and ongoing optimization so you can launch faster and grow with confidence.',
    features: [
      'Multi-tenant SaaS architecture',
      'AI-powered product features & APIs',
      'Subscription billing & user management',
      'Cloud-native deployment & auto-scaling',
      'Analytics dashboards & admin panels',
      'Security, compliance & performance tuning',
    ],
    deliverables: [
      'Technical architecture document',
      'Full-stack web application',
      'Admin & customer portals',
      'CI/CD pipeline & cloud deployment',
      'Documentation & handover support',
    ],
    process: [
      { step: 'Discovery', detail: 'Goals, users, tech stack & roadmap alignment' },
      { step: 'Architecture', detail: 'System design, database schema & API planning' },
      { step: 'Build', detail: 'Agile sprints with weekly demos & feedback' },
      { step: 'Launch', detail: 'Deployment, monitoring & post-launch support' },
    ],
    technologies: ['React', 'Node.js', 'Python', 'PostgreSQL', 'AWS', 'Docker', 'OpenAI'],
    span: 'large',
    accent: 'blue',
  },
  {
    id: 'agents',
    slug: 'ai-agents',
    title: 'AI Agents',
    shortDescription:
      'Autonomous workflows that handle support, ops, and decision-making 24/7.',
    description:
      'Deploy intelligent AI agents that automate repetitive work, answer customer queries, process documents, and execute multi-step workflows. We build agents tailored to your business rules, tools, and data sources.',
    features: [
      'Custom AI agent design & orchestration',
      'CRM, ERP & tool integrations',
      'Multi-channel deployment (web, WhatsApp, email)',
      'Human-in-the-loop escalation',
      'Performance monitoring & fine-tuning',
      'Secure access to internal knowledge',
    ],
    deliverables: [
      'Agent workflow blueprint',
      'Trained & configured AI agents',
      'Integration with your existing tools',
      'Testing & quality assurance report',
      'Operations playbook',
    ],
    process: [
      { step: 'Audit', detail: 'Map workflows, pain points & automation opportunities' },
      { step: 'Design', detail: 'Agent roles, triggers, tools & guardrails' },
      { step: 'Train', detail: 'Prompt engineering, testing & refinement' },
      { step: 'Deploy', detail: 'Production rollout with monitoring' },
    ],
    technologies: ['OpenAI', 'LangChain', 'Python', 'FastAPI', 'Vector DB', 'Zapier', 'n8n'],
    span: 'tall',
    accent: 'purple',
  },
  {
    id: 'rag',
    slug: 'rag-pipelines',
    title: 'RAG Pipelines',
    shortDescription:
      'Custom knowledge bases with retrieval-augmented generation for your domain data.',
    description:
      'Turn your documents, manuals, and internal data into an intelligent knowledge system. Our RAG pipelines deliver accurate, context-aware answers grounded in your proprietary content.',
    features: [
      'Document ingestion & chunking pipelines',
      'Vector database setup & optimization',
      'Hybrid search (semantic + keyword)',
      'Citation & source traceability',
      'Role-based access control',
      'Continuous re-indexing & updates',
    ],
    deliverables: [
      'RAG architecture design',
      'Ingestion pipeline for your data sources',
      'Search & chat interface',
      'Evaluation benchmarks & accuracy report',
      'Maintenance & update guide',
    ],
    process: [
      { step: 'Data audit', detail: 'Inventory sources, formats & access requirements' },
      { step: 'Pipeline build', detail: 'Embed, index & retrieval configuration' },
      { step: 'Validate', detail: 'Accuracy testing against real queries' },
      { step: 'Integrate', detail: 'Connect to apps, agents or internal tools' },
    ],
    technologies: ['Pinecone', 'Weaviate', 'OpenAI', 'LangChain', 'Python', 'PDF/OCR tools'],
    span: 'normal',
    accent: 'blue',
  },
  {
    id: 'web',
    slug: 'web-development',
    title: 'Web Development',
    shortDescription: 'Website development for business across Islamabad, Dubai, UAE, Qatar, Saudi & USA.',
    description:
      'We build modern websites that load fast, rank well, and convert visitors into customers—website development for business in Islamabad, Dubai, UAE, Qatar, Saudi Arabia, and the USA. From corporate sites to complex web applications, every project is engineered for performance and growth.',
    features: [
      'Responsive, mobile-first design',
      'SEO & Core Web Vitals optimization',
      'CMS integration (WordPress, headless CMS)',
      'E-commerce & payment gateways',
      'Analytics & conversion tracking',
      'Security hardening & SSL',
    ],
    deliverables: [
      'UI/UX design mockups',
      'Fully responsive website',
      'CMS setup & content migration',
      'SEO configuration',
      'Launch support & training',
    ],
    process: [
      { step: 'Plan', detail: 'Sitemap, content strategy & design direction' },
      { step: 'Design', detail: 'Wireframes, visuals & approval cycles' },
      { step: 'Develop', detail: 'Frontend, backend & integrations' },
      { step: 'Launch', detail: 'Testing, deployment & go-live' },
    ],
    technologies: ['React', 'Next.js', 'WordPress', 'Tailwind CSS', 'Node.js', 'Vercel'],
    span: 'normal',
    accent: 'neutral',
  },
  {
    id: 'mobile',
    slug: 'app-development',
    title: 'App Development',
    shortDescription: 'Native & cross-platform mobile apps.',
    description:
      'From concept to App Store, we build mobile applications that users love. Native iOS/Android or cross-platform React Native solutions tailored to your product goals and budget.',
    features: [
      'iOS & Android native development',
      'Cross-platform with React Native',
      'Push notifications & offline mode',
      'API integration & real-time features',
      'App Store & Play Store submission',
      'Analytics & crash reporting',
    ],
    deliverables: [
      'App wireframes & UI design',
      'Production mobile application',
      'Backend API (if required)',
      'Store listing assets & submission',
      'Post-launch update support',
    ],
    process: [
      { step: 'Define', detail: 'Features, platforms & user journeys' },
      { step: 'Prototype', detail: 'Interactive mockups & validation' },
      { step: 'Build', detail: 'Development sprints with test builds' },
      { step: 'Ship', detail: 'Store review, launch & monitoring' },
    ],
    technologies: ['React Native', 'Swift', 'Kotlin', 'Firebase', 'REST/GraphQL APIs'],
    span: 'normal',
    accent: 'neutral',
  },
  {
    id: 'chatbot',
    slug: 'chatbots',
    title: 'Chatbots',
    shortDescription: 'Intelligent conversational AI for leads & support.',
    description:
      'Deploy smart chatbots on your website, WhatsApp, or social channels to capture leads, answer FAQs, and support customers around the clock without adding headcount.',
    features: [
      'Website & WhatsApp chatbots',
      'Lead qualification & CRM sync',
      'FAQ automation & ticket routing',
      'Multi-language support',
      'Live agent handoff',
      'Conversation analytics',
    ],
    deliverables: [
      'Conversation flow design',
      'Trained chatbot deployment',
      'Channel integrations (web, WhatsApp, etc.)',
      'Admin dashboard for monitoring',
      'Training data & update guide',
    ],
    process: [
      { step: 'Script', detail: 'Conversation flows & intent mapping' },
      { step: 'Build', detail: 'Bot development & channel setup' },
      { step: 'Test', detail: 'Scenario testing & edge case handling' },
      { step: 'Go live', detail: 'Deployment, monitoring & optimization' },
    ],
    technologies: ['Dialogflow', 'OpenAI', 'WhatsApp API', 'React', 'Node.js', 'HubSpot'],
    span: 'wide',
    accent: 'purple',
  },
  {
    id: 'digital',
    slug: 'digital-transformation',
    title: 'Digital Transformation',
    shortDescription:
      'Modernize legacy systems with cloud, integration & automation.',
    description:
      'We help businesses move from outdated processes to modern, automated, cloud-based operations. Strategy, technology selection, migration, and change management delivered end to end.',
    features: [
      'Legacy system modernization',
      'Cloud migration (AWS, Azure, GCP)',
      'Process automation & workflow design',
      'System integration & API development',
      'Data migration & validation',
      'Team training & change management',
    ],
    deliverables: [
      'Digital transformation roadmap',
      'Modernized systems & integrations',
      'Automation workflows',
      'Migration documentation',
      'Staff training sessions',
    ],
    process: [
      { step: 'Assess', detail: 'Current state audit & gap analysis' },
      { step: 'Strategy', detail: 'Roadmap, priorities & ROI planning' },
      { step: 'Execute', detail: 'Phased implementation & testing' },
      { step: 'Optimize', detail: 'Monitoring, refinement & scaling' },
    ],
    technologies: ['AWS', 'Azure', 'Power Automate', 'APIs', 'Microservices', 'Kubernetes'],
    span: 'normal',
    accent: 'neutral',
  },
  {
    id: 'uiux',
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    shortDescription: 'Premium interfaces that convert.',
    description:
      'User-centered design that balances aesthetics with usability. We create wireframes, prototypes, and production-ready design systems that make your product intuitive and memorable.',
    features: [
      'User research & persona development',
      'Wireframing & interactive prototypes',
      'Visual design & design systems',
      'Usability testing & iteration',
      'Mobile & web responsive layouts',
      'Developer-ready Figma handoff',
    ],
    deliverables: [
      'Research summary & user personas',
      'Wireframes & clickable prototype',
      'High-fidelity UI designs',
      'Design system & component library',
      'Figma files with dev specs',
    ],
    process: [
      { step: 'Research', detail: 'Users, competitors & requirements' },
      { step: 'Structure', detail: 'Information architecture & wireframes' },
      { step: 'Design', detail: 'Visual UI & interaction design' },
      { step: 'Validate', detail: 'Testing, feedback & final handoff' },
    ],
    technologies: ['Figma', 'Adobe XD', 'Prototyping', 'Design Systems', 'Accessibility WCAG'],
    span: 'normal',
    accent: 'blue',
  },
  {
    id: 'staff',
    slug: 'staff-augmentation',
    title: 'Staff Augmentation',
    shortDescription: 'Extend your team with vetted engineers & designers.',
    description:
      'Scale your team quickly with skilled developers, designers, QA engineers, and AI specialists who integrate seamlessly into your workflow and deliver from day one.',
    features: [
      'Pre-vetted developers & designers',
      'Flexible engagement (part-time to full-time)',
      'Dedicated or shared resources',
      'Agile integration with your team',
      'Regular performance reviews',
      'Easy scale-up or scale-down',
    ],
    deliverables: [
      'Candidate shortlist within 48 hours',
      'Onboarded team member(s)',
      'Weekly progress reports',
      'Replacement guarantee',
      'Contract & compliance handled',
    ],
    process: [
      { step: 'Brief', detail: 'Skills, experience & team fit requirements' },
      { step: 'Match', detail: 'Shortlist & interview coordination' },
      { step: 'Onboard', detail: 'Integration into your tools & processes' },
      { step: 'Support', detail: 'Ongoing management & performance checks' },
    ],
    technologies: ['Full-Stack', 'Mobile', 'AI/ML', 'DevOps', 'QA', 'UI/UX'],
    span: 'normal',
    accent: 'neutral',
  },
  {
    id: 'construction',
    slug: 'construction-tech',
    title: 'Construction Tech',
    shortDescription:
      'Estimation, BOQ & material takeoff for contractors worldwide.',
    description:
      'Professional construction estimation and quantity surveying for contractors, builders, developers, and project owners. Accurate BOQs, material takeoffs, and cost estimates you can trust.',
    features: [
      'Construction cost estimation',
      'Bill of Quantities (BOQ) preparation',
      'Material takeoff from drawings',
      'Tender & bid support',
      'Trade-wise quantity breakdowns',
      'Budget analysis & cost review',
    ],
    deliverables: [
      'Detailed cost estimate report',
      'Trade-wise BOQ document',
      'Material quantity schedules',
      'Excel/PDF formatted outputs',
      'Revision support during tender',
    ],
    process: [
      { step: 'Drawings', detail: 'Receive plans, specs & scope documents' },
      { step: 'Takeoff', detail: 'Quantity measurement from blueprints' },
      { step: 'Estimate', detail: 'Cost calculation & BOQ preparation' },
      { step: 'Review', detail: 'QA check & client revision cycle' },
    ],
    technologies: ['Bluebeam', 'Planswift', 'Excel', 'AutoCAD review', 'Cost databases'],
    span: 'wide',
    accent: 'purple',
  },
]

export function getServiceBySlug(slug: string | undefined): Service | undefined {
  return SERVICES.find((s) => s.slug === slug)
}

export function getServiceById(id: string): Service | undefined {
  return SERVICES.find((s) => s.id === id)
}
