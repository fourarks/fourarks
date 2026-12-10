/**
 * Builds what the AI assistant knows, from content that is already public:
 * each prerendered page's description and FAQs, plus the feature lists in src/data.
 * Called at the end of scripts/prerender.mjs. Output: api/_lib/knowledge.ts
 *
 * Keep it small: Groq's free plan allows 8K tokens a minute, so each question sends
 * only CORE plus the couple of sections that match it (see api/_lib/search.ts).
 */
import fs from 'node:fs';
import path from 'node:path';

// Pages the assistant should not send people to (empty, or only reached after a form).
const SKIP = new Set(['/thank-you', '/work', '/404']);

// Everyday words visitors use (including Hinglish) that the page text may not contain.
const EXTRA_WORDS = {
  '/apps/syncic': 'coaching institute tuition classes student admission counsellor school teacher academy',
  '/apps/dsync': 'property real estate builder broker flat plot site visit',
  '/apps/rentdesk': 'car bike rental vehicle self drive gaadi scooter',
  '/apps/apply-pilot': 'job application fresher resume cv placement student beta',
  '/custom/ai-agents': 'whatsapp bot chatbot calling voice auto reply',
  '/custom/web-apps': 'website app mobile android ios ecommerce develop banwana',
  '/custom/crm-erp': 'crm erp sales leads inventory billing',
  '/custom/automation': 'automate workflow excel sheet manual repeat',
  '/growth/seo-geo': 'google ranking seo search chatgpt visibility',
  '/growth/social-media': 'instagram facebook reels posts linkedin',
  '/growth/ads': 'ads advertising meta google leads marketing campaign',
  '/growth/branding': 'logo brand design identity',
  '/growth': 'marketing customers grow audit',
  '/pricing': 'price cost rate charges fee fees kitna paisa budget plan gst payment emi',
  '/demo': 'demo book call meeting appointment trial try',
  '/careers': 'job internship intern hiring career apply vacancy naukri stipend work salary',
  '/contact': 'contact phone number email address office whatsapp location',
  '/partners': 'partner reseller agency commission refer',
  '/about': 'who company team founder about',
  '/refund': 'refund cancel cancellation money back',
  '/privacy': 'privacy data safe security',
};

const decode = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

function faqsFrom(head) {
  const out = [];
  for (const m of head.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    let json;
    try { json = JSON.parse(m[1]); } catch { continue; }
    for (const item of [json, ...(json['@graph'] || [])].flat()) {
      if (item['@type'] !== 'FAQPage') continue;
      for (const q of item.mainEntity || []) out.push(`Q: ${q.name} A: ${q.acceptedAnswer?.text}`);
    }
  }
  return out;
}

export function writeKnowledge({ root, heads, data }) {
  const { SITE, products, solutions, industries, roles, internshipDetails, customProcess, handover } = data;
  const details = {};
  const labels = {
    '/': 'Home', '/apps': 'All apps', '/custom': 'Custom software', '/growth': 'Growth services', '/industries': 'Industries',
    '/pricing': 'Pricing', '/demo': 'Book a free demo', '/about': 'About 4ARKS', '/careers': 'Careers', '/contact': 'Contact us',
    '/privacy': 'Privacy policy', '/terms': 'Terms', '/refund': 'Refund policy', '/blog': 'Blog', '/partners': 'Partner programme',
  };

  for (const p of products) {
    if (!p.route) continue;
    labels[p.route] = p.name;
    details[p.route] = [`Status: ${p.status}. For: ${p.whoFor}. Price: ${p.pricing}.`, p.whatIs, `Features: ${p.features.map((f) => `${f.title}: ${f.body}`).join(' ')}`];
  }
  for (const s of solutions) {
    labels[s.route] = s.name;
    details[s.route] = [s.sub, `What we build or do: ${s.build.items.map((i) => i.title).join(', ')}.`, ...(s.included ? [`Included: ${s.included.join(', ')}.`] : [])];
  }
  for (const i of industries) {
    labels[i.route] = i.name;
    details[i.route] = [i.sub, `Custom software: ${i.custom.items.join(', ')}.`, `Growth: ${i.growth.items.join(', ')}.`];
  }
  const jobs = 'Applications for this batch close on 11 December 2026 at 12:00 AM IST, and the form closes by itself then. After that, every applicant gets an email update. Round 2 is a task submission and Round 3 is an online or offline interview.';
  details['/careers'] = [jobs, `Roles: ${roles.map((r) => r.title).join(', ')}.`, internshipDetails.map(([k, v]) => `${k}: ${v}.`).join(' ')];
  for (const r of roles) {
    labels[r.route] = r.title;
    details[r.route] = [jobs, `Skills needed: ${r.skills.join(' ')}`];
  }
  details['/custom'] = [`Process: ${customProcess.map((s) => s.title).join(', ')}. You receive: ${handover.join(', ')}.`];
  details['/contact'] = [`WhatsApp ${SITE.whatsappDisplay}. Email ${SITE.email}. Based in ${SITE.city}, ${SITE.region}, India.`];
  details['/pricing'] = ['Apps: setup fee plus monthly or yearly plan. Custom: project fee plus yearly care plan. Growth: monthly retainer. Exact prices are shared in the free demo.'];

  const sections = [];
  for (const [route, head] of Object.entries(heads)) {
    if (SKIP.has(route)) continue;
    const title = decode(head.match(/<title>([\s\S]*?)<\/title>/)?.[1] || route);
    const desc = decode(head.match(/<meta name="description" content="([^"]*)"/)?.[1] || '');
    sections.push({
      path: route,
      label: labels[route] || title.replace(/\s*[|–-]\s*4ARKS.*$/, ''),
      words: EXTRA_WORDS[route] || '',
      text: [desc, ...(details[route] || []), ...faqsFrom(head)].join('\n'),
    });
  }

  const core = [
    `4ARKS is an AI-native software company in ${SITE.city}, India, founded January 2026. It serves businesses across India.`,
    `Contact: WhatsApp ${SITE.whatsappDisplay}, email ${SITE.email}.`,
    'Three lines of business:',
    `1. Apps (ready-made, setup fee + monthly plan): ${products.map((p) => `${p.name} = ${p.category}, ${p.status}`).join('; ')}.`,
    '2. Custom software (project fee + yearly care plan, client owns the code): CRMs and ERPs, WhatsApp and voice agents, automation, web and mobile apps, institutions.',
    '3. Growth (monthly retainer): SEO and AI search, social media, ads, branding. A free growth audit is sent on WhatsApp within 48 hours.',
    'No exact prices are published. They are shared in a free demo.',
    `Careers: remote tech internships. ${jobs} No fee is ever charged.`,
  ].join('\n');

  const file = path.join(root, 'api', '_lib', 'knowledge.ts');
  fs.writeFileSync(
    file,
    `// GENERATED by scripts/build-knowledge.mjs during "npm run build". Do not edit.\n` +
      `export interface Section { path: string; label: string; words: string; text: string }\n` +
      `export const CORE = ${JSON.stringify(core)};\n` +
      `export const SECTIONS: Section[] = ${JSON.stringify(sections, null, 1)};\n`
  );
  console.log(`  ✓ assistant knowledge: ${sections.length} pages, ${Math.round(fs.statSync(file).size / 1024)} kB`);
}
