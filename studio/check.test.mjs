import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHandler, validateEnquiry } from '../api/contact.js';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const valid = {
  name: 'Preview Test',
  email: 'preview@example.com',
  subject: 'New project',
  message: 'Hi!',
  website: '',
};
const allowLimiter = { limit: async () => ({ success: true, remaining: 4, reset: Date.now() + 600_000 }) };
const request = body => ({ method: 'POST', headers: { 'x-forwarded-for': '203.0.113.5' }, body });

function response() {
  return {
    code: 200,
    headers: {},
    setHeader(key, value) { this.headers[key] = value; },
    status(code) { this.code = code; return this; },
    json(value) { this.data = value; return this; },
  };
}

test('enquiries reject injection, invalid fields and bot submissions', () => {
  assert.equal(validateEnquiry({ ...valid, email: 'invalid' }), null);
  assert.equal(validateEnquiry({ ...valid, subject: 'Project\nBcc: other@example.com' }), null);
  assert.equal(validateEnquiry({ ...valid, website: 'bot' }), null);
  assert.equal(validateEnquiry({ ...valid, message: '' }).message, '');
  assert.equal(validateEnquiry({ ...valid, message: undefined }).message, '');
  assert.equal(validateEnquiry({ ...valid, message: 'x'.repeat(5001) }), null);
  assert.equal(validateEnquiry(valid).email, valid.email);
  assert.equal(validateEnquiry({ ...valid, sourcePage: 'https://example.com/?email=private', submissionId: 'invalid' }).sourcePage, '/contact/');
  assert.equal(validateEnquiry({ ...valid, submissionId: 'invalid' }).submissionId, null);
});

test('contact endpoint applies shared per-IP rate limiting and fails closed', async () => {
  const prior = process.env.UPSTASH_REDIS_REST_TOKEN;
  process.env.UPSTASH_REDIS_REST_TOKEN = 'test-only-secret';
  try {
    let identifier;
    const blocked = response();
    await createHandler(
      () => assert.fail('Rate-limited enquiries must not send'),
      undefined,
      { limit: async key => { identifier = key; return { success: false, remaining: 0, reset: Date.now() + 30_000 }; } },
    )(request(valid), blocked);
    assert.equal(blocked.code, 429);
    assert.ok(Number(blocked.headers['Retry-After']) >= 1);
    assert.notEqual(identifier, '203.0.113.5');

    const unavailable = response();
    await createHandler(() => assert.fail('Unavailable limiter must block sends'), undefined, {
      limit: async () => { throw new Error('Redis unavailable'); },
    })(request(valid), unavailable);
    assert.equal(unavailable.code, 503);

    const noConfiguration = response();
    await createHandler(() => assert.fail('Missing limiter config must block sends'), undefined, null)(request(valid), noConfiguration);
    assert.equal(noConfiguration.code, 503);
  } finally {
    if (prior === undefined) delete process.env.UPSTASH_REDIS_REST_TOKEN;
    else process.env.UPSTASH_REDIS_REST_TOKEN = prior;
  }
});

