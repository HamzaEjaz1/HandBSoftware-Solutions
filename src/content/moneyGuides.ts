export type MoneyGuide = {
  path: string
  title: string
  description: string
  h1: string
  sections: { heading: string; body: string }[]
  faqs: { q: string; a: string }[]
  related: { to: string; label: string }[]
  studies: { to: string; label: string }[]
}

const apps = [
  { to: '/case-studies/moonlight', label: 'Moonlight manifestation app' },
  { to: '/case-studies/lumora', label: 'Lumora sleep and mindfulness app' },
  { to: '/case-studies/roxclub', label: 'ROXCLUB fitness app' },
]

const web = [
  { to: '/case-studies/sangtrash', label: 'Sangtrash gemstone store' },
  { to: '/case-studies/pyncode-ai', label: 'Pyncode AI reservation site' },
]

export const MONEY_GUIDES: MoneyGuide[] = [
  {
    path: '/',
    title: 'Software Company in Islamabad | H&B',
    description:
      'H&B Software Solutions is a software company in Islamabad. We build websites, mobile apps, and AI products from D-12 Markaz. Get a free quote in 24 hours.',
    h1: 'Software company in Islamabad for websites, apps, and AI',
    sections: [
      {
        heading: 'What a software company in Islamabad should hand you',
        body: 'A software company in Islamabad is useful when the work ends in something your team can run. H&B Software Solutions, the studio of H and B Software Solutions Private Limited, builds business websites, mobile apps, AI agents, SaaS products, and construction software from Office 256, 2nd Floor, Swiss Center, D-12 Markaz.\n\nClients in Islamabad and Rawalpindi can meet at the office. Teams in the UAE, the United States, the United Kingdom, and Australia get the same engineers remotely. The first conversation is about the job the software has to do: take an inquiry, book a table, sell a product, or replace a spreadsheet.',
      },
      {
        heading: 'How the work runs',
        body: 'We start with a short brief: who uses it, what they do today, and what “done” looks like for a first release. Then we sketch the screens that carry that job, agree the slice we will build first, and show working software on a regular cadence. You see the product, not a status report full of percentages.\n\nIslamabad meetings happen at Swiss Center when a local team wants a workshop. Remote clients get a written plan, a shared board, and calls placed in their working hours. Handover includes the repository, the admin path, and a walkthrough so your staff can publish, reply, and operate without calling us for every change.',
      },
      {
        heading: 'Tech stack',
        body: 'Marketing sites and product interfaces are usually React or Next.js. Mobile apps are Flutter when one codebase should ship to iOS and Android, and React Native when the product should share more of a web codebase. APIs and admin tools are Node.js or Python. Hosting and file storage sit on AWS when the product needs a proper operations setup.\n\nThe stack follows the product. A gemstone store does not need the same shape as a reservation agent or an estimation tool. We name the stack in the quote so you know what you will own.',
      },
      {
        heading: 'What affects the cost',
        body: 'We do not publish a price list. The quote moves with the number of roles, the screens in the first release, whether you need iOS and Android or the web only, and how many outside systems must connect. Design depth, content readiness, store review, and the amount of admin your team needs also change the work.\n\nA landing page that explains one offer is a smaller job than a SaaS product with accounts, billing, and an admin panel. Send the brief and we reply with a scope and the next step. Get a free quote in 24 hours.',
      },
    ],
    faqs: [
      {
        q: 'Where is the office?',
        a: 'Office 256, 2nd Floor, Swiss Center, D-12 Markaz, Islamabad 44000, Pakistan. Rawalpindi teams visit the same office.',
      },
      {
        q: 'What do you actually sell?',
        a: 'Business websites, mobile apps, AI agents, SaaS products, and construction software such as estimates and bills of quantities.',
      },
      {
        q: 'Do you work outside Pakistan?',
        a: 'Yes. The same studio delivers remotely for the UAE, USA, UK, and Australia, with calls set to your hours.',
      },
      {
        q: 'How fast do you reply?',
        a: 'Send the form, WhatsApp +923439024736, or book a call. We reply with the next step within 24 hours.',
      },
      {
        q: 'Will you put a price on the website?',
        a: 'No. Cost depends on scope. The quote is written after we understand the product.',
      },
      {
        q: 'Can we meet in person?',
        a: 'Islamabad and Rawalpindi clients can meet at Swiss Center, D-12 Markaz. Everyone else works with us by video.',
      },
    ],
    related: [
      { to: '/services/web-development-islamabad', label: 'Website development company Islamabad' },
      { to: '/services/mobile-app-development-islamabad', label: 'Mobile app development company Islamabad' },
    ],
    studies: web,
  },
  {
    path: '/services/web-development-islamabad',
    title: 'Website Development Company Islamabad | H&B',
    description:
      'Website development company Islamabad teams use for sites that explain the offer and send the inquiry. Based in D-12 Markaz. Get a free quote in 24 hours.',
    h1: 'Website development company Islamabad',
    sections: [
      {
        heading: 'How the work runs',
        body: 'A website development company Islamabad businesses hire should start from the inquiry, not from a theme. We write the pages a buyer needs: what you sell, who it is for, proof, and a contact path that reaches a person on WhatsApp or email. The first release is the set of pages that can go live and be measured.\n\nWork is planned at Office 256, Swiss Center, D-12 Markaz, or on a call if you are in Rawalpindi and would rather not cross town. You review the page map before design, then the design before build. Content you already have is placed properly. Missing sentences are flagged instead of filled with placeholder claims.',
      },
      {
        heading: 'Tech stack',
        body: 'Public sites are built with React or Next.js when you need speed, a clear content structure, and room to grow into a web app. Node.js covers forms, simple accounts, and integrations. If the site must talk to an existing system, we connect that system rather than rebuilding it for the sake of a new stack.\n\nPython is used when the site needs a data task, such as a catalog import or a reporting job, that does not belong in the page itself. AWS is used when you need hosting you can hand to another team later. The choice is written into the quote.',
      },
      {
        heading: 'What affects the cost',
        body: 'Page count, languages, product catalogs, user accounts, and booking flows change the size of the job. A five-page company site is not the same project as a store with an admin portal. Photography, copy, and how ready your offers are also change the schedule, because a site cannot explain a service that is still being decided.\n\nIntegrations, such as a payment provider or a CRM, add work only when they are in the first release. We will not invent a fee table. Tell us the pages and the action you want from a visitor, and we send the scope. Get a free quote in 24 hours.',
      },
      {
        heading: 'What Islamabad buyers should see on the site',
        body: 'Local buyers look for a real address, a phone number, and a service they recognise. We put the office line and the offer on the page without turning the whole site into a list of neighbourhoods. Rawalpindi clients get the same site, with a visit path to D-12 Markaz when a meeting helps.\n\nSearch structure is part of the build: one title, one H1, a description that says what the page is, and internal links to the next service or a case study. Sangtrash shows a store the owner can run. Pyncode AI shows a product site built to collect a lead.',
      },
    ],
    faqs: [
      {
        q: 'Do you only design, or do you build the site too?',
        a: 'We design and build it, then hand over a site your team can update within the admin path we agreed.',
      },
      {
        q: 'Can you meet us in Islamabad?',
        a: 'Yes. The studio is at Office 256, 2nd Floor, Swiss Center, D-12 Markaz.',
      },
      {
        q: 'Will the site be a template with our logo swapped in?',
        a: 'No. The page map follows what you sell and how a customer should enquire.',
      },
      {
        q: 'Can the same team build the mobile app later?',
        a: 'Yes. Website work can lead into Flutter or React Native when the product needs an app.',
      },
      {
        q: 'How do we get a number?',
        a: 'There is no public price. WhatsApp +923439024736 or use the contact form. We reply within 24 hours.',
      },
      {
        q: 'Do you write the words?',
        a: 'We structure the pages and edit with you. We do not invent claims, reviews, or results.',
      },
    ],
    related: [
      { to: '/services/ecommerce-development-islamabad', label: 'Ecommerce website development Islamabad' },
      { to: '/services/ui-ux-design-company-islamabad', label: 'UI UX design agency Islamabad' },
    ],
    studies: web,
  },
  {
    path: '/services/mobile-app-development-islamabad',
    title: 'Mobile App Development Company Islamabad | H&B',
    description:
      'Mobile app development company Islamabad founders use for iOS and Android, often from one Flutter build. Studio in D-12. Get a free quote in 24 hours.',
    h1: 'Mobile app development company Islamabad',
    sections: [
      {
        heading: 'How the work runs',
        body: 'A mobile app development company Islamabad teams can visit should narrow the first version before anyone opens a design file. We pick the loop a person will repeat: a daily ritual, a workout, a booking, a catalog. That loop, plus sign-in and the admin you need, is the release. Extra screens wait.\n\nYou can sit with us at Swiss Center, D-12 Markaz, or review builds on a call. TestFlight and internal Android builds go out while the design is still being corrected, so the feel of the app is judged on a phone, not only in a slide.',
      },
      {
        heading: 'Tech stack',
        body: 'Most of these apps are Flutter, so iOS and Android share one codebase. Moonlight, Lumora, and ROXCLUB were built that way. React Native is the alternative when the product already lives in React and the team wants to share more of that code. Native modules are added only where Flutter or React Native cannot reach the device feature you need.\n\nThe API is Node.js or Python. AWS holds files, notifications infrastructure, and the admin when the product needs it. Firebase has been used where a wellness app needed accounts and content without a large custom backend, as on Lumora.',
      },
      {
        heading: 'What affects the cost',
        body: 'Two stores cost more effort than one, even with a shared codebase, because review, screenshots, and device checks are separate. Accounts, payments, offline use, maps, chat, and push notifications each add a real slice of work. A content-heavy wellness app is a different job from a live fitness competition.\n\nWe will not guess a figure on this page. The quote lists the first milestone, the platforms, and what is deliberately left out. Send the idea. Get a free quote in 24 hours.',
      },
      {
        heading: 'Work you can open',
        body: 'Moonlight is a manifestation app taken from an idea to a subscription-ready product. Lumora is a sleep and mindfulness app with stories, sounds, and a personal voice, shipped to both stores. ROXCLUB is an athlete app with structured workouts and a live virtual race, designed in Figma and built with a backend.\n\nThose products belong to their clients. We show them so you can see the kind of app this studio ships, not as a promise that your download numbers will match anyone else’s.',
      },
    ],
    faqs: [
      {
        q: 'Do you build for both iOS and Android?',
        a: 'Yes. Flutter is the usual path so both stores come from one codebase. We still submit and check each store.',
      },
      {
        q: 'Can we start with Android only?',
        a: 'Yes, if that is the audience. The quote says which stores are in the first release.',
      },
      {
        q: 'Where are you based?',
        a: 'Office 256, 2nd Floor, Swiss Center, D-12 Markaz, Islamabad. Rawalpindi clients are welcome onsite.',
      },
      {
        q: 'Do you design as well as code?',
        a: 'Yes. UI and UX are part of the app engagement, not a separate unknown vendor.',
      },
      {
        q: 'How do payments or subscriptions get priced?',
        a: 'They are scoped in the quote. This page does not list fees.',
      },
      {
        q: 'How do we start?',
        a: 'Use the contact form, WhatsApp +923439024736, or book a call. Reply within 24 hours.',
      },
    ],
    related: [
      { to: '/services/flutter-app-development-islamabad', label: 'Flutter app development company' },
      { to: '/services/ui-ux-design-company-islamabad', label: 'UI UX design agency Islamabad' },
    ],
    studies: apps,
  },
  {
    path: '/services/flutter-app-development-islamabad',
    title: 'Flutter App Development Company | H&B',
    description:
      'Flutter app development company in Islamabad for one iOS and Android codebase. See Moonlight, Lumora, and ROXCLUB. Get a free quote in 24 hours.',
    h1: 'Flutter app development company',
    sections: [
      {
        heading: 'How the work runs',
        body: 'A Flutter app development company should be chosen when you want one team, one design system, and two stores. We map the screens, build them in Flutter, and keep the first milestone small enough to install. You review on a device every week rather than waiting for a final reveal.\n\nThe Islamabad studio at D-12 Markaz runs the build. UAE, UK, US, and Australian clients join the same reviews by video. Store listings, icons, and review notes are part of the release, not an afterthought handed back to you with no context.',
      },
      {
        heading: 'Tech stack',
        body: 'Flutter is the client. State, navigation, and the design system live in that project so iOS and Android do not drift apart. The backend is Node.js or Python when you need an API you own, or Firebase when accounts and content are enough for the first release. Lumora used Flutter, Firebase, and Google Cloud. ROXCLUB used Flutter with Node.js, PostgreSQL, and AWS.\n\nWe do not force Flutter onto a product that is mostly a website. If the audience lives in a browser, Next.js is the honest recommendation. Flutter is for the phone.',
      },
      {
        heading: 'What affects the cost',
        body: 'Custom animation, offline libraries, in-app purchases, live data, and device hardware such as the camera or background audio change the build. A calm reading app and a live race app do not take the same path, even though both can be Flutter.\n\nDesign revisions, the number of roles, and whether we also ship the admin panel change the quote. There is no day-rate card on this page. Describe the loop the user repeats and the stores you need. Get a free quote in 24 hours.',
      },
      {
        heading: 'Flutter work already shipped',
        body: 'Moonlight’s ritual loop, paywall, and both-store release were built in Flutter. Lumora’s stories, sleep sounds, and voice playback shipped from one Flutter codebase in eight weeks, from the first wireframe to the stores. ROXCLUB’s athlete screens and arena were designed in Figma and implemented in Flutter against a real backend.\n\nIf you need a comparison with React Native, the draft note on this site walks through the choice without turning it into a price argument. The practical test is which team will still be able to change the app next year.',
      },
    ],
    faqs: [
      {
        q: 'Is Flutter enough for the App Store and Play Store?',
        a: 'Yes. We have shipped Flutter apps to both stores. Each store still has its own listing and review.',
      },
      {
        q: 'When would you refuse Flutter?',
        a: 'When the product is a website, or when a device feature would be safer as a small native module beside it.',
      },
      {
        q: 'Do you also design the interface?',
        a: 'Yes. Figma and Flutter stay in one team so screens are not thrown over a wall.',
      },
      {
        q: 'Can our own developer join the repo?',
        a: 'Yes. Handover includes the repository and a walkthrough. Staff augmentation is a separate engagement if you need a person to stay.',
      },
      {
        q: 'Where do we meet?',
        a: 'Swiss Center, D-12 Markaz, Islamabad, or on a video call.',
      },
      {
        q: 'How do we request a quote?',
        a: 'Contact the studio, WhatsApp +923439024736, or book a call. We answer within 24 hours.',
      },
    ],
    related: [
      { to: '/services/mobile-app-development-islamabad', label: 'Mobile app development company Islamabad' },
      { to: '/services/app-development', label: 'Mobile app development company' },
    ],
    studies: apps,
  },
  {
    path: '/services/ecommerce-development-islamabad',
    title: 'Ecommerce Website Development Islamabad | H&B',
    description:
      'Ecommerce website development Islamabad stores use when the owner must add products without a developer. Sangtrash is one example. Get a free quote in 24 hours.',
    h1: 'Ecommerce website development Islamabad',
    sections: [
      {
        heading: 'How the work runs',
        body: 'Ecommerce website development Islamabad merchants ask for is a store the owner can run on a Tuesday afternoon. We start with the catalog shape, the way a product is described, and the path from a product card to checkout. The admin is designed with the storefront, because a beautiful shop that needs a developer to add a stone is not finished.\n\nSangtrash is the reference we can show: a gemstone and crystal store with a custom admin, so the team adds products and articles themselves. Your catalog, payments, and delivery rules will not be a copy of that store. They are scoped from how you actually sell.',
      },
      {
        heading: 'Tech stack',
        body: 'The storefront is React or Next.js, mobile-responsive, with a clear product grid and a checkout path. The admin is a web app on Node.js, or Python if the catalog import and reporting are the heavy part. AWS is used for images and hosting when the catalog is large enough to need it.\n\nPayment providers are integrated when you already know who you settle with. We do not pick a provider for you in the marketing page and we do not publish transaction fees. Those belong in the quote, next to the regions you ship to.',
      },
      {
        heading: 'What affects the cost',
        body: 'SKU count is less important than variation. Sizes, certificates, bundles, and made-to-order goods each add rules. Multiple currencies, tax, delivery zones, guest checkout, accounts, and an article or journal section also change the build. A store with ten products and a custom packing note can be more work than a simple grid of a hundred similar items.\n\nPhotography and product copy are yours to supply or to plan. We will not invent prices, reviews, or stock figures. Get a free quote in 24 hours and we will say what the first catalog release includes.',
      },
      {
        heading: 'Islamabad and remote store launches',
        body: 'Local retailers can review the admin in person at D-12 Markaz. Overseas brands get the same build remotely. The training is a walkthrough of adding a product, writing an article, and seeing it on the storefront, recorded if the merchant is not in Pakistan.\n\nPyncode AI is the other web reference when the “store” is really a product site with a dashboard behind it. If you need that shape, say so at the start. A shop and a SaaS checkout are different jobs.',
      },
    ],
    faqs: [
      {
        q: 'Can my staff add products?',
        a: 'Yes. The admin is part of the engagement, as it was for Sangtrash.',
      },
      {
        q: 'Do you put prices on this page?',
        a: 'No. The quote depends on catalog rules, payments, and delivery. We reply within 24 hours of a brief.',
      },
      {
        q: 'Which payment companies do you support?',
        a: 'The one you already use or the one we agree in the scope. It is not chosen silently.',
      },
      {
        q: 'Is this only for Islamabad shops?',
        a: 'The studio is in Islamabad. The store can sell wherever you ship, including remote clients.',
      },
      {
        q: 'Can the store have a journal or buying guide?',
        a: 'Yes, when you want articles the team can publish without a developer.',
      },
      {
        q: 'How do we start?',
        a: 'Write to the contact page or WhatsApp +923439024736 and describe the catalog.',
      },
    ],
    related: [
      { to: '/services/web-development-islamabad', label: 'Website development company Islamabad' },
      { to: '/services/web-development', label: 'Custom web development company' },
    ],
    studies: web,
  },
  {
    path: '/services/saas-development-company-islamabad',
    title: 'SaaS Development Company Pakistan | H&B',
    description:
      'SaaS development company Pakistan teams use for accounts, one main workflow, and an admin you control. Built in Islamabad. Get a free quote in 24 hours.',
    h1: 'SaaS development company Pakistan',
    sections: [
      {
        heading: 'How the work runs',
        body: 'A SaaS development company Pakistan founders can brief should refuse to build the whole platform in the first contract. We pick the workflow a paying customer must complete, the account model around it, and the admin your team needs to support those customers. That is version one. Billing, extra roles, and the second workflow wait until the first one is in use.\n\nReviews happen on a working build. The Islamabad team at D-12 Markaz writes the plan in plain language: what a user can do, what an admin can do, and what is out of scope. Remote founders in the US, UK, UAE, and Australia use the same board.',
      },
      {
        heading: 'Tech stack',
        body: 'The product UI is React or Next.js. The API is Node.js or Python, with a database you can inspect. AWS is the usual home for the app, files, and background jobs. Multi-tenant rules are designed before the first customer is invited, so one account cannot see another account’s data.\n\nAI features, when they belong in the product, sit behind that API. Pyncode AI’s reservation dashboard is the kind of split we mean: a restaurant admin and a super admin, plus agents that book by voice or WhatsApp. Your product will not inherit their screens. It inherits the habit of separating the customer view from the operator view.',
      },
      {
        heading: 'What affects the cost',
        body: 'The cost follows roles, tenants, the main workflow, file uploads, notifications, and whether money is collected inside the product. An internal tool for one company is smaller than a public SaaS with self-serve signup. Audit logs, exports, and permission grids add scope when they are required on day one.\n\nWe do not sell a package named after a price tier. Describe the job the software does for one customer and for your own staff. Get a free quote in 24 hours.',
      },
      {
        heading: 'What you own at the end',
        body: 'You own the repository, the deployment notes, and the admin. We do not keep the product hostage on an account you cannot access. If you later want a dedicated developer to stay on the codebase, that is a staff engagement, scoped separately from the build.\n\nROXCLUB is a useful reference when the product is an app with a backend rather than a browser SaaS. Pyncode AI is the reference when the product is a web dashboard plus a marketing site. We will point you at the closer one during the call.',
      },
    ],
    faqs: [
      {
        q: 'Do you build the first version only?',
        a: 'The first contract is a first version you can put in front of users. Later versions are new scopes.',
      },
      {
        q: 'Can you add AI to the product?',
        a: 'Yes, when the AI does one defined job. We do not bolt on a chatbot that has no task.',
      },
      {
        q: 'Where is the company?',
        a: 'H and B Software Solutions Private Limited, Office 256, Swiss Center, D-12 Markaz, Islamabad.',
      },
      {
        q: 'Will there be a rate card?',
        a: 'No. The quote is written from the workflow, the roles, and the integrations.',
      },
      {
        q: 'Do US or UAE time zones work?',
        a: 'Yes. Calls are placed in an overlap with your day. The build itself continues in Islamabad.',
      },
      {
        q: 'How do we get the quote?',
        a: 'Use /contact, WhatsApp +923439024736, or book a call. Reply within 24 hours.',
      },
    ],
    related: [
      { to: '/services/web-development', label: 'Custom web development company' },
      { to: '/services/staff-augmentation', label: 'Hire dedicated developers Pakistan' },
    ],
    studies: [
      { to: '/case-studies/pyncode-ai', label: 'Pyncode AI reservation platform' },
      { to: '/case-studies/roxclub', label: 'ROXCLUB athlete product' },
    ],
  },
  {
    path: '/services/ui-ux-design-company-islamabad',
    title: 'UI UX Design Agency Islamabad | H&B',
    description:
      'UI UX design agency Islamabad teams use when screens must be clear before they are built. Figma, then Flutter or the web. Get a free quote in 24 hours.',
    h1: 'UI UX design agency Islamabad',
    sections: [
      {
        heading: 'How the work runs',
        body: 'A UI UX design agency Islamabad companies brief should design the task, not a moodboard that cannot be built. We start with the person and the job: book, buy, train, read, or ask for a quote. The first screens are the ones that carry that job. Visual style follows, so the interface still feels like your product when the decoration is removed.\n\nYou can review Figma at the D-12 Markaz office or by video. Developers on the same team build the screens, which is how ROXCLUB moved from Figma to the athlete app without a second agency learning the file.',
      },
      {
        heading: 'Tech stack',
        body: 'Design lives in Figma. Implementation is React or Next.js on the web, and Flutter or React Native on the phone. We design to those constraints on purpose: type sizes, safe areas, and components that exist in code, not only on the artboard.\n\nIf you already have a brand, we use it. If you do not, we set a small system: colour, type, and the components the first release actually needs. A giant unused library is not a deliverable we pad the quote with.',
      },
      {
        heading: 'What affects the cost',
        body: 'The number of distinct flows matters more than the number of decorative frames. One onboarding, one core task, and one settings screen is a different design job from a marketplace with buyers, sellers, and an admin. Research sessions, a design system for an existing product, and illustration or motion also change the scope.\n\nWe do not price design by the frame in public. Send the flows you need in the first release. Get a free quote in 24 hours.',
      },
      {
        heading: 'Design you can see in the products',
        body: 'Moonlight’s interface was built to feel calm enough for a daily ritual. Lumora’s screens carry stories, sound, and a voice without turning the night-time app into a dashboard. ROXCLUB’s avatar and training screens were designed for an athlete who is in a hurry. Sangtrash’s storefront had to make gemstones understandable and still let the owner publish.\n\nThose are client products. We use them to show range, not to claim a visual style you must accept. Your category gets its own structure.',
      },
    ],
    faqs: [
      {
        q: 'Is design sold without development?',
        a: 'It can be, if you have a team to build. Most clients want the same studio to design and ship.',
      },
      {
        q: 'Which tool do you design in?',
        a: 'Figma. You get a file you can comment on, not only flat images.',
      },
      {
        q: 'Do you test with users?',
        a: 'When the scope includes it. A first release often tests the flow with your own staff before a wider study.',
      },
      {
        q: 'Can you match an existing brand?',
        a: 'Yes. Bring the logo, colours, and any rules you already use.',
      },
      {
        q: 'Where do reviews happen?',
        a: 'At Swiss Center, D-12 Markaz, or on a call if you are outside Islamabad.',
      },
      {
        q: 'How do we ask for a quote?',
        a: 'Contact the studio or WhatsApp +923439024736. We reply within 24 hours.',
      },
    ],
    related: [
      { to: '/services/mobile-app-development-islamabad', label: 'Mobile app development company Islamabad' },
      { to: '/services/web-development-islamabad', label: 'Website development company Islamabad' },
    ],
    studies: [
      { to: '/case-studies/roxclub', label: 'ROXCLUB, designed in Figma' },
      { to: '/case-studies/lumora', label: 'Lumora interface' },
    ],
  },
  {
    path: '/services/web-development',
    title: 'Custom Web Development Company | H&B',
    description:
      'Custom web development company for sites and web apps your team can run. React, Next.js, and Node.js from Islamabad. Get a free quote in 24 hours.',
    h1: 'Custom web development company',
    sections: [
      {
        heading: 'How the work runs',
        body: 'A custom web development company earns the word custom when the site or web app follows your operation. We write down the jobs the software must do, then build the smallest version that does them. A marketing site, a client portal, and a store admin are different shapes, and we will not force one template across all three.\n\nThe team sits in Islamabad and works remotely for clients who never visit D-12 Markaz. You still get a named scope, review builds, and a handover. The contact path on the finished site is tested, because a form that does not reach anyone is not a launch.',
      },
      {
        heading: 'Tech stack',
        body: 'React and Next.js for the interface. Node.js for the application server and integrations. Python when the work is data-heavy: imports, reports, or a service that should stay separate from the page. AWS when you need an environment another developer can operate later.\n\nWe will say if a simpler site is enough. Custom software is the wrong spend when five clear pages and a working enquiry path would do the job. That recommendation shows up in the quote, not as a hidden upsell.',
      },
      {
        heading: 'What affects the cost',
        body: 'Accounts, permissions, file handling, search, multi-language content, and third-party APIs move the scope. So does the state of the content. A build that waits on undecided offers takes longer than a build with a finished service list.\n\nNothing on this page is a fee. Tell us the users and the action the web product must complete. Get a free quote in 24 hours.',
      },
      {
        heading: 'Web products we can show',
        body: 'Sangtrash is a responsive store with a custom admin and a journal the team publishes. Pyncode AI is a marketing site tied to a reservation product: dashboard, super admin, and a page that explains the offer. Both were built as web software, not as a pile of disconnected mockups.\n\nIf the next step is a phone app rather than the browser, the mobile pages on this site are the right brief. We would rather redirect you than stretch a website scope until it becomes an app by accident.',
      },
    ],
    faqs: [
      {
        q: 'What does custom mean here?',
        a: 'The information architecture and the admin follow your workflow. It is not a theme with the logo replaced.',
      },
      {
        q: 'Can you maintain it afterwards?',
        a: 'Yes, as a separate arrangement, or your developer can take the repository.',
      },
      {
        q: 'Do you work only in Islamabad?',
        a: 'The office is in D-12 Markaz. Delivery is also remote for the UAE, USA, UK, and Australia.',
      },
      {
        q: 'Will you quote from a menu?',
        a: 'No. Scope sets the quote. We reply within 24 hours of a real brief.',
      },
      {
        q: 'Which case studies are web?',
        a: 'Sangtrash and Pyncode AI. The fitness and wellness apps are mobile case studies.',
      },
      {
        q: 'How do we reach you?',
        a: 'The contact page, WhatsApp +923439024736, or a phone call.',
      },
    ],
    related: [
      { to: '/services/web-development-islamabad', label: 'Website development company Islamabad' },
      { to: '/services/saas-development-company-islamabad', label: 'SaaS development company Pakistan' },
    ],
    studies: web,
  },
  {
    path: '/services/app-development',
    title: 'Mobile App Development Company | H&B',
    description:
      'Mobile app development company building iOS and Android products in Flutter or React Native. See three shipped apps. Get a free quote in 24 hours.',
    h1: 'Mobile app development company',
    sections: [
      {
        heading: 'How the work runs',
        body: 'This mobile app development company starts by cutting the idea down to a first install. We name the user, the repeated task, and the screen that proves the product is real. Design and engineering sit together, so the Flutter or React Native build is not a translation of a file nobody can implement.\n\nYou get store-ready builds, not only a repository. Listing text, icons, and the review notes are prepared with you. The studio is in Islamabad. The apps themselves are for whatever market your users are in.',
      },
      {
        heading: 'Tech stack',
        body: 'Flutter when both stores should share one UI codebase, which is how Moonlight, Lumora, and ROXCLUB shipped. React Native when you want the app closer to an existing React product. Node.js or Python for the API. AWS or Firebase depending on whether you need your own server or a faster content backend.\n\nWe will tell you if the product should stay a website. An app is justified when the phone itself matters: notifications, a daily habit, offline use, or a store presence your customers expect.',
      },
      {
        heading: 'What affects the cost',
        body: 'Platforms, accounts, media, payments, live features, and the admin behind the app all change the work. A content app with a quiet interface can still be a serious build if audio, personalisation, or subscriptions are in the first release. A competition feature, as on ROXCLUB, is a different kind of scope from a reading ritual.\n\nAsk for the quote with the milestone you want in the stores. We do not print a starting price. Get a free quote in 24 hours.',
      },
      {
        heading: 'Three apps, three jobs',
        body: 'Moonlight turns a wellness idea into a personalised daily ritual with subscriptions. Lumora is opened at night for stories, sounds, and a voice that plays a wish back. ROXCLUB turns training into a race against other athletes, with an avatar and a backend the product can grow on.\n\nRead those studies for the problem and the build. Do not treat their results as a forecast for a different category. Your quote is about your milestone.',
      },
    ],
    faqs: [
      {
        q: 'Flutter or React Native?',
        a: 'Flutter for a shared iOS and Android UI. React Native when the web codebase should be closer to the app. We say which one in the quote.',
      },
      {
        q: 'Do you submit to the stores?',
        a: 'Yes, when store submission is in the scope. You still own the developer accounts.',
      },
      {
        q: 'Can you design the app?',
        a: 'Yes. Design is part of the same team.',
      },
      {
        q: 'Is there a published price?',
        a: 'No. Scope decides it. Send the brief and we reply within 24 hours.',
      },
      {
        q: 'Where are you?',
        a: 'Office 256, Swiss Center, D-12 Markaz, Islamabad 44000.',
      },
      {
        q: 'Which studies should I open?',
        a: 'Moonlight, Lumora, and ROXCLUB for mobile. Sangtrash and Pyncode AI are web.',
      },
    ],
    related: [
      { to: '/services/flutter-app-development-islamabad', label: 'Flutter app development company' },
      { to: '/services/mobile-app-development-islamabad', label: 'Mobile app development company Islamabad' },
    ],
    studies: apps,
  },
  {
    path: '/services/staff-augmentation',
    title: 'Hire Dedicated Developers Pakistan | H&B',
    description:
      'Hire dedicated developers Pakistan teams embed for React, Flutter, Node.js, and Python at our Islamabad studio. Get a free quote in 24 hours.',
    h1: 'Hire dedicated developers Pakistan',
    sections: [
      {
        heading: 'How the work runs',
        body: 'Hire dedicated developers Pakistan teams ask for when the product already exists and the gap is capacity. We place a developer inside your backlog, working from the Islamabad studio, on your repository and your standups. This is not a disguised project bid. The person joins the way your team already ships.\n\nThe first week is access, a small task, and a check that the overlap hours actually work. If the fit is wrong, we say so early. D-12 Markaz is the base. Your timezone sets the meeting window.',
      },
      {
        heading: 'Tech stack',
        body: 'The bench we staff from works in React, Next.js, Flutter, React Native, Node.js, Python, and AWS. We will not offer a profile in a stack this studio does not ship. UI work can include Figma when you need someone who can both design a screen and implement it.\n\nYou keep the product decisions. The developer brings the craft and a lead in Islamabad who notices if the work is drifting. Staff augmentation is a poor fit when you still need the product defined. In that case a project scope is the honest sale.',
      },
      {
        heading: 'What affects the cost',
        body: 'The quote follows the skill, the overlap hours, and how long you need the person. A Flutter developer for a store release is not the same request as a Python engineer for a data pipeline. We do not list monthly fees on the site, because a number without the skill and the hours is noise.\n\nTell us the stack, the hours of overlap you need, and whether this is a few months or an ongoing seat. Get a free quote in 24 hours.',
      },
      {
        heading: 'How this differs from a project',
        body: 'On a project, we own the milestone and hand you the release. On staff augmentation, your lead owns the milestone and our developer carries tickets. Both can be right. Mixing them without saying so is how scopes fail.\n\nIf you want to see how this studio builds when it does own the work, read Moonlight, Lumora, and ROXCLUB for apps, or Sangtrash and Pyncode AI for the web. Hiring a developer is how you continue that kind of work inside your own team.',
      },
    ],
    faqs: [
      {
        q: 'Are the developers in Pakistan?',
        a: 'Yes. They work from the H&B studio in D-12 Markaz, Islamabad.',
      },
      {
        q: 'Can they join our standup?',
        a: 'Yes. Overlap with UAE, UK, US, or Australian hours is agreed before the start.',
      },
      {
        q: 'Do you publish monthly rates?',
        a: 'No. The quote depends on the skill and the hours. We reply within 24 hours.',
      },
      {
        q: 'What if we need a whole product, not a person?',
        a: 'Take a project engagement instead. We will say which one fits.',
      },
      {
        q: 'Who manages the developer?',
        a: 'Your lead manages the work. An Islamabad lead stays available if something is blocked.',
      },
      {
        q: 'How do we hire?',
        a: 'Use the contact page, WhatsApp +923439024736, or book a call and name the stack.',
      },
    ],
    related: [
      { to: '/services/app-development', label: 'Mobile app development company' },
      { to: '/services/saas-development-company-islamabad', label: 'SaaS development company Pakistan' },
    ],
    studies: [
      { to: '/case-studies/moonlight', label: 'Moonlight, a full product build' },
      { to: '/case-studies/sangtrash', label: 'Sangtrash web build' },
    ],
  },
  {
    path: '/software-company-d12-markaz-islamabad',
    title: 'Software Company D-12 Islamabad | H&B',
    description:
      'Software company D-12 Islamabad clients visit at Office 256, Swiss Center. Websites, apps, and AI, with onsite meetings. Get a free quote in 24 hours.',
    h1: 'Software company D-12 Islamabad',
    sections: [
      {
        heading: 'How the work runs',
        body: 'A software company D-12 Islamabad companies can walk into is useful when a screen needs to be argued over in the room. H and B Software Solutions Private Limited works from Office 256, 2nd Floor, Swiss Center, D-12 Markaz, Islamabad 44000. Rawalpindi clients use the same room. You leave with a written next step, not only a conversation.\n\nThe visit is for the brief, the design review, or the handover. The build continues in the studio after you go back to your office. Remote clients who never see D-12 still get that studio. The address is simply where the work is made.',
      },
      {
        heading: 'Tech stack',
        body: 'From this office we ship React, Next.js, Flutter, React Native, Node.js, Python, and AWS. The stack is chosen per product. A D-12 retailer who needs a catalog is not put on the same plan as a founder who needs an iOS and Android app.\n\nConstruction teams also come here for estimation and bills of quantities software. That work is a different service from a marketing site, and we keep the scopes separate so a workshop does not blur into three products.',
      },
      {
        heading: 'What affects the cost',
        body: 'Being local does not create a special tariff, and it does not create a discount we print on the page. The quote still follows the product: pages or screens, platforms, integrations, and how ready the content is. An onsite workshop is part of an Islamabad engagement when it helps the brief. It is not a line we invent to inflate a small site.\n\nBring the problem to the office or send it first. Get a free quote in 24 hours. The number, if the work is a fit, arrives with the scope, not before we understand it.',
      },
      {
        heading: 'What to bring to Swiss Center',
        body: 'Bring the current site or app if one exists, an example of a competitor you respect, and the name of the person who will actually use the admin. If you are a contractor, bring the spreadsheet the estimators fight with. If you are a retailer, bring a few real products, not a hypothetical catalog.\n\nParking and the second floor are easier to explain on the phone. Call +923439024736 before you travel if you want a named time. The map on the contact page points at the office.',
      },
    ],
    faqs: [
      {
        q: 'What is the exact address?',
        a: 'Office 256, 2nd Floor, Swiss Center, D-12 Markaz, Islamabad 44000, Pakistan.',
      },
      {
        q: 'Do Rawalpindi companies use this office?',
        a: 'Yes. Onsite meetings for Rawalpindi are at the same Swiss Center office.',
      },
      {
        q: 'What can we hire you for?',
        a: 'Websites, mobile apps, AI agents, SaaS, and construction software.',
      },
      {
        q: 'Is there a published price for a visit?',
        a: 'No. The visit is part of understanding the work. The quote follows the scope.',
      },
      {
        q: 'Can you work if we are not in Islamabad?',
        a: 'Yes. UAE, USA, UK, and Australia clients hire the same team remotely.',
      },
      {
        q: 'How do we book the meeting?',
        a: 'Call or WhatsApp +923439024736, or use the contact form. We reply within 24 hours.',
      },
    ],
    related: [
      { to: '/services/web-development-islamabad', label: 'Website development company Islamabad' },
      { to: '/services/mobile-app-development-islamabad', label: 'Mobile app development company Islamabad' },
    ],
    studies: [
      { to: '/case-studies/sangtrash', label: 'Sangtrash store' },
      { to: '/case-studies/moonlight', label: 'Moonlight app' },
    ],
  },
]

export function getMoneyGuide(path: string) {
  return MONEY_GUIDES.find((guide) => guide.path === path)
}
