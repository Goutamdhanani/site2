import { kesari } from './content.mjs';

export const websiteRoutes = {
  smallBusiness: '/services/small-business-web-design/',
  contractors: '/services/contractor-web-design/',
  redesign: '/services/website-redesign/',
  restaurants: '/services/restaurant-website-design/',
  cost: '/guides/small-business-website-cost/',
  redesignChecklist: '/guides/website-redesign-checklist/',
  projectBrief: '/guides/website-project-brief-template/',
  storeChecklist: '/guides/ecommerce-launch-checklist/',
  softwareBrief: '/guides/custom-software-project-brief/',
  mobileBrief: '/guides/mobile-app-project-brief/',
  webDevelopment: '/services/web-development/',
  ecommerce: '/services/ecommerce-development/',
  mobile: '/services/mobile-app-development/',
  software: '/services/custom-software-development/',
};

export const websiteQuote = `/contact/?subject=${encodeURIComponent('Websites & commerce')}`;

export const buyingGuides = [
  {
    route: websiteRoutes.redesignChecklist,
    publishedOn: '2026-12-09',
    title: 'Website Redesign Checklist',
    description: 'A practical checklist for redesigning a business website. List existing pages, map changed URLs, and test enquiries and search access before launch.',
    heading: 'Website redesign <em>checklist.</em>',
    lead: 'Before you approve a redesign, list the pages customers already use and decide which parts of the new site you’ll test before it goes live.',
    body: `
      <h2>1. List the pages customers rely on</h2>
      <p>Export your sitemap and list the pages in your navigation. If you use Search Console or analytics, add the landing pages that bring search visits or enquiries. Keep utility pages in view too, such as booking confirmations and information customers need after purchase.</p>
      <p>Give each row an owner and a decision. Can the page keep its address? Do two pages cover the same need? If a URL must change, identify the closest replacement and record the reason.</p>
      <h2>2. Give every changed URL a destination</h2>
      <p>Keep useful URLs when the redesign only changes a layout. When an address changes and there is a clear replacement, use a permanent redirect straight to the final page. Point menus, contextual links and the sitemap at that final URL.</p>
      <dl class="guide-decisions">
        <div><dt>Same page or changed design</dt><dd>Keep the URL. Confirm the updated page loads normally and identifies that address as canonical.</dd></div>
        <div><dt>Old address with a replacement</dt><dd>Send it directly to the replacement. Check that the destination returns HTTP 200 and serves the same reader need.</dd></div>
        <div><dt>Removed with no equivalent</dt><dd>Return an appropriate 404 or 410 and remove links to the retired URL.</dd></div>
      </dl>
      <p>For domain or URL changes, follow <a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes">Google’s site move guidance</a>.</p>
      <h2>3. Run the launch checks on a phone</h2>
      <ul>
        <li>Open the main service pages and complete the path to a call, booking, purchase or enquiry.</li>
        <li>Send one marked test enquiry. Confirm someone receives it and that the form shows the right result.</li>
        <li>Load a renamed page using an old bookmark and verify the final address. Include a URL with a query parameter if your booking or referral links use one.</li>
        <li>Check listing links, titles, canonicals, the sitemap, and public indexing settings. Protect staging and remove any staging-only restrictions from the intended production pages.</li>
      </ul>
      <h2>4. Check again after launch</h2>
      <p>Record the launch date. In Search Console, inspect your important URLs and compare similar periods for the same pages and country. Check booking and lead delivery separately from search traffic. If something drops, verify measurement and the affected URLs before changing the rest of the site.</p>
      <p>Oddwebs applies these checks to its own site. The old address <code>/services/index.html</code> now redirects directly to <a href="/services/">the current services hub</a>. To plan the rest of the redesign, use the <a href="${websiteRoutes.projectBrief}">website project brief template</a> or see our <a href="${websiteRoutes.redesign}">website redesign services</a>.</p>`,
  },
  {
    route: websiteRoutes.projectBrief,
    publishedOn: '2026-12-09',
    title: 'Website Project Brief Template',
    description: 'Copy a website project brief that covers your audience, pages, integrations, content, account access and launch checks. Use it to compare project quotes.',
    heading: 'Website project <em>brief template.</em>',
    lead: 'Send the same brief to every developer you’re considering. A clear first release makes it easier to compare what each team will build, what you’ll provide, and how you’ll approve the work.',
    body: `
      <h2>Copy this project brief</h2>
      <pre class="guide-template">Business and existing website:
Primary audience and markets:
What visitors should do on the site:
Pages or templates needed for launch:
Content and photos we already have:
Who writes, edits and approves content:
Bookings, forms, payments or integrations:
Pages and URLs we need to keep:
Deadline and reason for that date:
Who owns domain, hosting and tool accounts:
How we’ll verify the site is ready:
Ideas we can release later:</pre>
      <h2>Show what counts as finished</h2>
      <p>For a venue, a useful first release could show the next few events, let guests check the date and venue, and link to the existing ticket provider. Decide what a staff member needs to edit when a date changes, and who handles ticket questions. <a href="${kesari.route}">See how the live Kesari site presents its lineup and ticket action.</a></p>
      <p>A service business might need one form that routes each enquiry to the right person. Provide the fields you need, where the enquiry should arrive and how you’ll test a successful delivery. A store can list its checkout provider, product variants and the regions it ships to.</p>
      <h2>Ask for line items you can compare</h2>
      <p>Request a written scope that separates design and development, content work, third-party charges, revisions, launch and support. If two quotes include different account ownership or support terms, ask for those details in writing before you select a proposal.</p>
      <p>For an existing site, add the <a href="${websiteRoutes.redesignChecklist}">redesign launch checklist</a> to the scope. Use the <a href="${websiteRoutes.cost}">small business website cost guide</a> to decide which features belong in the first release.</p>`,
  },
  {
    route: websiteRoutes.storeChecklist,
    publishedOn: '2026-12-09',
    title: 'Ecommerce Launch Checklist',
    description: 'Test a complete online store order before launch, including products, checkout, shipping, order emails, fulfilment and refunds.',
    heading: 'Ecommerce launch <em>checklist.</em>',
    lead: 'Test one full order before opening the store. Start on a product page and follow the order through payment, confirmation, fulfilment and refund.',
    quoteSubject: 'Ecommerce development',
    body: `
      <h2>Give the test order an owner</h2>
      <p>Have one person place the order and another handle it the way the store team will after launch. Use the payment provider’s test mode when available. Pick a realistic product variant, delivery address, and payment method. Record the order ID so the team can compare what the shopper saw with what arrived in the admin.</p>
      <dl class="guide-decisions">
        <div><dt>Product to cart</dt><dd>Confirm the correct variant, price, currency and available quantity at each step. Try an unavailable variant and check that the store explains next options.</dd></div>
        <div><dt>Cart to payment</dt><dd>On a phone, check address entry, delivery options, shipping cost, discounts and the total before payment. Test one valid address in each supported region and one outside your delivery area.</dd></div>
        <div><dt>Payment to order</dt><dd>Confirm the customer sees a single confirmation and the store receives a single order. In test mode, also try a failed payment and verify that the shopper can recover.</dd></div>
        <div><dt>Fulfilment to refund</dt><dd>Check the order details, customer emails, stock updates, shipment steps, and one refund. Record who handles exceptions and where those requests arrive.</dd></div>
      </dl>
      <h2>Write down what should happen on launch day</h2>
      <p>Agree which currencies and delivery regions staff will support, which test settings need switching, who controls the payment and domain accounts, and how to pause checkout if orders fail. Decide how you’ll match paid orders to the store’s tracking before relying on conversion reports.</p>
      <p>If a store changes platforms, check the important product and category URLs using the <a href="${websiteRoutes.redesignChecklist}">redesign checklist</a>. Keep the first release in scope by agreeing which steps are part of the <a href="${websiteRoutes.ecommerce}">ecommerce development project</a>.</p>`,
  },
  {
    route: websiteRoutes.softwareBrief,
    publishedOn: '2026-12-09',
    title: 'Custom Software Project Brief',
    description: 'Scope a custom software project with a workflow brief covering people, permissions, data, integrations, exceptions and acceptance tests.',
    heading: 'Custom software <em>project brief.</em>',
    lead: 'Bring one real workflow to the first project call. Show where it starts, who handles each step, and the exceptions your team has to resolve.',
    quoteSubject: 'Custom software development',
    body: `
      <h2>Describe the current process in one example</h2>
      <p>Pick a task such as approving a quote, processing a return, or updating a customer record. Share a sanitized example of what arrives, which tools the team opens, what gets approved, and where the result is recorded. Note the step that takes the most staff time or creates the most follow-up work.</p>
      <h2>Copy this workflow brief</h2>
      <pre class="guide-template">Process and trigger:
People who act or approve:
Information they need:
What each role can view or change:
Records or tools that must stay in sync:
Typical exception and who handles it:
Existing data we need to move:
What the first release must do:
One test that proves the workflow is ready:</pre>
      <h2>Turn one exception into an acceptance test</h2>
      <p>Suppose a staff member submits an order that requires approval. Ask what happens when the approver is away, the details change after approval, or a required record is missing. For the first release, agree which of those cases the system needs to handle and write down what the user should see at each step.</p>
      <h2>Agree who owns the data and handover</h2>
      <p>List the accounts or integrations the team already owns. Decide what data will move, how the team will verify the migration, and who will make changes after launch. An integration, data migration and ongoing support can each affect the written scope.</p>
      <p>Use the brief to discuss a <a href="${websiteRoutes.software}">custom software build</a>. If staff need to complete the main task from a phone, include their device and working conditions in the <a href="${websiteRoutes.mobile}">mobile app scope</a>.</p>`,
  },
  {
    route: websiteRoutes.mobileBrief,
    publishedOn: '2026-12-09',
    title: 'Mobile App Project Brief and MVP Checklist',
    description: 'Scope a first mobile app release with a copyable brief for devices, permissions, connectivity, test users, and handoff.',
    heading: 'Mobile app <em>project brief.</em>',
    lead: 'Define one complete job for the first release. Then test that job on a real phone, including what happens when permissions are denied or the connection drops.',
    quoteSubject: 'Mobile app development',
    body: `
      <h2>Start with the task people will do on a phone</h2>
      <p>Choose one group of users, what brings them to the app, and what they need to finish. For example, a field technician might photograph a completed job and submit it for review. That flow defines the screens and raises questions about camera access, drafts and uploads in a weak signal area.</p>
      <dl class="guide-decisions">
        <div><dt>Permission denied</dt><dd>Say what the user can still do, such as typing notes or attaching an existing photo. Test how the app explains the limitation.</dd></div>
        <div><dt>Connection lost during the job</dt><dd>Decide what the app saves locally, how it shows what is still pending, and what should happen when the connection returns.</dd></div>
        <div><dt>A user retries the same action</dt><dd>Agree how the app confirms the existing submission or lets the user retry without creating a second record.</dd></div>
      </dl>
      <h2>Copy the brief for your first release</h2>
      <pre class="guide-template">Who will use the app and where:
One task the first version must complete:
Target devices and operating systems:
Required permissions and fallback when denied:
What must work with a weak or missing connection:
Accounts, data, and systems the app uses:
People who will test before launch:
One success test and one failure test:
Who owns the developer accounts and release:
Features we can review after the pilot:</pre>
      <h2>Choose how your test group will get the app</h2>
      <p>Agree who will distribute the first build and collect feedback. Apple provides <a href="https://developer.apple.com/testflight/">TestFlight</a> for beta testing. For Android, check <a href="https://support.google.com/googleplay/android-developer/answer/9845334">Google Play’s testing options</a>. Decide who owns the accounts, release assets and updates before work begins.</p>
      <p>Use the brief to start a <a href="${websiteRoutes.mobile}">mobile app development project</a>. For staff approvals, shared records or a separate dashboard, also outline those workflows in the <a href="${websiteRoutes.softwareBrief}">custom software project brief</a>.</p>`,
  },
];

