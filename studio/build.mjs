import { mkdir, readFile, writeFile, cp } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { company, kesari, products, works, services, projectPricing } from './content.mjs';
import { frameHeader, frameFooter, referenceHome, referenceWork } from './reference.mjs';
import { buyingGuides, developmentPages, websitePages, websiteQuote, websiteRoutes } from './website-pages.mjs';

const servicePages = [...developmentPages, ...websitePages];
const quotedServices = servicePages.filter(page => page.quoteSubject);
const publishedGuides = [websitePages.find(({route}) => route === websiteRoutes.cost), ...buyingGuides];

const root = fileURLToPath(new URL('../', import.meta.url));
const out = path.join(root, 'dist');
const [detailStyles, studioStyles, scriptSource] = await Promise.all([
 readFile(path.join(root, 'studio/details.css'), 'utf8'),
 readFile(path.join(root, 'studio/style.css'), 'utf8'),
 readFile(path.join(root, 'studio/site.js'), 'utf8'),
]);
const stylesheet = `${detailStyles}\n${studioStyles}`.replaceAll('\r\n', '\n');
const styleVersion = createHash('sha256').update(stylesheet).digest('hex').slice(0, 12);
const siteScript = scriptSource.replaceAll('\r\n', '\n');
const scriptVersion = createHash('sha256').update(siteScript).digest('hex').slice(0, 12);
const searchVerification = [
 "<meta name=\"google-site-verification\" content=\"r1-gpy_bDsp9kM8BaYbUUjhlTJ52_UiknnYtLj4euhc\">",
 '<meta name="msvalidate.01" content="55F20EBA68DC31FCE18510166B4824B5">',
].join('');
const arrow = '<span aria-hidden="true">↗</span>';
const mark = '<span class="brand-symbol" aria-hidden="true"><i></i><i></i><i></i></span>';
const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const link = (href, label, cls='text-link') => `<a class="${cls}" href="${href}">${label}${arrow}</a>`;
const projectMinimum = new Intl.NumberFormat('en-US', {
 style: 'currency', currency: projectPricing.currency, maximumFractionDigits: 0,
}).format(projectPricing.startingPrice);
const tag = text => `<span class="eyebrow">${text}</span>`;
const status = (text, live=false) => `<span class="status ${live ? 'live' : ''}"><i></i>${text}</span>`;