test('contact reports only provider-confirmed acceptance; no external email is sent', async () => {
  const prior = {
    key: process.env.RESEND_API_KEY,
    from: process.env.RESEND_FROM_EMAIL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
  };
  try {
    process.env.UPSTASH_REDIS_REST_TOKEN = 'test-only-secret';
    delete process.env.RESEND_API_KEY;
    delete process.env.RESEND_FROM_EMAIL;

    const disabled = response();
    await createHandler(() => assert.fail('Must not send'), undefined, allowLimiter)(request(valid), disabled);
    assert.equal(disabled.code, 503);

    const method = response();
    await createHandler()({ method: 'GET' }, method);
    assert.equal(method.code, 405);

    const invalid = response();
    await createHandler(undefined, undefined, allowLimiter)(request('not json'), invalid);
    assert.equal(invalid.code, 400);

    process.env.RESEND_API_KEY = 'test-only';
    process.env.RESEND_FROM_EMAIL = 'test@example.com';
    for (const outcome of [{ error: { message: 'rejected' } }, { data: {} }, null]) {
      const res = response();
      await createHandler(async () => outcome, undefined, allowLimiter)(request(valid), res);
      assert.equal(res.code, 502);
      assert.equal(res.data.success, false);
    }

    const sourcePage = '/services/custom-software-development/';
    const submissionId = '55991b6a-aaab-4cf3-af0a-844b287438de';
    const receipts = [];
    const handler = createHandler(
      async (payload, options) => {
        assert.equal(payload.replyTo, valid.email);
        assert.equal(payload.text, `Name: ${valid.name}\nEmail: ${valid.email}\nTopic: ${valid.subject}\nService page: https://oddwebs.com${sourcePage}\n\nNotes:\n${valid.message}`);
        assert.deepEqual(options, { idempotencyKey: `oddwebs-contact/${submissionId}` });
        return { data: { id: 'local-mock' } };
      },
      async (data, receiptId) => {
        assert.equal(data.message, valid.message);
        assert.equal(data.sourcePage, sourcePage);
        receipts.push(receiptId);
      },
      allowLimiter,
    );
    for (const res of [response(), response()]) {
      await handler(request({ ...valid, sourcePage, submissionId }), res);
      assert.equal(res.code, 200);
      assert.equal(res.data.success, true);
    }
    assert.deepEqual(receipts, ['local-mock', 'local-mock']);
  } finally {
    for (const [key, value] of [
      ['RESEND_API_KEY', prior.key],
      ['RESEND_FROM_EMAIL', prior.from],
      ['UPSTASH_REDIS_REST_TOKEN', prior.token],
    ]) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});

test('all public HTML pages have complete metadata, local assets and working internal links', async () => {
  const files = (await readdir(root, { recursive: true }))
    .filter(file => file.endsWith('.html') && !file.startsWith(`legacy${path.sep}`) && file !== '404.html');
  assert.equal(files.length, 32);
  const home = await readFile(path.join(root, 'index.html'), 'utf8');
  const contact = await readFile(path.join(root, 'contact', 'index.html'), 'utf8');
  const services = await readFile(path.join(root, 'services', 'index.html'), 'utf8');
  const selectedWork = await readFile(path.join(root, 'work', 'index.html'), 'utf8');
  assert.ok(selectedWork.includes('href="/work/kesari/"'));
  const guides = await readFile(path.join(root, 'guides', 'index.html'), 'utf8');
  for (const slug of ['small-business-website-cost', 'website-redesign-checklist', 'website-project-brief-template', 'ecommerce-launch-checklist', 'custom-software-project-brief', 'mobile-app-project-brief']) {
    assert.ok(guides.includes(`href="/guides/${slug}/"`), `${slug}: missing from guide directory`);
    if (slug === 'small-business-website-cost') continue;
    const guidePage = await readFile(path.join(root, 'guides', slug, 'index.html'), 'utf8');
    const graph = JSON.parse(guidePage.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])['@graph'];
    const article = graph.find(node => node['@type'] === 'Article');
    assert.equal(article.author['@id'], 'https://oddwebs.com/#organization');
    assert.ok(guidePage.includes(`<time datetime="${article.datePublished}">`), `${slug}: article publication date is not visible`);
  }
  for (const [slug, subject, linkFromHome] of [
    ['web-development', 'Web development', true],
    ['ecommerce-development', 'Ecommerce development', true],
    ['mobile-app-development', 'Mobile app development', true],
    ['custom-software-development', 'Custom software development', true],
    ['restaurant-website-design', 'Restaurant website design', false],
    ['website-redesign', 'Website redesign', false],
  ]) {
    const service = await readFile(path.join(root, 'services', slug, 'index.html'), 'utf8');
    if (linkFromHome) assert.ok(home.includes(`href="/services/${slug}/"`), `${slug}: missing homepage link`);
    assert.ok(services.includes(`/services/${slug}/`), `${slug}: missing service hub link`);
    assert.ok(service.includes(`/contact/?subject=${encodeURIComponent(subject)}&amp;source=${encodeURIComponent(`/services/${slug}/`)}`), `${slug}: missing quote link or attribution`);
    assert.ok(contact.includes(`<option>${subject}</option>`), `${slug}: missing contact subject`);
    assert.ok(service.includes('Projects start at $199 USD.'), `${slug}: missing starting price`);
    assert.ok(service.includes('We quote each project separately based on its scope.'), `${slug}: missing quote policy`);
    assert.ok(service.includes('<nav class="page-breadcrumb" aria-label="Breadcrumb">'));
    const graph = JSON.parse(service.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])['@graph'];
    const breadcrumb = graph.find(node => node['@type'] === 'BreadcrumbList');
    assert.deepEqual(breadcrumb.itemListElement.map(item => item.item), [
      'https://oddwebs.com/services/', `https://oddwebs.com/services/${slug}/`,
    ]);
    const serviceNode = graph.find(node => node['@type'] === 'Service');
    assert.equal(serviceNode.name, subject);
    assert.deepEqual(serviceNode.areaServed.map(market => market.name), ['United States', 'Canada']);
  }
  for (const file of files) {
    const html = await readFile(path.join(root, file), 'utf8');
    assert.equal((html.match(/<h1(?:\s[^>]*)?>/g) || []).length, 1, file);
    assert.doesNotMatch(html, /Bangalore|Bengaluru|Asia\/Kolkata|UTC\+5:30/i, `${file}: studio location`);
    for (const snippet of [
      'name="description"',
      'rel="canonical"',
      'application/ld+json',
      '"@type":"WebSite"',
      'rel="alternate" type="application/json" href="/site-data.json"',
      'rel="alternate" type="text/plain" href="/llms.txt"',
      'id="main"',
    ]) assert.ok(html.includes(snippet), `${file}: ${snippet}`);
    for (const match of html.matchAll(/(?:href|src)="(\/[^\"]*)"/g)) {
      const url = new URL(match[1], 'https://oddwebs.com');
      let target = path.join(root, decodeURIComponent(url.pathname));
      if ((await stat(target)).isDirectory()) target = path.join(target, 'index.html');
      assert.ok((await stat(target)).isFile(), `${file}: ${match[1]}`);
      if (url.hash) {
        const destination = await readFile(target, 'utf8');
        assert.ok(destination.includes(`id="${url.hash.slice(1)}"`), `${file}: missing ${url.hash}`);
      }
    }
    assert.ok(!/InventoryAvangers|BizzHouse|320%|99\.4%|4\.9\/5/.test(html), `${file}: unsupported/private content`);
  }
});