export const developmentPages = [
  {
    route: websiteRoutes.webDevelopment,
    title: 'Web Development Company for the US & Canada',
    description: 'Custom web development for US and Canadian teams. Build a marketing site, CMS, or redesign with a written scope and handoff from Oddwebs.',
    label: 'CUSTOM WEBSITES & CMS',
    heading: 'Web development <br><em>services.</em>',
    lead: 'Oddwebs is a founder-led web development company building custom websites for teams in the United States and Canada. Work directly with the studio on a new site, a redesign, or a website your staff can update.',
    quoteSubject: 'Web development',
    body: `
      <h2>Build around the job the website needs to do</h2>
      <p>For a B2B company, the job may be helping buyers compare services and request a demo. For a professional firm, it may be giving editors control over service pages and resource libraries. We plan the page structure and priority user journeys around that job, then decide which pages and integrations belong in the first release.</p>
      <ul>
        <li><strong>Custom website development.</strong> Build responsive pages and reusable components for recurring content like services, case studies, and articles.</li>
        <li><strong>Content management.</strong> Define the page types your staff should edit, who can publish, and what content needs to move from the current site.</li>
        <li><strong>Website redesign and migration.</strong> Identify URLs that still earn traffic, map redirects for changed pages, and test forms and analytics before launch.</li>
        <li><strong>Business integrations.</strong> Scope enquiry routing, booking tools, and CRM connections around the systems your team already uses.</li>
      </ul>

      <h2>See how a live site handles a real workflow</h2>
      <p>We built <a href="${kesari.route}">Kesari’s live event and ticketing website</a>. See how its featured shows, studio lineup, and event details guide visitors toward booking.</p>

      <h2>Plan your web development quote</h2>
      <p>Share your current URL if you have one, the audiences you serve, the content you want staff to maintain, and the integrations the site needs. Before development starts, we agree on review dates, who will manage hosting and domain access, and a written quote in USD.</p>
      <p>Use the <a href="${websiteRoutes.projectBrief}">website project brief template</a> to outline a new build. For an existing site, see our <a href="${websiteRoutes.redesign}">website redesign service</a> or review the <a href="${websiteRoutes.redesignChecklist}">launch checklist</a>.</p>
      <p>For a store, explore <a href="${websiteRoutes.ecommerce}">ecommerce website development</a>. For a business workflow with accounts and data, see <a href="${websiteRoutes.software}">custom software development</a>.</p>`,
  },
  {
    route: websiteRoutes.ecommerce,
    title: 'Ecommerce Website Development for the US & Canada',
    description: 'Ecommerce website development for US and Canadian businesses. Scope your catalog, storefront, checkout, shipping, and order workflows with Oddwebs.',
    label: 'ONLINE STORES',
    heading: 'Ecommerce website <br><em>development.</em>',
    lead: 'Oddwebs builds and redesigns ecommerce websites for US and Canadian businesses. We plan how buyers find products and check out, and how your team maintains products and handles orders after launch.',
    quoteSubject: 'Ecommerce development',
    body: `
      <h2>Build a storefront that fits your catalog</h2>
      <p>A focused collection may need a handful of well-organized product pages. A larger catalog may need filters, product variants, stock states, and a way for staff to update products in bulk. Decide which of those jobs your current platform already handles before scoping custom work.</p>
      <ul>
        <li><strong>Product discovery.</strong> Plan collections, product details, search, and mobile browsing so buyers can find and compare the right items.</li>
        <li><strong>Checkout and fulfillment.</strong> Scope payment providers, delivery or pickup options, order confirmation, and what your staff needs to see when an order arrives.</li>
        <li><strong>Store migration.</strong> Decide what product data and categories will move, map changed URLs, and test stock and order flows while the old store is still available.</li>
      </ul>

      <h2>Get the US and Canadian buying details right</h2>
      <p>Tell us where you sell and ship, what prices customers should see in USD or CAD, and which payment and fulfillment services you already use. We can scope the address formats, shipping rules, and storefront tax settings your team supplies. Before launch, test representative orders for each region you plan to serve.</p>

      <h2>Explore the storefront experience</h2>
      <p><a href="/#project-oddshoe">OddShoe</a> is our interactive storefront demo for collection browsing, wishlists, and shopping-bag behavior. For the operational side, <a href="/products/odd-form/">Odd Form</a> is a live application for managing orders, customer and supplier records, and order documents.</p>

      <h2>Get a quote for your store</h2>
      <p>Use the <a href="${websiteRoutes.storeChecklist}">ecommerce launch checklist</a> to turn checkout, shipping, order handling, and refund requirements into tests for your scope.</p>
      <p>Share your catalog size, current store URL or product data, sales regions, and any inventory or shipping tools the site needs to connect. We’ll use these details to scope the storefront and integrations and prepare a written quote in USD. For a site without checkout, see our <a href="${websiteRoutes.webDevelopment}">web development services</a>.</p>`,
  },
  {
    route: websiteRoutes.mobile,
    title: 'Mobile App Development for the US & Canada',
    description: 'Mobile app development for US and Canadian teams. Plan an iOS or Android app, prototype the main workflow, and scope testing and release with Oddwebs.',
    label: 'IOS & ANDROID',
    heading: 'Mobile app <br><em>development.</em>',
    lead: 'Oddwebs provides mobile app development for founders and businesses in the US and Canada. We can help you plan a first release, design the mobile experience, or build around a product or backend you already use.',
    quoteSubject: 'Mobile app development',
    body: `
      <h2>Start with the workflow people need on a phone</h2>
      <p>A customer may need to book an appointment or check an order. A field worker may need to capture updates while away from a desk. We identify that core task, then scope the screens, permissions, connectivity, and data required for it to work reliably.</p>
      <ul>
        <li><strong>Prototype the first version.</strong> Map onboarding, navigation, and empty or error states before committing to a larger build.</li>
        <li><strong>Choose the platforms for your users.</strong> Decide whether to launch on iOS, Android, or both. Discuss device features, offline needs, and whether a shared codebase fits the scope.</li>
        <li><strong>Connect the app to your systems.</strong> Plan authentication, APIs, notifications, or operational dashboards as required by the project.</li>
        <li><strong>Prepare for launch.</strong> Agree on target devices, acceptance tests, store assets, who controls the developer accounts, and who will handle updates.</li>
      </ul>

      <h2>Inspect a mobile interface example</h2>
      <p><a href="/#project-odddoctor">OddDoctor</a> is a public product interface demo that explores appointment cards and an oral-health dashboard using illustrative data. It shows how we organize several tasks into a small-screen interface.</p>

      <h2>Scope the first release and get a quote</h2>
      <p>Use the <a href="${websiteRoutes.mobileBrief}">mobile app project brief</a> to outline the first task, device coverage, and tests for a pilot.</p>
      <p>Send the main task users need to complete, which platforms matter, and any existing designs or API documentation. Include your time zone and who will review milestones. We’ll agree on the features for your first release and provide a written quote in USD. For an app that also requires back-office workflows, see <a href="${websiteRoutes.software}">custom software development</a>.</p>`,
  },
  {
    route: websiteRoutes.software,
    title: 'Custom Software Development for the US & Canada',
    description: 'Custom software development for US and Canadian businesses. Build web apps, customer portals, or internal tools around your workflows with Oddwebs.',
    label: 'BUSINESS SOFTWARE & WEB APPS',
    heading: 'Custom software <br><em>development.</em>',
    lead: 'Oddwebs is an independent design and development studio serving teams in the US and Canada. We build web applications, customer portals, and internal tools around how your team works.',
    quoteSubject: 'Custom software development',
    body: `
      <h2>Design around the process your team needs to run</h2>
      <p>We start by walking through an ordinary case and the exceptions. We identify where information enters the system, who approves changes, which records need to stay in sync, and what people need to see to finish their work. That gives us a first release we can test against actual tasks.</p>
      <ul>
        <li><strong>Customer and partner portals.</strong> Give users a way to submit requests, find documents, or track status with the right access for their role.</li>
        <li><strong>Internal applications.</strong> Connect records, dashboards, and approvals for work such as order management, inventory, and reporting.</li>
        <li><strong>Integrations and migration.</strong> Agree which system owns each record, what data to import, and how the team will handle errors, retries, or incomplete records.</li>
      </ul>

      <h2>Review examples of real workflows</h2>
      <p><a href="/products/odd-form/">Odd Form</a> is a live order-management workspace for agencies and shops. Its project scope covers orders, customer and supplier records, and PDF order documents. Our <a href="/work/#private">confidential inventory and point-of-sale project</a> covers product records, barcode workflows, checkout, receipts, returns, and role-based approvals.</p>

      <h2>What we need to quote a software project</h2>
      <p>Start with the <a href="${websiteRoutes.softwareBrief}">custom software project brief</a> to list the roles, systems, exceptions, and checks your first release needs.</p>
      <p>Share the current workflow, user roles, systems involved, and an example of where work slows down. Include any hosting, data retention, or access requirements your team has already agreed on. We’ll use that information to agree on milestones and prepare a written quote in USD. If your first release is mainly for people using phones in the field, see <a href="${websiteRoutes.mobile}">mobile app development</a>.</p>`,
  },
];