function nav(active) { return `<a class="skip" href="#main">Skip to content</a><header class="header"><a href="/" class="brand" aria-label="Oddwebs home">${mark}<span>oddwebs<span class="brand-period">.</span></span></a><nav class="desktop-nav" aria-label="Main navigation">${[['/products/','Products'],['/work/','Work'],['/services/','Services'],['/research/','Research'],['/about/','Studio']].map(([u,t])=>`<a href="${u}" ${active === t ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav><a class="header-cta" href="/contact/">Let’s talk ${arrow}</a><button class="menu-toggle" aria-expanded="false" aria-controls="mobile-nav" aria-label="Open navigation"><span></span><span></span></button><nav id="mobile-nav" class="mobile-nav" aria-label="Mobile navigation" hidden>${[['/products/','Products'],['/work/','Work'],['/services/','Services'],['/research/','Research'],['/about/','Studio'],['/contact/','Let’s talk']].map(([u,t])=>`<a href="${u}">${t}${arrow}</a>`).join('')}</nav></header>`; }
function footer() { return `<section class="closing wrap"><div>${tag('HAVE SOMETHING IN MIND?')}<h2>Let’s make it<br><em>something great.</em></h2></div>${link('/contact/', 'Start a conversation', 'button light')}</section><footer class="footer wrap"><div class="footer-top"><a class="brand" href="/">${mark}<span>oddwebs.</span></a><p>Independent thinking.<br>Considered software.</p><div><span class="eyebrow">PROJECT ENQUIRIES</span><a href="mailto:${company.email}">${company.email}</a></div></div><div class="footer-bottom"><span>© 2026 Oddwebs · Founded by Goutam Kumar</span><nav aria-label="Legal"><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a><a href="/accessibility/">Accessibility</a><a href="/contact/">Contact</a></nav><span class="local-note"><i></i> Built with intention</span></div></footer>`; }
function shell(title, description, content, route='/', active='', breadcrumbs=[]) {
 const organizationId = `${company.url}/#organization`;
 const websiteId = `${company.url}/#website`;
 const pageUrl = `${company.url}${route}`;
 const areaServed = company.markets.map(name => ({'@type':'Country',name}));
 const webpage = {'@type':'WebPage','@id':`${pageUrl}#webpage`,url:pageUrl,name:title,description,isPartOf:{'@id':websiteId}};
 const schema = {
  '@context':'https://schema.org',
  '@graph':[
   {'@type':'Organization','@id':organizationId,name:company.name,url:company.url,email:company.email,description:company.description,logo:`${company.url}/logo-512.png`,sameAs:['https://clutch.co/profile/oddwebs'],founder:{'@type':'Person',name:company.founder},areaServed},
   {'@type':'WebSite','@id':websiteId,name:company.name,url:company.url,publisher:{'@id':organizationId}},
   webpage
  ]
 };
 if (breadcrumbs.length) {
  const breadcrumbId = `${pageUrl}#breadcrumbs`;
  webpage.breadcrumb = {'@id':breadcrumbId};
  schema['@graph'].push({
   '@type':'BreadcrumbList','@id':breadcrumbId,
   itemListElement: breadcrumbs.map(({href,name}, index) => ({
    '@type':'ListItem',position:index+1,name,item:`${company.url}${href}`,
   })),
  });
 }
 const quotedService = quotedServices.find(page => page.route === route);
 if (quotedService) {
  const serviceId = `${pageUrl}#service`;
  webpage.mainEntity = {'@id':serviceId};
  schema['@graph'].push({
   '@type':'Service','@id':serviceId,url:pageUrl,name:quotedService.quoteSubject,
   description,provider:{'@id':organizationId},areaServed,
  });
 }
 const publishedGuide = buyingGuides.find(guide => guide.route === route);
 if (publishedGuide) {
  const articleId = `${pageUrl}#article`;
  webpage.mainEntity = {'@id':articleId};
  schema['@graph'].push({
   '@type':'Article','@id':articleId,headline:title,description,
   datePublished:publishedGuide.publishedOn,author:{'@id':organizationId},
   publisher:{'@id':organizationId},mainEntityOfPage:{'@id':webpage['@id']},
  });
 }
 const jsonLd = JSON.stringify(schema).replaceAll('<','\\u003c');
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${route === '/' ? searchVerification : ''}<title>${esc(title)} — Oddwebs</title><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#0c0e0c"><link rel="canonical" href="${company.url}${route}"><link rel="icon" href="/logo.png" type="image/png"><link rel="alternate" type="application/json" href="/site-data.json" title="Oddwebs public site data"><link rel="alternate" type="text/plain" href="/llms.txt" title="Oddwebs AI-readable site index"><meta property="og:type" content="${publishedGuide ? 'article' : 'website'}"><meta property="og:site_name" content="${esc(company.name)}"><meta property="og:title" content="${esc(title)} — Oddwebs"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${company.url}${route}"><meta property="og:image" content="${company.url}/studio/social.jpg"><meta name="twitter:card" content="summary_large_image"><link rel="preload" href="/studio/inter.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/studio/style.css?v=${styleVersion}"><script type="application/ld+json">${jsonLd}</script><script src="/studio/site.js?v=${scriptVersion}" defer></script></head><body>${frameHeader()}<main id="main" tabindex="-1">${content}</main>${frameFooter()}</body></html>`;
}
function planningTrail(route, name) {
 const parent = route.startsWith('/guides/') ? {href:'/guides/',name:'Project guides'} : {href:'/services/',name:'Services'};
 return [parent,{href:route,name}];
}
function intro(eyebrow, title, copy, breadcrumbs=[]) {
 const prelude = breadcrumbs.length
  ? `<nav class="page-breadcrumb" aria-label="Breadcrumb"><ol><li><a href="${breadcrumbs[0].href}">${esc(breadcrumbs[0].name)}</a></li><li aria-current="page">${esc(breadcrumbs[1].name)}</li></ol></nav>`
  : tag(eyebrow);
 return `<section class="page-intro wrap">${prelude}<h1>${title}</h1><p>${copy}</p></section>`;
}
function sectionHead(number, eyebrow, title, action='') { return `<div class="section-head"><div><span class="section-number">${number} /</span>${tag(eyebrow)}<h2>${title}</h2></div>${action}</div>`; }
function productArt(id) {
 if (id==='odd-ecosys') return `<div class="product-art ecosystem-art" aria-hidden="true"><div class="art-line"></div><span class="art-node">◎</span><span class="art-node central">↗</span><span class="art-node">✧</span><div class="art-labels"><span>RESEARCH</span><span>REVIEW</span><span>CONNECT</span></div></div>`;
 if (id==='odd-form') return `<div class="product-art form-art" aria-hidden="true"><div class="paper back"></div><div class="paper"><span>ODD FORM <i>↗</i></span><b>A little more order.</b><div></div><div></div><div class="paper-check">✓ <small>All in one place</small></div></div></div>`;
 return `<div class="product-art broadcast-art" aria-hidden="true"><div class="radio-ring r1"></div><div class="radio-ring r2"></div><div class="radio-ring r3"></div><span class="broadcast-core">◉</span><span class="radio-label">START A CONVERSATION</span></div>`;
}
function productCards() { return `<div class="product-grid">${products.map((p,i)=>`<article class="product-card ${p.color}"><div class="card-top">${tag(`0${i+1} / ${p.category}`)}${status(p.stage,!!p.url)}</div>${productArt(p.id)}<div class="product-copy"><h3>${p.name}</h3><p>${p.description}</p>${link(`/products/${p.id}/`, `Explore ${p.name}`)}</div></article>`).join('')}</div>`; }
function workCard(w,i=0) { return `<article class="work-card" data-category="${w.type}"><a class="work-image" href="${w.url}" target="_blank" rel="noopener noreferrer" aria-label="Open ${w.name} demo in a new tab"><img src="/studio/${w.image}.webp" width="1000" height="625" loading="lazy" alt="${w.name} interface preview"><span class="image-action">Explore demo ${arrow}</span></a><div class="work-meta"><div><span class="eyebrow">${w.type} / INTERACTIVE DEMO</span><h3>${w.name}</h3></div><a class="round-link" href="${w.url}" target="_blank" rel="noopener noreferrer" aria-label="Open ${w.name} demo">↗</a></div><p>${w.description}</p></article>`; }
function inventory() { return `<article class="private-project"><div class="private-art" aria-hidden="true"><span>PRIVATE<br>BY DESIGN.</span><div class="private-grid">${Array.from({length:12},(_,i)=>`<i class="c${i%4}"></i>`).join('')}</div><small>CLIENT IDENTITY WITHHELD</small></div><div class="private-copy">${tag('PAID PROJECT / CONFIDENTIAL')}<h3>Inventory.<br>Without the guesswork.</h3><p>Custom inventory and point-of-sale project work, covering product records, barcode workflows, checkout, receipts, returns, and role-based approvals.</p><div class="tags"><span>React</span><span>ASP.NET Core</span><span>MongoDB</span></div><p class="fine">Client identity, commercial terms, and operational data are confidential. No public demo is available.</p>${link('/contact/?subject=Inventory%20project', 'Discuss a similar project')}</div></article>`; }
function verdict() { return `<section class="verdict-panel"><div class="verdict-copy">${tag('FROM THE LAB / RESEARCH PREVIEW')}<div class="verdict-name">VERDICT<span>™</span></div><h2>Good answers deserve<br><em>better questions.</em></h2><p>What happens when AI systems challenge each other’s reasoning? Our research explores independent proposals, adversarial review, and evidence-led evaluation.</p>${link('/research/verdict/', 'Inside the research', 'button outline')}<span class="verdict-note">EXPERIMENTAL · NO PUBLISHED BENCHMARK CLAIMS</span></div><div class="verdict-art" aria-hidden="true"><div class="v-ring v-ring-1"></div><div class="v-ring v-ring-2"></div><div class="v-ring v-ring-3"></div><div class="v-center">V<span>VERDICT</span></div><span class="v-tag v1">PROPOSE</span><span class="v-tag v2">CHALLENGE</span><span class="v-tag v3">VERIFY</span><div class="v-caption">MULTIPLE PERSPECTIVES. A MORE CONSIDERED ANSWER.</div></div></section>`; }

const pages = new Map();
const pageIndex = new Map();
function page(route,title,description,content,active='',breadcrumbs=[]) {
 pages.set(route,shell(title,description,content,route,active,breadcrumbs));
 pageIndex.set(route,{path:route,title,description,url:`${company.url}${route}`});
}

page('/', 'Independent software studio', 'Oddwebs is an independent design and development studio founded by Goutam Kumar. Explore our client work, products, and applied AI research.', `
<section class="hero wrap"><div class="hero-copy"><div class="hero-kicker"><span class="gold-dot"></span>INDEPENDENT SOFTWARE STUDIO</div><h1>Good software.<br>Unmistakably<br><em>odd.</em></h1><p>We build distinctive digital experiences,<br class="desktop-break"> practical software, and ideas worth exploring.</p><div class="hero-actions">${link('/products/', 'Explore our universe', 'button light')}${link('/work/', 'See the work')}</div><div class="hero-byline"><span class="short-rule"></span>DESIGN & DEVELOPMENT STUDIO</div></div><div class="hero-art"><img src="/studio/orbit.svg" width="760" height="760" fetchpriority="high" alt="Sculptural golden globe with intersecting orbital rings"><span class="orbit-caption">IDEAS INTO REALITY / ODDWEBS</span></div><a class="scroll-cue" href="#products"><span>SCROLL TO DISCOVER</span>↓</a></section>
<div class="discipline-bar wrap"><span>THOUGHTFULLY DESIGNED.</span><span>Web & mobile</span><i>✳</i><span>Software products</span><i>✳</i><span>Applied AI</span><i>✳</i><span>Independent research</span></div>
<section id="products" class="section wrap">${sectionHead('01','THE ODD ECOSYSTEM','Small details.<br><em>Connected possibilities.</em>',link('/products/','Meet the products'))}<p class="section-lead">Software with a specific purpose. Each product starts with a real workflow—and a better way through it.</p>${productCards()}</section>
<section class="section work-section wrap">${sectionHead('02','SELECTED WORK','Made to work.<br><em>Built to be remembered.</em>',link('/work/','Explore all the work'))}<div class="work-grid">${[works[0],works[1]].map(workCard).join('')}</div><div class="work-footnote"><span>Interactive demos. Real interfaces. Illustrative content.</span><a href="/work/#private">Plus a confidential paid inventory project ${arrow}</a></div></section>
<section class="section research-section wrap">${verdict()}</section>
<section class="section wrap">${sectionHead('04','WHAT WE BRING','From the first sketch<br><em>to the real world.</em>',link('/services/','All services'))}<div class="service-rows">${services.slice(0,4).map((s,i)=>`<a href="/services/#service-${i}" class="service-row"><span class="row-index">0${i+1}</span><h3>${s.name}</h3><p>${s.list}</p>${arrow}</a>`).join('')}</div></section>
<section class="founder-note wrap"><span class="founder-monogram">gk<span>✳</span></span><div>${tag('THE STUDIO PHILOSOPHY')}<h2>Care is a feature.<br>It belongs in everything we build.</h2><p><strong>Goutam Kumar</strong> · Founder, Oddwebs</p></div>${link('/about/','Meet the studio')}</section>`);

page('/products/','The Odd ecosystem','Explore Odd Form, Odd Ecosys, and Oddbroadcast: software for orders, outreach, and business messaging.',`${intro('OUR PRODUCTS','Useful by design.<br><em>Odd by nature.</em>','A growing family of practical tools. Clear purposes, considered interfaces, and transparent development stages.')}<section class="wrap section compact">${productCards()}</section><section class="wrap stage-key"><h2>A clear view of what’s ready.</h2><p><strong>Live application</strong> means a published app is available. <strong>Working prototype</strong> means software exists and is being developed locally. <strong>In development</strong> means an initial version is being built ahead of a public release.</p></section>`,'Products');

for (const p of products) page(`/products/${p.id}/`,p.name,p.description,`${intro(p.category,`${p.name}<br><em>${p.tagline}</em>`,p.intro)}<section class="wrap product-detail ${p.color}"><div class="product-detail-art">${productArt(p.id)}</div><div class="product-detail-summary">${status(p.stage,!!p.url)}<h2>Built around<br>the work.</h2><p>${p.note}</p>${p.url ? link(p.url,'Open Odd Form','button light') : link(`/contact/?subject=${encodeURIComponent(p.name)}`,'Ask about this product','button light')}</div></section><section class="section wrap feature-grid">${p.features.map(([t,d],i)=>`<article>${tag(`0${i+1}`)}<h2>${t}</h2><p>${d}</p></article>`).join('')}</section>${p.id==='odd-ecosys'?`<section class="wrap article-panel">${tag('AI IN THE WORKFLOW')}<h2>From source context<br>to a reviewed draft.</h2><div class="workflow"><span>Research facts</span><b>→</b><span>Draft & check</span><b>→</b><span>Human review</span></div><p>The current implementation includes local-model drafting and an optional Claude adapter through AWS Bedrock for subject-line refinement. Live provider access depends on configuration. We plan to evaluate the direct Claude API for grounded drafting and review, with explicit human approval before outbound use.</p>${link('/research/claude/','Read the integration direction')}</section>`:''}`,'Products');

page('/work/','Selected work','Five interactive website demos and a confidential paid inventory-management project from Oddwebs.',`${intro('SELECTED WORK','Proof is in<br><em>the experience.</em>','Explore five public design and interaction demos, plus a confidential paid software project. Each explores a different kind of digital experience.')}<section class="wrap section compact"><div class="filter-bar" role="group" aria-label="Filter work"><button class="filter active" aria-pressed="true" data-filter="All">All work <span>06</span></button>${['Commerce','Hospitality','Creative','Product UI','Confidential'].map(c=>`<button class="filter" aria-pressed="false" data-filter="${c}">${c}</button>`).join('')}</div><p class="fine work-disclosure">Public demos use illustrative content and data. Their displayed ratings, sales figures, health scores, and telemetry are not client results.</p><div class="work-grid" id="work-grid">${works.map(workCard).join('')}</div><div id="private" data-category="Confidential">${inventory()}</div><p id="filter-result" class="sr-only" aria-live="polite"></p></section>`,'Work');

function pricingSection(quoteHref = '/contact/?source=%2Fservices%2F') {
 return `<section class="wrap project-pricing" id="pricing" aria-labelledby="pricing-title">
  <div class="project-pricing-heading">
   <h2 id="pricing-title">Projects start at ${projectMinimum} ${projectPricing.currency}.</h2>
   <p>${projectPricing.quoteNote}</p>
  </div>
  ${link(esc(quoteHref), 'Request a project quote', 'button light')}
 </section>`;
}

function attributedQuoteHref(route, subject) {
 const contactHref = subject ? `/contact/?subject=${encodeURIComponent(subject)}` : websiteQuote;
 return `${contactHref}&source=${encodeURIComponent(route)}`;
}

page('/services/','Web Design and Software Services','Web design, web apps, mobile apps, and interactive 3D from Oddwebs. We work remotely with US and Canadian clients and quote each project separately.',`${intro('DESIGN × ENGINEERING','Web design and <br><em>software services.</em>','Work directly with the people designing and building your project. Oddwebs builds websites, web apps, and custom software for teams worldwide.')}
${pricingSection()}
<section class="wrap service-grid">${services.map((s,i)=>`<article id="service-${i}">${tag(`0${i+1}`)}<h2>${s.name}</h2><p>${s.text}</p><span class="service-capabilities">${s.list}</span><div class="service-bottom">${link(`/contact/?subject=${encodeURIComponent(s.name)}`,'Discuss your project')}</div></article>`).join('')}</section>
<section class="wrap website-resources" aria-labelledby="development-services-title"><div class="section-head"><h2 id="development-services-title">Explore our development services</h2></div><div class="website-links">${developmentPages.map(({route,quoteSubject})=>link(route,quoteSubject)).join('')}</div></section>
<section class="wrap website-resources" aria-labelledby="website-services-title"><div class="section-head"><h2 id="website-services-title">Planning a project?</h2></div><div class="website-links">${websitePages.map(({route,title})=>link(route,title)).join('')}${link('/guides/','Project planning guides')}</div></section>
<section class="section wrap process"><div>${tag('HOW WE WORK')}<h2>Good process.<br><em>Better outcomes.</em></h2></div><ol>${[['Understand','We clarify the audience, business problem, constraints, and definition of done.'],['Design','We establish the visual direction and prototype the most important user journeys.'],['Build','We implement the experience, integrate the systems, and review progress together.'],['Refine & launch','We check responsive behavior, content, accessibility, and the agreed functionality before handoff.']].map(([t,d])=>`<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></section>
<section class="wrap article-panel"><h2>Clear scope. Clear expectations.</h2><p>We quote by project. Final fees, taxes, delivery dates, revisions, third-party costs, ownership, and support are confirmed in a written proposal before work begins.</p><details><summary>Can you work on an existing product?</summary><p>Yes. We can begin with a focused audit and agree which improvements fit the existing architecture and budget.</p></details><details><summary>Can I see relevant work first?</summary><p>Explore our public demos. For a confidential project, we can discuss the approach while respecting the client’s private information.</p></details><details><summary>How do remote projects work?</summary><p>We work directly with clients across the US and Canada. Before work begins, we agree on the scope, review schedule, and project quote in USD.</p></details></section>`,'Services');

for (const {route,title,description,label,heading,lead,quoteSubject,body} of servicePages) {
 const breadcrumbs = planningTrail(route,quoteSubject || title);
 page(route,title,description,`${intro(label,heading,lead,breadcrumbs)}
 ${pricingSection(attributedQuoteHref(route,quoteSubject))}
 <article class="wrap reading website-reading">${body}</article>`,'Services',breadcrumbs);
}

page('/guides/','Website and Software Project Guides','Plan a website, online store, or custom software project with Oddwebs’ briefs, checklists, and small business pricing guide.',`
${intro('ODDWEBS GUIDES','Plan your <em>project.</em>','Use these briefs and checklists to scope a website, online store, or custom software project and test it before launch.')}
<section class="wrap planning-guides" aria-label="Project planning guides">
  ${publishedGuides.map(guide => `<article><h2>${link(guide.route,guide.title)}</h2><p>${guide.description}</p></article>`).join('')}
</section>`,'Services');

for (const {route,title,description,heading,lead,body,quoteSubject,publishedOn} of buyingGuides) {
 const breadcrumbs = planningTrail(route,title);
 const publishedDate = new Date(publishedOn).toLocaleDateString('en-US', {day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
 page(route,title,description,`
 ${intro('PROJECT PLANNING',heading,lead,breadcrumbs)}
 <article class="wrap reading website-reading">
   <p class="guide-byline">By ${company.name} <span aria-hidden="true">·</span> <time datetime="${publishedOn}">${publishedDate}</time></p>
   ${body}<p>${link('/guides/', 'All project planning guides')}</p>
 </article>
 ${pricingSection(attributedQuoteHref(route,quoteSubject))}`,'Services',breadcrumbs);
}

page('/research/','Research & engineering','Explore Verdict, evidence-led AI workflows, and the research direction behind Oddwebs products.',`${intro('THE ODDWEBS LAB','Curiosity,<br><em>with a method.</em>','We explore how software and AI systems can become more useful, more inspectable, and more honest about what they know.')}<section class="wrap">${verdict()}</section><section class="section wrap research-list">${[['01','ENGINEERING DIRECTION','Where Claude fits in our products','A specific integration plan for drafting, evaluation, and human review.','/research/claude/'],['02','RESEARCH NOTE','Why “unknown” is a useful answer','Preserving uncertainty in verification and operational interfaces.','/research/unknown/']].map(([n,k,t,d,u])=>`<a href="${u}" class="research-row"><span>${n}</span><div>${tag(k)}<h2>${t}</h2><p>${d}</p></div>${arrow}</a>`).join('')}</section>`,'Research');

const article = (label,title,lead,body)=>`${intro(label,title,lead)}<article class="wrap reading">${body}</article>`;
page('/research/verdict/','Verdict — research preview','Verdict is an experimental multi-model reasoning and coding-research project exploring adversarial review and evidence-led evaluation.',`${intro('VERDICT / EXPERIMENTAL RESEARCH','Let the ideas<br><em>challenge each other.</em>','A research workbench for examining how independent proposals, structured criticism, and verification can improve AI-assisted reasoning.')}<section class="wrap verdict-steps"><span>01<br><strong>Frame</strong><small>Make constraints explicit.</small></span><span>02<br><strong>Propose</strong><small>Collect independent approaches.</small></span><span>03<br><strong>Challenge</strong><small>Test assumptions and disagreements.</small></span><span>04<br><strong>Examine</strong><small>Track evidence and uncertainty.</small></span></section><article class="wrap reading"><h2>The question behind the project</h2><p>Can carefully orchestrated models produce better engineering decisions than a single, unchallenged answer? Verdict explores this through independent reasoning, adversarial review, and explicit evidence requirements.</p><h2>What we are exploring</h2><ul><li>Whether diversity of approaches matters more than the number of agents.</li><li>How blind evaluation changes model preference and adjudication.</li><li>When execution-based checks add more value than agreement alone.</li><li>Whether failure memory and adaptive routing improve repair while controlling cost.</li></ul><h2>Where it stands</h2><p>Verdict is a local experimental project with an evolving multi-model workbench and a broader coding-system roadmap. A proposed evidence check is not a completed test; model confidence is not a calibrated probability. We have not published a benchmark establishing superiority over other systems.</p><h2>What comes next</h2><p>The research direction is to compare configurations on defined engineering tasks, retain run traces, and measure correctness, cost, and failure modes. Planned capabilities are evaluated separately from demonstrated results.</p><div class="article-callout">Research preview · Under active development · Not a public production service</div>${link('/contact/?subject=Verdict%20research','Talk about the research','button outline')}</article>`,'Research');

page('/research/claude/','Claude integration direction','How Oddwebs plans to use Claude for grounded outreach drafting and research evaluation, with explicit verification and human review.',article('ENGINEERING DIRECTION','AI with context.<br><em>People in control.</em>','A concrete view of where Claude can fit into Oddwebs products—and which parts are still planned.',`<h2>Odd Ecosys: grounded assistance</h2><p>The intended input is a reviewed lead fact bundle: relevant business information, selected website observations, and the user’s campaign constraints. The intended output is a structured draft that can be checked, edited, and approved by a person.</p><p>The current code includes local-model drafting and an optional AWS Bedrock Claude adapter for subject-line refinement. This is implementation evidence, not a claim that a production Claude service is currently enabled.</p><h2>Direct Claude API: planned evaluation</h2><p>We plan to evaluate the first-party Claude API for source-grounded message drafting, structured review, and explanations of unsupported claims. The application should record which provider produced an output and preserve errors or missing evidence explicitly.</p><h2>Verdict: a measured research role</h2><p>A potential Claude integration would provide a reasoning or review role inside the experimental panel. We would compare its contributions against alternative configurations, including disagreement quality and verified task outcomes. This is a research direction, not an existing benchmark result.</p><h2>Data and approval boundaries</h2><ul><li>Send only the context required for the selected workflow.</li><li>Keep provider credentials on the server.</li><li>Make the provider and data flow clear to the user.</li><li>Require human review before consequential outbound actions.</li><li>Keep unresolved claims visible instead of presenting them as facts.</li></ul><div class="article-callout">Oddwebs is independent. This page does not claim Anthropic partnership, program acceptance, or production certification.</div>`),'Research');

page('/research/unknown/','Why unknown is a useful answer','An engineering note on preserving uncertainty in email verification and operational software.',article('ENGINEERING NOTE','Leave room<br><em>for “unknown.”</em>','An interface earns trust when it shows the limits of its evidence as carefully as its successes.',`<h2>A missing result is still a result</h2><p>In an outreach system, an unavailable provider, DNS timeout, or incomplete check should not become a green badge. “Unknown” tells the operator what has not been established and prevents the next action from relying on a false assumption.</p><h2>Keep observations separate from conclusions</h2><p>A domain publishing a mail record is one observation. Whether a particular mailbox accepts mail is a different question. Whether a message will reach someone’s inbox is different again. A useful interface names the observation and avoids implying a stronger conclusion.</p><h2>Design the next step</h2><p>An unknown state should explain what happened, what remains unresolved, and whether retrying, changing configuration, or reviewing the record would help. This principle informs the development of Odd Ecosys and the evidence gates explored in Verdict.</p><h2>Show what happened</h2><p>Provider errors, queued work, approved drafts, and recorded sends need distinct labels. The same principle applies to a contact form: opening an email draft, recording an enquiry, and delivering an email are different outcomes.</p>`),'Research');

page('/about/','The studio','Meet Oddwebs, an independent design and development studio founded by Goutam Kumar. Explore how we approach client work and our own products.',`${intro('THE STUDIO','Independent minds.<br><em>Considered work.</em>','Oddwebs is an independent design and development studio led by Goutam Kumar. We design websites and build custom software for clients, and develop our own products and research.')}<section class="wrap founder-profile"><div class="portrait-type" aria-label="Goutam Kumar initials">gk<span>FOUNDER / BUILDER</span></div><div>${tag('MEET THE FOUNDER')}<h2>Goutam Kumar</h2><p class="founder-location">Founder, Oddwebs</p><p>I’m building Oddwebs around a simple idea: useful software should be thoughtfully designed, clearly explained, and grounded in the work it actually does.</p><p>That takes us from websites and custom business tools to order management, outreach operations, business messaging, and experimental AI research.</p>${link(`mailto:${company.email}`,'Get in touch')}</div></section><section class="wrap section values"><article>${tag('01 / CRAFT')}<h2>The details add up.</h2><p>Typography, spacing, language, and interaction all shape whether a product feels understandable and dependable.</p></article><article>${tag('02 / CLARITY')}<h2>Show the real work.</h2><p>We distinguish a live application, a working prototype, a visual demo, and an ongoing research direction.</p></article><article>${tag('03 / CURIOSITY')}<h2>Keep asking why.</h2><p>Our own tools and experiments give us room to question assumptions and improve the way we build.</p></article></section><section class="wrap article-panel">${tag('BUSINESS INFORMATION')}<dl class="business-details"><div><dt>Operating name</dt><dd>Oddwebs</dd></div><div><dt>Founder</dt><dd>Goutam Kumar</dd></div><div><dt>Markets served</dt><dd>US and Canada</dd></div><div><dt>Contact</dt><dd><a href="mailto:${company.email}">${company.email}</a></dd></div></dl><p class="fine">For project enquiries, product access, or research conversations, contact Goutam directly.</p></section>`,'Studio');

page('/contact/','Start a conversation','Contact Goutam Kumar at Oddwebs about a website, app, custom software project, or research collaboration.',`${intro('LET’S TALK','The next good thing<br><em>starts here.</em>','Tell us what you’re building and when you’d like to start. Goutam can discuss scope, budget, and whether a call would help.')}<section class="wrap contact-layout"><aside><div>${tag('YOUR POINT OF CONTACT')}<h2>Goutam Kumar</h2><p>Founder, Oddwebs</p><a class="contact-email" href="mailto:${company.email}">${company.email}</a></div><p class="fine">We quote each project separately based on its scope. Include your time zone and preferred hours if you’d like to arrange a call. <a href="/services/#pricing" class="contact-pricing-link">See project pricing.</a></p></aside><form id="contact-form"><div class="form-row"><label>Your name<input name="name" autocomplete="name" required maxlength="100" placeholder="How should we call you?"></label><label>Email address<input type="email" name="email" autocomplete="email" required maxlength="254" placeholder="you@company.com"></label></div><label>What brings you here?<select name="subject"><option value="New project">A new project</option>${services.map(s=>`<option>${s.name}</option>`).join('')}${quotedServices.map(({quoteSubject})=>`<option>${quoteSubject}</option>`).join('')}${products.map(p=>`<option>${p.name}</option>`).join('')}<option>Verdict research</option><option>Inventory project</option><option>Something else</option></select></label><label>Notes (optional)<textarea name="message" maxlength="5000" rows="5" placeholder="The problem, the people using it, and what a good outcome looks like…"></textarea></label><label class="honeypot" aria-hidden="true">Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label><p class="form-note">We’ll use your details to respond to this enquiry. Read our <a href="/privacy/">privacy notice</a>.</p><div class="form-actions"><button type="submit" class="button light">Send enquiry ${arrow}</button><button type="button" class="text-link" id="email-draft">Open in email ${arrow}</button></div><p id="form-status" role="status" aria-live="polite"></p><noscript><p>JavaScript is needed to submit this form. You can <a href="mailto:${company.email}">email Goutam directly</a>.</p></noscript></form></section>`);

page('/privacy/','Privacy notice','How this Oddwebs website handles contact enquiries and browsing data.',article('TRUST / UPDATED 10 OCTOBER 2026','A clear view<br><em>of your data.</em>','This notice describes the Oddwebs studio website. Our separate applications may have additional notices and workspace-specific data practices.',`<h2>Who to contact</h2><p>Oddwebs is operated by Goutam Kumar. For privacy questions, access requests, or deletion requests, email <a href="mailto:${company.email}">${company.email}</a>.</p><h2>Contact enquiries</h2><p>If you submit our contact form, we receive the name, email address, enquiry topic, and message you choose to provide. When you follow a service page’s quote link, we also record which page referred your enquiry. We use this information to respond and understand which services bring in project enquiries. Please do not include passwords, payment information, or confidential client records.</p><h2>How an enquiry is delivered</h2><p>Form enquiries are processed through our server endpoint and, when configured, our email provider Resend. When the existing Supabase lead database is configured, an enquiry is also recorded there for follow-up. Using “Open in email” creates a draft in your email application; the website does not send that draft. Email is handled by the mail services used by you and the recipient.</p><h2>Contact rate limiting</h2><p>Vercel processes request IP addresses to limit repeated contact form submissions and protect the website.</p><h2>Browsing and storage</h2><p>The redesigned public pages do not set analytics or advertising cookies and do not include third-party analytics scripts. The hosting provider may process technical request information such as IP addresses and error logs to serve and protect the website. Administrative and product applications have separate session behavior.</p><h2>Retention and requests</h2><p>Enquiry correspondence is kept as needed to respond, manage an agreed project, and meet applicable recordkeeping obligations. You can request access, correction, or deletion by contacting the founder. Some records may need to be retained for legal or contractual reasons.</p><h2>Other websites</h2><p>Links to product applications and public demos take you to separate websites. Their data practices and functionality may differ from this studio website.</p>`));
page('/terms/','Website terms','Terms for browsing the Oddwebs studio website, using demos, and making project enquiries.',article('TRUST / UPDATED 10 OCTOBER 2026','Clear terms.<br><em>Good foundations.</em>','These terms cover the public Oddwebs studio website. A paid engagement is governed by its separately agreed written scope.',`<h2>About the website</h2><p>This site introduces Oddwebs, its services, software projects, portfolio demonstrations, and research. You may browse it and contact us about a potential engagement.</p><h2>Products, demos, and research</h2><p>Development labels describe the stage of each project. Public portfolio demos contain illustrative data and are not evidence of real-world commercial or clinical results. Research content describes experiments and planned directions, without guaranteeing accuracy, performance, or production readiness.</p><h2>Project agreements</h2><p>An enquiry is not a purchase or a confirmed booking. Fees, deliverables, dates, revision limits, ownership, licensing, third-party costs, cancellation, refunds, and support must be agreed in writing before work begins. Advertised starting prices are indicative and subject to the agreed scope.</p><h2>Intellectual property</h2><p>Website materials and project assets remain subject to the rights of their respective owners and applicable licences. Viewing a demo does not grant a right to redistribute its source or assets. Confidential client information is not offered for public access.</p><h2>Responsible use</h2><p>Please do not misuse contact forms, attempt unauthorized access, or interfere with the operation of this website or linked applications.</p><h2>Contact</h2><p>Questions about these terms can be sent to Goutam Kumar at <a href="mailto:${company.email}">${company.email}</a>.</p>`));
page('/accessibility/','Accessibility','Accessibility approach and contact information for the Oddwebs studio website.',article('TRUST / ACCESSIBILITY','Made to be<br><em>easier to use.</em>','Accessibility is part of the experience we are working to deliver.',`<h2>Our approach</h2><p>The public pages use semantic headings, labelled form controls, visible keyboard focus, responsive layouts, and a skip link. Essential content is available in the page HTML without waiting for animations. Motion preferences are respected.</p><h2>Report a problem</h2><p>If something prevents you from using this website, please email <a href="mailto:${company.email}">${company.email}</a>. The page address, browser, device, and a description of the issue help us investigate.</p><h2>Scope</h2><p>This statement covers the redesigned Oddwebs studio pages. Linked demos and product applications are separate experiences. We do not claim a formal accessibility certification.</p>`));

// Retain absolute public asset paths used by the existing administrative app.
page('/', 'Web Design & Development Studio', company.description, referenceHome());
page('/work/', 'Selected work', 'See Kesari’s live event website, five interactive demos, and custom software work from Oddwebs.', referenceWork(), 'Work');
page(kesari.route, 'Kesari Event Website Case Study', kesari.description, `
<section class="kesari-hero" aria-labelledby="kesari-title">
  <div class="kesari-hero-inner">
    <div class="kesari-intro">
      <a class="kesari-back" href="/work/"><span aria-hidden="true">←</span> Selected work</a>
      <h1 id="kesari-title">Kesari<span aria-hidden="true">.</span></h1>
      <p class="kesari-client">The Memory Studio</p>
      <p class="kesari-summary">Oddwebs designed and built Kesari’s live events website. Guests can browse the lineup, pick an event, and book a ticket.</p>
      ${link(kesari.url, 'Visit the live site', 'button kesari-live')}
    </div>
    <figure class="kesari-preview">
      <figcaption class="kesari-preview-label">
        <span>Homepage preview</span>
        <span>thekesari.com</span>
      </figcaption>
      <img src="/studio/kesari-case.webp" width="1100" height="732" alt="Kesari homepage showing a featured show, its Buy Ticket button, and the studio lineup" fetchpriority="high">
    </figure>
  </div>
</section>
<section class="wrap kesari-story" aria-labelledby="kesari-story-title">
  <div class="kesari-story-intro">
    <h2 id="kesari-story-title">From lineup to ticket.</h2>
    <p>Kesari hosts performances, open mics, jam sessions, and workshops. The site makes it easy to compare what’s on and find the details for each show.</p>
  </div>
  <div class="kesari-flow">
    <div><h3>Browse the lineup</h3><p>Filter shows by event type and scan the upcoming dates.</p></div>
    <div><h3>See the details</h3><p>The featured show brings the performer, date, and start time into one view.</p></div>
    <div><h3>Book a ticket</h3><p>The ticket button sits next to the show details, where guests can act on what they’ve just read.</p></div>
  </div>
  <div class="kesari-contact">
    <h2>Planning a website for your venue?</h2>
    ${link('/contact/?subject=Web%20development', 'Discuss your project', 'button light')}
  </div>
</section>`, 'Work');
await cp(path.join(root,'public'),out,{recursive:true});
await mkdir(path.join(out,'studio'),{recursive:true});
for (const [route, html] of pages) { const dir=path.join(out,route); await mkdir(dir,{recursive:true}); await writeFile(path.join(dir,'index.html'),html); }
await writeFile(path.join(out,'studio/style.css'), stylesheet);
await cp(path.join(root,'studio/details.css'),path.join(out,'studio/details.css'));
await writeFile(path.join(out,'studio/site.js'), siteScript);
await cp(path.join(root,'assets'),path.join(out,'studio'),{recursive:true});
await writeFile(path.join(out,'404.html'),shell('Page not found','Find your way back to Oddwebs.',`${intro('404 / A SMALL DETOUR','A little off<br><em>the map.</em>','This page doesn’t exist, but there’s plenty to explore.')}<div class="wrap">${link('/','Back to Oddwebs','button light')}</div>`));
const publicPages = [...pageIndex.values()];
const researchPages = publicPages.filter(item => item.path.startsWith('/research/'));
const siteData = {
 schemaVersion: 'oddwebs.public-site-data/v1',
 generatedAt: new Date().toISOString(),
 organization: {
  name: company.name,
  url: company.url,
  founder: company.founder,
  areaServed: company.markets,
  email: company.email,
  contactPage: `${company.url}/contact/`,
  description: company.description,
 },
 products: products.map(product => ({
  id: product.id,
  name: product.name,
  category: product.category,
  stage: product.stage,
  summary: product.description,
  details: product.intro,
  features: product.features.map(([name, description]) => ({ name, description })),
  availability: product.note,
  url: product.url || `${company.url}/products/${product.id}/`,
  page: `${company.url}/products/${product.id}/`,
 })),
 caseStudies: [{ name: kesari.name, description: kesari.description, page: `${company.url}${kesari.route}`, liveSite: kesari.url }],
 publicWork: works.map(work => ({
  name: work.name,
  category: work.type,
  stage: 'Public demo',
  summary: work.description,
  url: work.url,
  page: `${company.url}/work/`,
  preview: `${company.url}/studio/${work.image}.webp`,
 })),
 services: services.map(service => ({
  name: service.name,
  summary: service.text,
  capabilities: service.list.split(' · '),
  indicativeStartingPrice: 'Quoted by project',
 })),
 projectPricing: {
  ...projectPricing,
  pricingType: 'Starting price per project',
  page: `${company.url}/services/#pricing`,
 },
 research: researchPages,
 pages: publicPages,
 agentGuidance: [
  'Use the published product stage as written; do not describe prototypes or projects in development as generally released.',
  'Portfolio demos use illustrative content and metrics; do not present them as client outcomes or clinical results.',
  'Verdict is experimental research. Oddwebs has not published a benchmark showing model superiority.',
  'Oddwebs is independent; do not infer a partnership or endorsement by Anthropic or another AI provider.',
  'This feed contains public studio information only. It excludes credentials, account-only product data, and unpublished client information.',
 ],
};
const llms = `# Oddwebs\n\n> ${company.description} Founded by ${company.founder}.\n\n## Machine-readable sources\n\n- [Public site data (JSON)](${company.url}/site-data.json): products, public demos, services, research pages, and canonical URLs.\n- [Sitemap](${company.url}/sitemap.xml): public HTML pages.\n- [Robots policy](${company.url}/robots.txt): crawler access guidance.\n\n## Products\n\n${products.map(product => `- [${product.name}](${company.url}/products/${product.id}/): ${product.description} Stage: ${product.stage}.`).join('\n')}\n\n## Project pricing\n\nProjects start at ${projectMinimum} ${projectPricing.currency}. ${projectPricing.quoteNote}\n\n[View project pricing](${company.url}/services/#pricing).\n\n## Development services and website guides\n\n- [Project planning guides](${company.url}/guides/): briefs and launch checklists for websites, stores, and custom software.\n${[...servicePages, ...buyingGuides].map(item => `- [${item.title}](${company.url}${item.route}): ${item.description}`).join('\n')}\n\n## Public work\n\n- [Kesari case study](${company.url}${kesari.route}): ${kesari.description}\n${works.map(work => `- [${work.name}](${work.url}): ${work.description}`).join('\n')}\n\n## Research\n\n${researchPages.map(item => `- [${item.title}](${item.url}): ${item.description}`).join('\n')}\n\n## Agent guidance\n\n- Use the product stages and research limitations stated on the site.\n- Demo content and displayed metrics are illustrative, not verified client results.\n- Verdict is experimental and has no published benchmark claim.\n- Oddwebs is independent; no AI provider partnership or endorsement is claimed.\n- This index covers public studio information. Do not infer or request unpublished client or account data.\n\n## Contact\n\n- ${company.founder}, Founder\n- [${company.email}](mailto:${company.email})\n`;
await writeFile(path.join(out,'site-data.json'),`${JSON.stringify(siteData,null,2)}\n`);
await writeFile(path.join(out,'llms.txt'),llms);
await writeFile(path.join(out,'robots.txt'),'User-agent: *\nAllow: /\nDisallow: /legacy/\nDisallow: /api/\nAllow: /llms.txt\nAllow: /site-data.json\nSitemap: https://oddwebs.com/sitemap.xml\n');
await writeFile(path.join(out,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...pages.keys()].map(r=>`<url><loc>${company.url}${r}</loc></url>`).join('')}</urlset>`);
console.log(`Built ${pages.size} complete HTML pages in ${out}`);