test('AI discovery files expose structured public data without private work records', async () => {
  const siteData = JSON.parse(await readFile(path.join(root, 'site-data.json'), 'utf8'));
  const serialized = JSON.stringify(siteData);
  assert.equal(siteData.schemaVersion, 'oddwebs.public-site-data/v1');
  assert.equal(siteData.organization.name, 'Oddwebs');
  assert.deepEqual(siteData.organization.areaServed, ['United States', 'Canada']);
  assert.doesNotMatch(serialized, /Bangalore|Bengaluru/i);
  assert.deepEqual(siteData.products.map(product => product.name), ['Odd Ecosys', 'Odd Form', 'Oddbroadcast']);
  assert.equal(siteData.products.find(product => product.name === 'Oddbroadcast').stage, 'In development');
  assert.equal(siteData.publicWork.length, 5);
  assert.equal(siteData.caseStudies[0].page, 'https://oddwebs.com/work/kesari/');
  assert.equal(siteData.pages.length, 32);
  const sitemap = await readFile(path.join(root, 'sitemap.xml'), 'utf8');
  assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]).sort(),
    siteData.pages.map(page => page.url).sort());
  assert.ok(!/inventory|confidential|InventoryAvangers|BizzHouse/i.test(serialized));

  const llms = await readFile(path.join(root, 'llms.txt'), 'utf8');
  assert.ok(llms.includes('https://oddwebs.com/site-data.json'));
  assert.ok(llms.includes('Oddwebs is independent'));
  assert.ok(llms.includes('illustrative'));
  assert.ok(llms.includes('https://oddwebs.com/work/kesari/'));
  assert.ok(llms.includes('https://oddwebs.com/guides/website-project-brief-template/'));
  assert.doesNotMatch(llms, /Bangalore|Bengaluru/i);
  assert.ok(!/inventory|confidential|InventoryAvangers|BizzHouse/i.test(llms));

  const robots = await readFile(path.join(root, 'robots.txt'), 'utf8');
  assert.ok(robots.includes('Allow: /site-data.json'));
  assert.ok(robots.includes('Allow: /llms.txt'));
  assert.ok(robots.includes('Disallow: /api/'));

  const vercel = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
  for (const source of ['/site-data.json', '/llms.txt']) {
    const route = vercel.headers.find(item => item.source === source);
    assert.ok(route, `${source}: deployment route headers`);
    assert.equal(route.headers.find(header => header.key === 'Access-Control-Allow-Origin')?.value, '*');
  }
});