export const websitePages = [
  {
    route: websiteRoutes.restaurants,
    title: 'Restaurant Website Design for the US & Canada',
    description: 'Restaurant and venue website design for US and Canadian businesses. Plan mobile menus, hours, location details, reservations, and private events.',
    label: 'RESTAURANTS & VENUES',
    heading: 'Restaurant website <em>design.</em>',
    lead: 'Oddwebs designs websites for restaurants and venues in the US and Canada. Give guests a clear way to check your menu and hours, find the right location, and make a reservation on their phone.',
    quoteSubject: 'Restaurant website design',
    body: `
      <h2>Help guests make a plan</h2>
      <p>Put the menu, hours, address and booking action where a hungry guest can find them quickly. If a location serves different menus at lunch and dinner, name each menu and make it easy to update. For more than one venue, show location-specific details and send the guest to the right booking page.</p>
      <dl class="guide-decisions">
        <div><dt>Menu and hours</dt><dd>Choose who maintains prices, menus and holiday hours. Use readable menu text guests can view on a phone.</dd></div>
        <div><dt>Reservations and ordering</dt><dd>Decide whether guests will reserve a table, order from an existing provider, or call the restaurant. We plan the website link and test that it opens the correct location.</dd></div>
        <div><dt>Private events</dt><dd>Give event organizers a place to see the space, check what the venue handles and ask about a date.</dd></div>
      </dl>
      <h2>See how the pieces fit</h2>
      <p><a href="/#project-qitchen">Qitchen</a> is our restaurant interface demo, with sample menus and a reservation interface. <a href="${kesari.route}">Kesari</a> is a live venue project that organizes featured shows, dates, and ticket booking. The two examples demonstrate different ways visitors decide where to go and what to book.</p>
      <h2>What to send for a quote</h2>
      <p>Send your location or locations, a current menu, the booking or ordering tools you use, and a few recent photos you can publish. Tell us what staff need to edit and which guest action matters most. If you're replacing an existing site, include the current URL and see our <a href="${websiteRoutes.redesign}">website redesign service</a>.</p>`,
  },
  {
    route: websiteRoutes.redesign,
    title: 'Website Redesign Services for the US & Canada',
    description: 'Redesign an existing website with Oddwebs. Plan content updates, URL redirects, mobile usability, enquiry forms, and a tested launch for your US or Canadian business.',
    label: 'WEBSITE REDESIGN',
    heading: 'Website redesign <em>services.</em>',
    lead: 'For US and Canadian teams with a site that’s hard to use or update. Oddwebs plans the redesign around the pages customers use, the changes your staff need to make, and the actions that bring in business.',
    quoteSubject: 'Website redesign',
    body: `
      <h2>Decide what to keep before drawing the new site</h2>
      <p>We review the existing site with you and identify where visitors get stuck, which pages still support sales or enquiries, and what the team struggles to edit. We agree on the first release and which copy, photos, and integrations it needs.</p>
      <h2>Plan the cutover</h2>
      <ul>
        <li><strong>Pages and addresses.</strong> Keep useful URLs and plan permanent redirects to a relevant replacement when a URL moves.</li>
        <li><strong>Content and ownership.</strong> Agree what gets rewritten, what moves over, and who will own the domain, hosting, and editing accounts.</li>
        <li><strong>Customer journeys.</strong> Test the mobile path to a call, enquiry, booking, or checkout. Confirm that requests reach the person who follows up.</li>
      </ul>
      <h2>See one of the checks on this site</h2>
      <p>When we redesigned Oddwebs, we kept the address of the <a href="/services/">services hub</a> as the canonical page and redirected its old <code>/services/index.html</code> variant to it. That is the kind of check you can repeat with a bookmark before signing off on a launch.</p>
      <h2>Get a quote for your redesign</h2>
      <p>Share your current address, the pages or tools you need to keep, and an example of what gets in a customer’s way. We’ll scope the first release and provide a written quote in USD. Use the <a href="${websiteRoutes.redesignChecklist}">redesign checklist</a> to prepare for the conversation.</p>`,
  },
  {
    route: websiteRoutes.smallBusiness,
    title: 'Small Business Web Design for the US & Canada',
    description: 'Get a new or redesigned small business website. Oddwebs works remotely with US and Canadian businesses, with mobile-first design and a quote for your scope.',
    label: 'DESIGN & DEVELOPMENT',
    heading: 'Small business <br><em>web design.</em>',
    lead: 'Oddwebs builds and redesigns websites for small businesses in the United States and Canada. Work directly with founder Goutam Kumar from the first discussion through launch.',
    body: `
      <h2>Give customers a clear next step</h2>
      <p>A strong small business website tells customers what you do, who you serve, and how to reach you. A single page can be enough for a new offer or a business with one main service. Give services separate pages when customers need different information before they call, book, or ask for an estimate.</p>
      <p>We agree on the page structure, what content you already have, and how enquiries should reach you before development starts. The scope can include mobile-friendly layouts, enquiry forms, links to your booking system, page metadata, and launch checks for the pages we build.</p>

      <h2>Design for the towns you serve</h2>
      <p>A business in a smaller market often serves several nearby communities. Use the website to explain where you travel or deliver, how customers book, and when seasonal hours change. Show real project photos and name the areas you actually serve. For field crews that need calls and estimate requests, see our <a href="${websiteRoutes.contractors}">contractor web design service</a>.</p>

      <h2>Keep what works in a redesign</h2>
      <p>If you have an existing site, share the pages that still bring enquiries or appear in search. We can plan which URLs should stay, which pages need redirects, and how to check calls, forms, and booking links after the switch. Share access requirements early so hosting, domain, and editing responsibilities can go into the quote.</p>

      <h2>Work directly with the studio</h2>
      <p>We agree on a review schedule, share written project updates, and provide a written quote in USD. For examples, explore <a href="/work/">our selected work</a> or read <a href="${kesari.route}">how we built Kesari’s event and ticketing website</a>.</p>
      <p>Comparing proposals? Use our <a href="${websiteRoutes.cost}">small business website cost guide</a> to check what each quote includes.</p>`,
  },
  {
    route: websiteRoutes.contractors,
    title: 'Contractor Website Design for Home Services',
    description: 'Website design for contractors and home service businesses across the US and Canada. Plan service pages, mobile calls, project galleries, and estimate requests.',
    label: 'HOME SERVICE BUSINESSES',
    heading: 'Contractor <br><em>website design.</em>',
    lead: 'We build websites for contractors and home service businesses in the US and Canada. Help customers check your services and coverage, see examples of your work, and get in touch from their phone.',
    body: `
      <h2>Plan around calls and estimate requests</h2>
      <p>Customers with an urgent repair look for a phone number and hours. Customers planning a renovation want to see previous work and understand what happens after they request an estimate. Put the right contact options on the relevant service pages and route enquiries to the person who handles them.</p>
      <ul>
        <li><strong>Service pages.</strong> Explain the work you take on, what to expect before the visit, and whether you handle repairs, installations, or both.</li>
        <li><strong>Coverage someone can check.</strong> Tell customers where you work. If crossing a city boundary affects travel fees or scheduling, explain how they can confirm their address.</li>
        <li><strong>Project photos with context.</strong> Show real jobs, describe what the work involved, and use recent photos with permission.</li>
        <li><strong>A short estimate form.</strong> Ask for the job type, town, contact details, and preferred timeline so you can follow up with the right questions.</li>
      </ul>

      <h2>Examples for different trades</h2>
      <p>A plumber might separate emergency calls from scheduled installations. An HVAC shop might explain repair, maintenance, and replacement options on different pages. A landscaper can use seasonal service information and a gallery to show which projects suit their crew. We use those differences to decide what information belongs near the call or estimate button.</p>

      <h2>What to share for a quote</h2>
      <p>Send your main services, the towns you cover, and an existing URL if you have one. Include how you currently handle calls and estimates. We’ll discuss the pages, photos, and integrations you need and quote the project separately.</p>
      <p>See our <a href="${websiteRoutes.smallBusiness}">small business website design service</a> or read <a href="${websiteRoutes.cost}">what affects website costs</a> before requesting a quote.</p>`,
  },
  {
    route: websiteRoutes.cost,
    title: 'How Much Does a Small Business Website Cost?',
    description: 'Compare the scope of a landing page, full website, or redesign. See what changes the cost and what to ask for in a US or Canadian small business website quote.',
    label: 'PLANNING YOUR WEBSITE',
    heading: 'How much does a small <br><em>business website cost?</em>',
    lead: 'Website cost depends on the pages, content, and features you need. A focused landing page, a full business website, and a redesign call for different quotes.',
    body: `
      <h2>Compare the scope before comparing the price</h2>
      <ul>
        <li><strong>One-page website.</strong> A landing page can cover one offer, the area you serve, a few examples, and one enquiry or booking action. Ask who provides the copy and imagery.</li>
        <li><strong>Full small business website.</strong> More pages allow customers to compare services and see relevant work. Ask whether the quote includes copy for each page, an editing system, and form setup.</li>
        <li><strong>Website redesign.</strong> Price the work of moving content, keeping useful URLs, redirecting changed pages, and checking links and forms after launch.</li>
        <li><strong>Bookings, payments, or integrations.</strong> Ask whether the work is a link to an existing service or a custom integration. Include recurring provider fees and who will own the accounts.</li>
      </ul>

      <h2>Ask for these details in writing</h2>
      <p>Get the list of pages and deliverables, the number of design review rounds, who supplies the content, and what happens at launch. Ask for separate lines for domains, hosting, paid tools, and optional ongoing support. For a US or Canadian project, confirm the quote currency, applicable taxes, and payment schedule before approving the scope.</p>

      <h2>When is a single page enough?</h2>
      <p>Start with one page when one audience needs one clear action and you can explain the offer fully on that page. A multi-page site makes sense when services need their own examples, coverage details, or booking steps. For more examples, see <a href="${websiteRoutes.smallBusiness}">small business web design</a> and <a href="${websiteRoutes.contractors}">websites for contractors</a>.</p>

      <h2>Make your quote easier to compare</h2>
      <p>Share your website address if you already have one, the services you want to promote, the contact action you want customers to take, and any deadline. That gives us enough context to discuss what belongs in the first phase and quote it separately.</p>`,
  },
];
