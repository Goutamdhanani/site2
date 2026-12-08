import { Resend } from 'resend';
import { createClient } from '@supabase/supabase-js';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { createHmac } from 'node:crypto';
import { isIP } from 'node:net';
import { websiteRoutes } from '../studio/website-pages.mjs';

const CONTACT_LIMIT = 5;
const CONTACT_WINDOW = '10 m';
const QUOTE_SOURCES = new Set(['/services/', ...Object.values(websiteRoutes)]);
const SUBMISSION_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
let sharedRateLimiter;

function getRateLimiter() {
  const { UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: token } = process.env;
  if (!url || !token) return null;
  if (!sharedRateLimiter) {
    sharedRateLimiter = new Ratelimit({
      redis: new Redis({ url, token }),
      limiter: Ratelimit.slidingWindow(CONTACT_LIMIT, CONTACT_WINDOW),
      analytics: false,
      prefix: 'oddwebs:contact:v1',
    });
  }
  return sharedRateLimiter;
}

function clientKey(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  const address = typeof forwarded === 'string'
    ? forwarded.split(',')[0].trim()
    : req.socket?.remoteAddress;
  const secret = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!address || isIP(address) === 0 || !secret) return null;
  // Keep raw visitor IPs out of the rate-limit database.
  return createHmac('sha256', secret).update(address).digest('hex');
}

async function storeEnquiry(data, receiptId) {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) return false;
  const db = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
  const { error } = await db.from('leads').upsert({
    lead_id: `studio-${receiptId}`,
    name: data.name,
    email: data.email,
    description: data.message,
    services: [data.subject],
    source: 'studio-contact',
    landing_page: data.sourcePage,
    priority: 'Medium',
  }, { onConflict: 'lead_id', ignoreDuplicates: true });
  if (error) throw new Error('Enquiry archive unavailable');
  return true;
}

export function validateEnquiry(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null;
  const fields = ['name', 'email', 'subject'];
  if (fields.some(key => typeof body[key] !== 'string')) return null;
  if (body.message !== undefined && typeof body.message !== 'string') return null;
  const data = {
    name: body.name.trim(),
    email: body.email.trim(),
    subject: body.subject.trim(),
    message: body.message?.trim() ?? '',
    sourcePage: QUOTE_SOURCES.has(body.sourcePage) ? body.sourcePage : '/contact/',
    submissionId: typeof body.submissionId === 'string' && SUBMISSION_ID.test(body.submissionId) ? body.submissionId : null,
  };
  if (
    !data.name || data.name.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.email.length > 254 ||
    !data.subject || data.subject.length > 120 ||
    data.message.length > 5000
  ) return null;
  if (/[\r\n]/.test(data.name + data.email + data.subject)) return null;
  if (body.website) return null;
  return data;
}

export function createHandler(
  send = async (payload, options) => new Resend(process.env.RESEND_API_KEY).emails.send(payload, options),
  store = storeEnquiry,
  rateLimiter = getRateLimiter,
) {
  return async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return res.status(405).json({ success: false, error: 'Method not allowed.' });
    }

    let body = req.body;
    if (typeof body === 'string') {
      try { body = JSON.parse(body); }
      catch { return res.status(400).json({ success: false, error: 'Invalid enquiry.' }); }
    }
    const data = validateEnquiry(body);
    if (!data) return res.status(400).json({ success: false, error: 'Please check the contact form fields.' });

    // Set this flag only after the project firewall limits this route on Vercel.
    const protectedByFirewall = process.env.VERCEL === '1' && process.env.CONTACT_VERCEL_FIREWALL === '1';
    if (!protectedByFirewall) {
      try {
        const limiter = typeof rateLimiter === 'function' ? rateLimiter() : rateLimiter;
        const identifier = clientKey(req);
        if (!limiter || !identifier) throw new Error('Missing rate limit configuration');
        const decision = await limiter.limit(identifier);
        if (typeof decision?.success !== 'boolean' || decision.reason === 'timeout') {
          throw new Error('Rate limit check did not complete');
        }
        if (!decision.success) {
          const retryAfter = Math.max(1, Math.ceil(((decision.reset ?? Date.now() + 60_000) - Date.now()) / 1000));
          res.setHeader('Retry-After', String(retryAfter));
          return res.status(429).json({ success: false, error: 'Too many enquiries. Please try again later.' });
        }
      } catch {
        console.warn('Contact rate limit unavailable; enquiry was not sent.');
        return res.status(503).json({ success: false, error: 'Enquiry delivery is temporarily unavailable.' });
      }
    }

    if (!process.env.RESEND_API_KEY || !process.env.RESEND_FROM_EMAIL) {
      console.warn('Contact email configuration is incomplete.');
      return res.status(503).json({ success: false, error: 'Email delivery is not configured. Please contact the founder directly.' });
    }

    try {
      const source = data.sourcePage === '/contact/' ? '' : `\nService page: https://oddwebs.com${data.sourcePage}`;
      const options = data.submissionId ? { idempotencyKey: `oddwebs-contact/${data.submissionId}` } : undefined;
      const result = await send({
        from: process.env.RESEND_FROM_EMAIL,
        to: process.env.ODD_CONTACT_EMAIL || 'goutamdhanani@gmail.com',
        replyTo: data.email,
        subject: `Oddwebs enquiry: ${data.subject}`,
        text: `Name: ${data.name}\nEmail: ${data.email}\nTopic: ${data.subject}${source}${data.message ? `\n\nNotes:\n${data.message}` : ''}`,
      }, options);
      if (result?.error || !result?.data?.id) {
        console.warn('Resend did not accept the contact email.', result?.error?.statusCode ?? 'no ID');
        return res.status(502).json({ success: false, error: 'Delivery could not be confirmed.' });
      }
      // Email acceptance is authoritative. An optional CRM failure must not invite duplicate sends.
      try { await store(data, result.data.id); }
      catch { console.warn('Contact email accepted; lead archive unavailable.'); }
      return res.status(200).json({ success: true });
    } catch {
      console.warn('Contact email request failed.');
      return res.status(502).json({ success: false, error: 'Delivery could not be confirmed.' });
    }
  };
}

export default createHandler();
