export const company = { name: 'Oddwebs', founder: 'Goutam Kumar', city: 'Bangalore, India', email: 'goutamdhanani@gmail.com', url: 'https://oddwebs.com' };

export const products = [
  { id: 'odd-ecosys', name: 'Odd Ecosys', category: 'OUTREACH OPERATIONS', stage: 'Working prototype', color: 'sage', icon: 'orbit', tagline: 'Your outreach, in orbit.', description: 'Research, qualify, verify, and personalize. One considered workspace for the journey from a prospect to a conversation.', intro: 'A workspace for teams that want to understand their prospects before reaching out. Odd Ecosys brings lead research, email verification, draft review, campaign operations, and mailbox health into a single pipeline.', features: [['Research with context', 'Import leads, inspect websites, and review qualification signals before deciding who to contact.'], ['Review before sending', 'Generate personalized drafts from a fact bundle, inspect checks, and keep a human approval step in the workflow.'], ['See the operation', 'Manage batches, campaigns, and mailboxes with explicit empty, disconnected, and unavailable states.']], note: 'A working local prototype under active development. Provider connections, live sending, and production access depend on configuration and release checks. Public self-service access is not available yet.' },
  { id: 'odd-form', name: 'Odd Form', category: 'ORDER MANAGEMENT', stage: 'Live application', color: 'lavender', icon: 'form', tagline: 'A clearer flow for every order.', description: 'A dedicated workspace for agency and shop orders. Keep customers, suppliers, order records, and documents together.', intro: 'Odd Form is an order-management platform for agencies and shops. Its published application includes agency sign-in and shop onboarding; the codebase includes order creation, customer and supplier records, and PDF order documents.', features: [['Keep orders organized', 'Create, edit, and review orders in a dedicated shop workflow.'], ['Bring records together', 'Keep customer and supplier information alongside the orders that depend on it.'], ['Take the paperwork with you', 'Generate PDF order documents for the next step in the process.']], note: 'The published application requires a workspace account. Features and access depend on the workspace configuration.', url: 'https://www.oddform.io/' },
  { id: 'oddbroadcast', name: 'Oddbroadcast', category: 'BUSINESS MESSAGING', stage: 'In development', color: 'blue', icon: 'broadcast', tagline: 'Every message, more considered.', description: 'A WhatsApp business-messaging platform in development, bringing templates, campaigns, conversations, and consent into focus.', intro: 'Oddbroadcast is our business-messaging project, for shops and growing teams. The initial version brings together shop workspaces, approved-template campaigns, contact consent, delivery events, and wallet accounting.', features: [['Build around consent', 'The implementation tracks opt-in context and suppression, and rechecks eligibility before dispatch.'], ['Understand each campaign', 'Template selection, audience preparation, and per-recipient outcomes are part of the development workflow.'], ['Connect the operation', 'Messaging, number health, and billing are being brought into a shared business workspace.']], note: 'Initial version in development; not publicly released. Live messaging depends on provider credentials, approvals, and end-to-end release verification.' },
  {
    id: 'kesari',
    name: 'Kesari',
    category: 'EVENTS & TICKETING',
    stage: 'Live website',
    color: 'kesari',
    tagline: 'The Memory Studio',
    description: 'A live events platform for a Bengaluru venue. Discover gigs, browse the studio lineup, and book passes.',
    intro: 'Kesari brings the lineup at The Memory Studio online, from acoustic gigs and open mics to workshops. Guests can browse shows, check event details, and book passes in one place.',
    features: [
      ['Discover shows', 'Browse the upcoming lineup by category, including comedy, open mics, jam sessions, and workshops.'],
      ['Book passes', 'See show details and find the ticket options available for each event.'],
      ['Host an event', 'Explore studio bookings, artist bookings, and event add-ons.'],
    ],
    note: 'Public event website for Kesari – The Memory Studio in Koramangala, Bengaluru.',
    url: 'https://thekesari.com/',
  },
];

export const works = [
  { name: 'OddShoe', type: 'Commerce', image: 'boss-shoes', scene: 'scene-shoe', url: 'https://odd-shoe.vercel.app/', line: 'A bold new dimension for commerce.', description: 'A sneaker storefront demo with sculptural product imagery, collection browsing, wishlist, and shopping-bag interactions.' },
  { name: 'Qitchen', type: 'Hospitality', image: 'qitchen', scene: 'scene-qitchen', url: 'https://project-restro1.vercel.app/', line: 'An appetite for the extraordinary.', description: 'A restaurant experience demo with a menu, reservation interface, editorial pages, and a dark visual identity.' },
  { name: 'Storybook', type: 'Creative', image: 'storybook', scene: 'scene-storybook', url: 'https://oddscene.vercel.app/', line: 'A little wonder, beautifully rendered.', description: 'An illustrated storytelling and storefront experiment with layered scenery and interactive chapters. An independent visual study.' },
  { name: 'OddDoctor', type: 'Product UI', image: 'odddoctor', scene: 'scene-doctor', vector: true, url: 'https://odddoctor-alpha.vercel.app/', line: 'A calmer view of complex information.', description: 'An oral-health interface demo exploring appointment cards, dental mapping, and an approachable mobile dashboard. Uses illustrative data.' },
  { name: 'OddSpace', type: 'Creative', image: 'oddspace', scene: 'scene-space', vector: true, url: 'https://oddspace.vercel.app/', line: 'An interface from another world.', description: 'An interactive space-interface experiment with imagined planets, a catalogue, and cinematic visual exploration. Telemetry is illustrative.' }
];

export const services = [
  { name: 'Websites & commerce', text: 'Distinctive websites, product launches, editorial platforms, and online stores. Designed for the small screen as carefully as the large one.', list: 'Web development · E-commerce · CMS · Landing pages', price: 'From ₹5,000 / $500' },
  { name: 'Software & mobile', text: 'Turn a messy business process into a useful product. Custom SaaS, operational tools, and mobile experiences built around the people using them.', list: 'SaaS engineering · Mobile apps · Internal tools · APIs', price: 'Scoped to your project' },
  { name: 'AI & automation', text: 'Connect information, reduce repetitive work, and keep people in control. Practical AI workflows with explicit checks and review points.', list: 'AI assistants · CRM workflows · Business messaging', price: 'From ₹25,000 / $900' },
  { name: 'Brand & experience', text: 'Give your business a recognizable voice and visual language, from the first impression to the smallest interaction.', list: 'Brand identity · UI/UX · Design systems · Copywriting', price: 'Scoped to your project' },
  { name: 'Search & performance', text: 'Make your site easier to find and easier to use. Technical SEO, structured content, accessibility, and performance improvements.', list: 'Technical SEO · Local SEO · Performance · Accessibility', price: 'From ₹1,500 / $200' },
  { name: 'Interactive experiences', text: 'Create moments people remember. Art-directed product pages, spatial interfaces, and purposeful motion for ambitious brands.', list: 'Interactive 3D · Creative development · Motion design', price: 'Scoped to your project' }
];
