export const websiteRoutes = {
  smallBusiness: '/services/small-business-web-design/',
  contractors: '/services/contractor-web-design/',
  cost: '/guides/small-business-website-cost/',
};

export const websiteQuote = `/contact/?subject=${encodeURIComponent('Websites & commerce')}`;

export const websitePages = [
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
      <p>We work remotely from Bengaluru, India. For US and Canadian projects, we agree on a time for live reviews, use written project updates, and confirm the scope and costs in USD. For examples, explore <a href="/work/">our interactive website demos</a> or <a href="https://thekesari.com/">Kesari, a live events and ticketing website we built</a>.</p>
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
