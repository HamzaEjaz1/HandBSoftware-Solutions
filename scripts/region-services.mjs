/** Service pages indexed for UAE, USA, UK, and Australia. Copy is not shared with the hubs. */
export const REGION_SERVICES = {
  '/uae/app-development': {
    title: 'App Development for UAE Companies | H&B',
    description:
      'iOS and Android apps for UAE companies, usually one Flutter codebase, built in Islamabad and reviewed on Gulf hours. Get a free quote in 24 hours.',
    headline: 'App development for UAE companies',
    lead:
      'A UAE app brief usually means both stores, Arabic or English decided on purpose, and a review that fits a Dubai or Abu Dhabi morning. H&B builds that from D-12 Markaz. Pakistan is one hour ahead of GST, so your morning standup is still our morning.',
    sections: [
      {
        heading: 'How UAE app projects run',
        body: 'We cut the first install to one loop. For a wellness app that loop might be a daily ritual. For a fitness app it might be a workout and a result. For a hospitality product it might be a booking. Screens that do not serve the loop wait. You review on a phone, not in a slide deck exported from Figma and never installed.\n\nMoonlight and ROXCLUB were built for Pyncode AI F.Z.E, a UAE company. Lumora, a sleep app with stories and a personal voice, shipped from the same Flutter practice in eight weeks from wireframe to stores. Those timelines and clients are specific. They are not a promise that your category will match their downloads.',
      },
      {
        heading: 'Time-zone overlap',
        body: 'TestFlight notes and Play internal builds can be opened in the UAE while we are still at Swiss Center. We schedule the design critique for late morning Gulf time. Store-review surprises, which arrive on Apple’s clock, get a same-day reply when they land during the overlap and a morning reply when they land overnight in Dubai.',
      },
      {
        heading: 'Stack for a UAE phone product',
        body: 'Flutter is the default so iOS and Android do not diverge. React Native is the alternative when you already have a React product to stay close to. The API is Node.js or Python. Lumora used Flutter, Firebase, and Google Cloud. ROXCLUB used Flutter, Node.js, PostgreSQL, and AWS. Your quote names which of those shapes you are buying.\n\nWhatsApp as a companion channel is common for Gulf customers. If the app must hand a conversation to WhatsApp, that is a feature we scope. It is not assumed.',
      },
      {
        heading: 'What affects the cost',
        body: 'Two store listings, subscriptions, Arabic layouts, offline media, and an admin for your staff each change the job. We do not print a UAE app price. Describe the loop and the stores. Get a free quote in 24 hours at the contact page or on +923439024736.',
      },
    ],
    faqs: [
      { q: 'Can a UAE company hire you without a local office?', a: 'Yes. Pyncode AI F.Z.E already did. Reviews sit on Gulf time.' },
      { q: 'Flutter or native?', a: 'Flutter unless a device feature forces a native module. Both stores still get their own listing.' },
      { q: 'Do you design the app?', a: 'Yes. The people who design it are on the build.' },
      { q: 'Will you quote a figure on this page?', a: 'No. Scope sets the quote. We reply within 24 hours.' },
      { q: 'Which studies are the app ones?', a: 'Moonlight, Lumora, and ROXCLUB.' },
    ],
    studies: ['/case-studies/moonlight', '/case-studies/lumora', '/case-studies/roxclub'],
  },
  '/uae/web-development': {
    title: 'Web Development for UAE Companies | H&B',
    description:
      'Websites and web apps for UAE companies, built in Islamabad and reviewed on Gulf time. React or Next.js. Staff can edit. Get a free quote in 24 hours.',
    headline: 'Web development for UAE companies',
    lead:
      'UAE web work we take is a site or a product that has to explain an offer and then do something: collect a lead, take a booking, or let staff edit a catalog. It is built in Islamabad and reviewed while Dubai and Abu Dhabi are in their working morning.',
    sections: [
      {
        heading: 'How UAE web projects run',
        body: 'The first map is the pages a buyer needs and the action at the end of them. A free-zone consultancy does not get the same map as a restaurant platform. Pyncode AI’s site had to show a reservation product, a dashboard, and a way to enquire, with pricing written in AED because that product sells to UAE restaurants. Sangtrash is the other web reference: a store the owner updates. Your site will not clone either one.\n\nCopy is structured with you. We do not invent reviews or traffic claims to make a UAE landing page look busy.',
      },
      {
        heading: 'Time-zone overlap',
        body: 'A page review at 11:00 in the UAE is noon at D-12 Markaz. That is the slot we use for design and for the staging walkthrough. Content edits you send in the Gulf afternoon are in the next build, not in a week-long queue, because the studio is still open.',
      },
      {
        heading: 'Stack',
        body: 'React or Next.js for the public site. Node.js when forms, accounts, or a small admin need a server. Python when the heavy part is an import or a report. AWS if the hosting should live in an account you control. Payment providers are connected only after you name who you settle with in the UAE. We do not pick one in secret and we do not list their fees here.',
      },
      {
        heading: 'What affects the cost',
        body: 'Languages, a catalog, user accounts, and a booking flow change the size. A five-page company site is not a web app. Tell us which one you need. Get a free quote in 24 hours. The phone is +923439024736.',
      },
    ],
    faqs: [
      { q: 'Can the site be in English only?', a: 'Yes. Arabic is added only when it is part of the scope.' },
      { q: 'Do you show AED prices in the product?', a: 'When the product sells in dirhams, as the Pyncode AI plans did. We do not invent prices for your offer.' },
      { q: 'Where is the team?', a: 'Office 256, Swiss Center, D-12 Markaz, Islamabad. Reviews are on Gulf time.' },
      { q: 'Is there a package price?', a: 'No. The quote follows the page map and the admin.' },
      { q: 'What should I open?', a: 'Pyncode AI for a product site. Sangtrash for a store with an admin.' },
    ],
    studies: ['/case-studies/pyncode-ai', '/case-studies/sangtrash'],
  },
  '/uae/ui-ux-design': {
    title: 'UI/UX Design for UAE Products | H&B',
    description:
      'UI/UX design for UAE products, drawn in Figma, reviewed on Gulf hours, and built by the same Islamabad studio. Get a free quote in 24 hours.',
    headline: 'UI/UX design for UAE products',
    lead:
      'Design for a UAE product has to survive a bright phone in a busy place and still be buildable. H&B draws that in Figma at the Islamabad studio and, when you want it shipped, the same people build it. Reviews sit in the Gulf morning.',
    sections: [
      {
        heading: 'How UAE design work runs',
        body: 'We start from the task. Book a table, buy a stone, finish a workout, read a night-time story. The first frames are that task. Visual style is applied after the path is obvious. ROXCLUB’s athlete screens were designed in Figma and then built, which is the arrangement we repeat. A file that cannot be implemented is not a delivery.\n\nIf your customers read Arabic, layout direction is a design decision at the start. Retrofitting a left-to-right file is how spacing breaks. If the product is English-first for a UAE audience, we say that and design for it, including the density of a service page a Dubai buyer will actually scan.',
      },
      {
        heading: 'Time-zone overlap',
        body: 'Comment threads in Figma can run while you are in meetings. The live critique is booked for late morning GST, noon in Islamabad, so decisions happen with both sides looking at the same frame. We do not leave a UAE team commenting into a void until the next week.',
      },
      {
        heading: 'What you receive',
        body: 'A Figma file, a small component set for the first release, and the screens of the agreed flows. Implementation in Flutter, React, or Next.js is available in the same engagement. Moonlight’s calm ritual UI, Lumora’s night-time reader, and ROXCLUB’s avatar flow are the range. Your category gets its own structure. We will not reskin a wellness app and call it a Gulf fintech.',
      },
      {
        heading: 'What affects the cost',
        body: 'Flows, roles, and whether Arabic and English are both in version one. Research sessions and a large existing-product redesign are bigger than a first-release file. No frame-rate price list. Get a free quote in 24 hours.',
      },
    ],
    faqs: [
      { q: 'Is design only, or design and build?', a: 'Either. Most UAE clients want the same studio to ship the file.' },
      { q: 'Which tool?', a: 'Figma. You comment in the file.' },
      { q: 'Can you handle Arabic layout?', a: 'Yes, when it is in scope from the first frames.' },
      { q: 'Where are reviews?', a: 'On a Gulf-morning call, or at D-12 Markaz if you are in Islamabad.' },
      { q: 'How do we price it?', a: 'From the flows, not from a public menu. Reply within 24 hours.' },
    ],
    studies: ['/case-studies/roxclub', '/case-studies/lumora', '/case-studies/moonlight'],
  },
  '/usa/app-development': {
    title: 'App Development for US Companies | H&B',
    description:
      'iOS and Android apps for US companies, built in Islamabad with Eastern-morning reviews. Flutter or React Native. Get a free quote in 24 hours.',
    headline: 'App development for US companies',
    lead:
      'US app work from this studio is a first store release with a review on Eastern or Pacific morning. The build happens in Islamabad while the US sleeps. A 9:00am New York call is 7:00pm at Swiss Center, and that is the slot we keep.',
    sections: [
      {
        heading: 'How US app projects run',
        body: 'We ask what the TestFlight build must prove. A habit, a purchase, a booking, a piece of content. That proof is the milestone. Investor-demo scope and store-release scope are written as different sentences so nobody confuses a prototype with a submission.\n\nYou own the Apple and Google accounts. We prepare the listing, the screenshots, and the review notes with you. Moonlight, Lumora, and ROXCLUB are the shipped apps you can read. They are not US-headquartered case studies, and the page does not pretend they are.',
      },
      {
        heading: 'Time-zone overlap',
        body: 'Eastern overlap is an Islamabad evening. Pacific overlap is tighter, so we fix two mornings a week instead of a daily call that slides. Crash logs and store questions that arrive during your afternoon are handled in our next morning, which is still your night, and summarised before your standup.',
      },
      {
        heading: 'Stack',
        body: 'Flutter when one UI should feed both stores. React Native when the app should stay near an existing React web product. Node.js or Python for the API. AWS for files and jobs you may later hand to a US hire. Subscriptions and payments are scoped with the provider you already intend to use. There is no price grid on this page.',
      },
      {
        heading: 'What affects the cost',
        body: 'Stores, accounts, offline use, media, and live features. A content app and a realtime app do not share a quote. Send the milestone. Get a free quote in 24 hours via /contact or +923439024736.',
      },
    ],
    faqs: [
      { q: 'Will you attend a US standup?', a: 'Yes, on the Eastern evening slot or the Pacific window agreed up front.' },
      { q: 'Who owns the repo?', a: 'You do, along with the cloud and store accounts.' },
      { q: 'Can this be a dedicated developer instead?', a: 'Yes, as staff augmentation. Say so if you want a person rather than a milestone we own.' },
      { q: 'Do you publish US rates?', a: 'No. The quote follows the milestone.' },
      { q: 'Which apps should I read?', a: 'Moonlight, Lumora, and ROXCLUB.' },
    ],
    studies: ['/case-studies/moonlight', '/case-studies/lumora', '/case-studies/roxclub'],
  },
  '/usa/web-development': {
    title: 'Web Development for US Companies | H&B',
    description:
      'Custom websites and web apps for US teams, built in Islamabad and reviewed on US mornings. React and Next.js, in your accounts. Get a free quote in 24 hours.',
    headline: 'Web development for US companies',
    lead:
      'US web briefs we accept are products or marketing sites with a defined action. The Islamabad team builds them. You review in a US morning, which is evening at D-12 Markaz. The staging link is yours to open without a guided tour.',
    sections: [
      {
        heading: 'How US web projects run',
        body: 'We write the page map and the thing a visitor must be able to finish. Lead, signup, checkout, or an internal tool. Sangtrash shows a store with an admin the owner runs. Pyncode AI shows a marketing site tied to a real dashboard. A US startup does not inherit those information architectures. They show that the studio ships web software, not only pictures of it.\n\nAccess sits in your accounts. We will not leave a production US site on a personal login that walks out with a contractor.',
      },
      {
        heading: 'Time-zone overlap',
        body: 'A 10:00am Eastern review is 8:00pm in Islamabad. That is sustainable a few times a week. Daily ceremony at that hour is not, so status is written. You read it with coffee. We are asleep, which is the advantage, as long as the note is specific.',
      },
      {
        heading: 'Stack',
        body: 'Next.js or React for the interface. Node.js for the application server. Python if the job is data. AWS when the environment must be operable by whoever you hire next in the US. Analytics and the contact path are part of launch. A form that does not reach a person is not done.',
      },
      {
        heading: 'What affects the cost',
        body: 'Accounts, permissions, a catalog, and third-party APIs. A marketing site with five pages is a smaller quote than a portal. No public US web price. Get a free quote in 24 hours.',
      },
    ],
    faqs: [
      { q: 'Can you match a US design system we already have?', a: 'Yes. Bring it. We will not redraw your brand for sport.' },
      { q: 'Do you deploy to our cloud?', a: 'Yes. The account should be yours.' },
      { q: 'What time are reviews?', a: 'US morning, Islamabad evening, on a cadence we fix.' },
      { q: 'Which studies are web?', a: 'Sangtrash and Pyncode AI.' },
      { q: 'How do we start?', a: 'Contact the studio. Reply within 24 hours. No rate card.' },
    ],
    studies: ['/case-studies/sangtrash', '/case-studies/pyncode-ai'],
  },
  '/usa/ui-ux-design': {
    title: 'UI/UX Design for US Products | H&B',
    description:
      'UI/UX design for US products in Figma, critiqued on US mornings and ready to build in Flutter or React from D-12. Get a free quote in 24 hours.',
    headline: 'UI/UX design for US products',
    lead:
      'US design work here is a Figma file a founder can critique at breakfast and an engineer can build after. The critique is on your morning. The drawing happens in Islamabad during our day, which is your night.',
    sections: [
      {
        heading: 'How US design projects run',
        body: 'We pick the flows in the first release and ignore the rest until those flows are obvious. A seed-stage product does not need a library for screens that will not ship. ROXCLUB moved from Figma to a Flutter athlete app inside one team. That is the standard. If you have your own engineers, the file is organised so they are not guessing spacing from a flattened export.\n\nWe design in the components the build will use. Flutter constraints and web constraints are different. The quote says which one this file is for.',
      },
      {
        heading: 'Time-zone overlap',
        body: 'Comments can land overnight our time and be resolved before your next morning. Live working sessions are Eastern late morning or a shorter Pacific slot. We do not book a three-hour workshop at 11:00pm Islamabad and call it collaboration.',
      },
      {
        heading: 'What the file contains',
        body: 'The agreed flows, type and colour for this product, and the components those flows use. Moonlight, Lumora, and ROXCLUB show three moods: a calm ritual, a night reader, and a competitive athlete. They are references for range. Your users get a structure based on their task, not a mood copied from a wellness app.',
      },
      {
        heading: 'What affects the cost',
        body: 'Number of roles and flows, not the number of decorative frames. A research round is extra scope. Get a free quote in 24 hours. Phone and WhatsApp: +923439024736.',
      },
    ],
    faqs: [
      { q: 'Will our US engineers understand the file?', a: 'Yes. It is structured for implementation, with the target stack named.' },
      { q: 'Can you also build it?', a: 'Yes. Design-only is available if your team will build.' },
      { q: 'When do we meet?', a: 'Your morning, our evening, a few times a week.' },
      { q: 'Do you user-test?', a: 'When the scope includes it. A first release often starts with your own staff.' },
      { q: 'Is there a per-screen price?', a: 'No. We quote the flows.' },
    ],
    studies: ['/case-studies/roxclub', '/case-studies/moonlight', '/case-studies/lumora'],
  },
  '/uk/app-development': {
    title: 'App Development for UK Companies | H&B',
    description:
      'iOS and Android apps for UK companies, reviewed in British daytime and built in Islamabad. Flutter or React Native. Get a free quote in 24 hours.',
    headline: 'App development for UK companies',
    lead:
      'UK app projects are reviewed in a British afternoon, which is early evening in Islamabad in winter and late afternoon in summer. The stores, the copy, and the data questions are handled in that window. The build is in D-12 Markaz.',
    sections: [
      {
        heading: 'How UK app projects run',
        body: 'We write who the UK user is and what they repeat. A commuter opening a night-time story is a different app from an athlete logging a session. Lumora and ROXCLUB are those two kinds of product. Moonlight is the third: a daily ritual with subscriptions. None is offered as a UK client. They show the release path: design, Flutter, both stores.\n\nYou keep the developer accounts. Listing text uses the spelling and the support promise your UK users will see. We do not ship American store copy and hope nobody notices.',
      },
      {
        heading: 'Time-zone overlap',
        body: 'Noon in the UK is 5:00pm Pakistan in winter and 4:00pm in summer. That is the critique hour. Store review messages from Apple can arrive outside it. They are picked up at the start of our next day and summarised before your afternoon.',
      },
      {
        heading: 'Stack',
        body: 'Flutter for a shared interface. React Native if you need the app nearer a React site. Node.js or Python on the server. Firebase only when a custom API would be theatre, as it was acceptable for Lumora’s content and accounts. AWS when you need a backend your UK team can audit. Data handling is described in the scope if your counsel needs it.',
      },
      {
        heading: 'What affects the cost',
        body: 'Platforms, media, payments, and any privacy review you require before launch. No sterling price list. Get a free quote in 24 hours.',
      },
    ],
    faqs: [
      { q: 'Do you submit to both UK storefronts?', a: 'Yes, when both stores are in scope. You own the accounts.' },
      { q: 'Can you work with our DPA?', a: 'Bring it. We will say what access the build actually needs.' },
      { q: 'What time is the weekly review?', a: 'UK midday into afternoon.' },
      { q: 'Which apps are the references?', a: 'Lumora, Moonlight, and ROXCLUB.' },
      { q: 'How are fees shared?', a: 'In the quote, after the milestone is clear. Not on this page.' },
    ],
    studies: ['/case-studies/lumora', '/case-studies/moonlight', '/case-studies/roxclub'],
  },
  '/uk/web-development': {
    title: 'Web Development for UK Companies | H&B',
    description:
      'Websites and web apps for UK companies from an Islamabad studio. Reviews sit in UK daytime. React or Next.js builds. Get a free quote in 24 hours.',
    headline: 'Web development for UK companies',
    lead:
      'A UK website or web app from H&B is built in Islamabad and signed off in British working hours. The page says what you do, in the spelling your customers use, and the form reaches a person. That is the minimum. Portals and catalogs are larger, and they are quoted as larger.',
    sections: [
      {
        heading: 'How UK web projects run',
        body: 'We map the pages and the enquiry or account task. Sangtrash is the reference for a store a non-developer can run. Pyncode AI is the reference for a site that has to explain a software product and collect a lead. A UK professional firm, a shop, and a SaaS marketing site do not share a template. The studio habit they share is a staging link you can click without us on the line.\n\nHosting credentials stay with you. If a UK review asks where data sits, the answer is in the scope, not invented on a sales call.',
      },
      {
        heading: 'Time-zone overlap',
        body: 'Late morning and early afternoon UK time is afternoon in Islamabad. Content you approve at 3:00pm London can be on staging before we close. Questions you send at 6:00pm your time wait until our next morning, and the note says that so you are not watching a silent channel.',
      },
      {
        heading: 'Stack',
        body: 'Next.js or React. Node.js for server behaviour. Python for imports and reports. AWS if the site is really an application. We will tell you if a smaller site is enough. Custom software is the wrong spend for a five-page explanation of a service.',
      },
      {
        heading: 'What affects the cost',
        body: 'Page count is a weak predictor. Accounts, a catalog, two languages, and a CRM connection are the real movers. Get a free quote in 24 hours. +923439024736.',
      },
    ],
    faqs: [
      { q: 'Will the copy be British English?', a: 'Yes, when the audience is in the UK. Say if you also need another variant.' },
      { q: 'Can our agency supply the design?', a: 'Yes. We can build from a file, or design and build.' },
      { q: 'Where do you host?', a: 'In an account you own. The provider is part of the quote.' },
      { q: 'What web work can I see?', a: 'Sangtrash and Pyncode AI.' },
      { q: 'Do you list prices?', a: 'No. Send the page map. We reply within 24 hours.' },
    ],
    studies: ['/case-studies/sangtrash', '/case-studies/pyncode-ai'],
  },
  '/uk/ui-ux-design': {
    title: 'UI/UX Design for UK Products | H&B',
    description:
      'UI/UX design for UK products in Figma, reviewed in UK daytime and built to ship in Flutter or on the web from Islamabad. Get a free quote in 24 hours.',
    headline: 'UI/UX design for UK products',
    lead:
      'UK interface work is a Figma critique in your afternoon and a file that respects the words your users actually read. Dates, spelling, and the support hour you promise are design content, not a tidy-up at the end.',
    sections: [
      {
        heading: 'How UK design projects run',
        body: 'We design the task first. If the task is trust, a UK professional-services page needs proof and a human contact, not a gradient hero. If the task is a nightly habit, Lumora’s reader is a better reference than a dashboard. ROXCLUB is the reference when the person is in a hurry. We pick the reference in the kickoff so the mood is a decision.\n\nThe file is built to the stack you will ship. A UK team that already has React engineers gets web constraints. A team that wants both stores gets Flutter constraints. Mixing them in one artboard is how the build slips.',
      },
      {
        heading: 'Time-zone overlap',
        body: 'Critiques sit between late morning and mid-afternoon UK, which is still a civilised hour in Islamabad. Frame comments after you leave the office are answered at the start of our next day and waiting when you return.',
      },
      {
        heading: 'What you can take away',
        body: 'Flows for the first release, a small component set, and notes on what was left out. Design without that last list turns into endless frames. If you want us to implement, the same studio does. If not, your team gets a file they can build.',
      },
      {
        heading: 'What affects the cost',
        body: 'Roles, flows, and whether we are redesigning a live product or starting clean. No per-frame tariff. Get a free quote in 24 hours.',
      },
    ],
    faqs: [
      { q: 'Do you follow an existing UK brand guide?', a: 'Yes. Send it before the first frames.' },
      { q: 'Can the critique be recorded?', a: 'Yes, if someone on your side cannot attend the overlap.' },
      { q: 'Is accessibility part of the file?', a: 'Contrast, type size, and labels for the screens we design are part of the work. A formal audit is a separate scope.' },
      { q: 'Which products show the design range?', a: 'Lumora, ROXCLUB, and Moonlight.' },
      { q: 'How do we commission it?', a: 'Contact the studio. We reply within 24 hours with the flows we heard.' },
    ],
    studies: ['/case-studies/lumora', '/case-studies/roxclub', '/case-studies/moonlight'],
  },
  '/australia/app-development': {
    title: 'App Development for Australian Companies | H&B',
    description:
      'iOS and Android apps for Australian companies, built in Islamabad. Reviews are set for Sydney or Perth daytime. Get a free quote in 24 hours.',
    headline: 'App development for Australian companies',
    lead:
      'Australian app work cannot pretend a 9:00am Sydney standup is convenient in Islamabad. That call is 4:00am at D-12 Markaz. We review later in the Australian morning, or from Perth, where 11:00am is 8:00am in Pakistan. The engineering still happens here.',
    sections: [
      {
        heading: 'How Australian app projects run',
        body: 'The milestone is an installable build of one loop, plus the store path. Flutter is the usual client, so a Melbourne user and a Perth user are not waiting on two codebases. Moonlight, Lumora, and ROXCLUB are the public apps. They were not built for Australian companies. Use them to judge finish and structure, not to borrow a market claim.\n\nYou hold the Apple and Google accounts. Screenshot sets and the age rating are prepared with the Australian storefront in mind when that is where you publish.',
      },
      {
        heading: 'Time-zone overlap',
        body: 'East coast: aim for late morning or early afternoon AEST, which is early day in Islamabad. Perth: late morning AWST is a normal Islamabad start. We would rather move the meeting than burn a night shift and call it service. Written build notes cover the Australian afternoon after we have closed.',
      },
      {
        heading: 'Stack',
        body: 'Flutter, or React Native if your Australian web team must share more code. Node.js or Python for the API. AWS in an account your company owns so a later local hire is not locked out. Push notifications, offline media, and payments are quoted only if the first release needs them.',
      },
      {
        heading: 'What affects the cost',
        body: 'The same product factors as anywhere: stores, accounts, media, live features. The time zone does not add a line item we publish. Get a free quote in 24 hours.',
      },
    ],
    faqs: [
      { q: 'Can you do a daily Sydney standup at 9?', a: 'That is 4:00am in Islamabad. We will propose a later east-coast slot or a Perth-friendly hour.' },
      { q: 'Do you fly to Australia?', a: 'No. Delivery is remote from Office 256, Swiss Center, D-12 Markaz.' },
      { q: 'Who submits the app?', a: 'We do, on your accounts, when submission is in scope.' },
      { q: 'Which studies matter?', a: 'Moonlight, Lumora, ROXCLUB.' },
      { q: 'Where is the price?', a: 'In the quote after we know the milestone. Reply within 24 hours.' },
    ],
    studies: ['/case-studies/moonlight', '/case-studies/lumora', '/case-studies/roxclub'],
  },
  '/australia/web-development': {
    title: 'Web Development for Australian Companies | H&B',
    description:
      'Websites and web apps for Australian companies, built in Islamabad and reviewed on Australian late mornings from D-12. Get a free quote in 24 hours.',
    headline: 'Web development for Australian companies',
    lead:
      'Australian web projects are signed off when Sydney, Melbourne, or Brisbane is late morning, which is the opening of the Islamabad day. Perth can meet earlier. The site or web app is built at Swiss Center and opened by you on a staging link.',
    sections: [
      {
        heading: 'How Australian web projects run',
        body: 'We separate a brochure site from a system. A contractor who needs a clear service page is not sold a portal. A retailer who must add products without a developer gets an admin, the way Sangtrash does. A software company that needs the site to explain a dashboard gets a structure closer to Pyncode AI. Those two studies are the web proof. They are not Australian brands.\n\nIf the brief is estimating or a bill of quantities, say so. That is construction software, quoted apart from the marketing site so the workshop does not blur.',
      },
      {
        heading: 'Time-zone overlap',
        body: '1:00pm in Sydney is 8:00am in Islamabad. That is a good review. Content sent during an Australian afternoon is handled the next Islamabad morning and is often waiting before your following day starts, because we are five hours behind the east coast. Perth’s three-hour gap makes same-day edits easier.',
      },
      {
        heading: 'Stack',
        body: 'React or Next.js. Node.js or Python where there is an application, not just pages. AWS when you want hosting you can hand to an Australian developer later. Forms are tested to a real inbox or WhatsApp. We do not launch a contact page that only looks finished.',
      },
      {
        heading: 'What affects the cost',
        body: 'Catalog rules, accounts, and integrations. A simple service site stays simple if you let it. Get a free quote in 24 hours on the contact page or +923439024736.',
      },
    ],
    faqs: [
      { q: 'Can a Sydney team review in their morning?', a: 'Late morning yes. 9:00am Sydney is too early in Islamabad to be the standing meeting.' },
      { q: 'Do you build stores?', a: 'Yes. Sangtrash is the example of an owner-run catalog.' },
      { q: 'Is construction software the same quote?', a: 'No. Estimating and BOQ work is scoped separately.' },
      { q: 'Who owns the site?', a: 'You own the repository and the hosting account.' },
      { q: 'How do we ask for a number?', a: 'Send the brief. There is no public fee. We reply within 24 hours.' },
    ],
    studies: ['/case-studies/sangtrash', '/case-studies/pyncode-ai'],
  },
  '/australia/ui-ux-design': {
    title: 'UI/UX Design for Australian Products | H&B',
    description:
      'UI/UX design for Australian products in Figma, critiqued on east-coast late mornings or on Perth mornings in Islamabad. Get a free quote in 24 hours.',
    headline: 'UI/UX design for Australian products',
    lead:
      'Australian design reviews are booked when your morning overlaps the start of the Islamabad day. The frames are drawn before that call, so the hour is for decisions, not for watching someone move rectangles.',
    sections: [
      {
        heading: 'How Australian design projects run',
        body: 'We lock the flows that earn the first release. A trades business might need a quote request that a person on a job site can finish. A consumer app might need one habit loop. Those are different files. ROXCLUB is the reference for a fast, physical product. Lumora is the reference for a quiet one. Moonlight is the reference for a subscription ritual. We use them as range, then design your task.\n\nThe file names the target: Flutter, React Native, or the web. An Australian team that will build it themselves gets specs they can follow. A team that wants us to build it stays with one studio.',
      },
      {
        heading: 'Time-zone overlap',
        body: 'East coast late morning is early Islamabad. Perth late morning is a comfortable start. We decline a standing dawn call on our side. Comments left during your afternoon are resolved before your next morning because that afternoon is our working day.',
      },
      {
        heading: 'What the engagement produces',
        body: 'Figma flows, a small component set, and a list of what version one will not include. That list keeps the quote honest. Illustration and a full research programme are optional and said so. They are not folded in to make a file look heavier.',
      },
      {
        heading: 'What affects the cost',
        body: 'How many roles touch the product, and whether we are repairing a live interface or starting from a blank file. No Australian design tariff on the site. Get a free quote in 24 hours.',
      },
    ],
    faqs: [
      { q: 'Can our Melbourne developer join the critique?', a: 'Yes. Late morning AEST is the slot that also works in Islamabad.' },
      { q: 'Do you design construction tools?', a: 'Yes, when the brief is an estimator or a BOQ screen. It is scoped as that product.' },
      { q: 'Will you implement the file?', a: 'Yes, or we hand it to your team. The quote says which.' },
      { q: 'What should we look at?', a: 'ROXCLUB, Lumora, and Moonlight for three different interface jobs.' },
      { q: 'How do we start?', a: 'Contact or WhatsApp +923439024736. Reply within 24 hours.' },
    ],
    studies: ['/case-studies/roxclub', '/case-studies/lumora', '/case-studies/moonlight'],
  },
}
