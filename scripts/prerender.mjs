/**
 * Build-time prerender: turns every route into a static HTML file with real content,
 * per-page <title>/meta/canonical and JSON-LD (website plan, SEO fix #2).
 *
 *   npm run build  →  vite build (client) + vite build --ssr + this script
 *
 * Output: dist/index.html (home), dist/<route>.html (e.g. dist/apps/syncic.html),
 * dist/404.html. Hosts with clean URLs (Vercel cleanUrls, Netlify pretty URLs)
 * serve /apps/syncic from apps/syncic.html.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { writeKnowledge } from './build-knowledge.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const routes = JSON.parse(fs.readFileSync(path.join(root, 'scripts', 'routes.json'), 'utf8'));

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const { render, ...data } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);
const heads = {}; // route → head HTML, reused for the assistant's knowledge

const stripHead = (html) =>
  html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta name="description"[^>]*>\s*/i, '')
    .replace(/<meta name="keywords"[^>]*>\s*/i, '');

const base = stripHead(template);
let failures = 0;

/* Route → page source, so each prerendered page can preload its own lazy chunk. */
const pageSource = {
  '/apps': 'src/pages/apps/AppsHub.tsx',
  '/apps/syncic': 'src/pages/apps/Syncic.tsx',
  '/apps/dsync': 'src/pages/apps/Dsync.tsx',
  '/apps/rentdesk': 'src/pages/apps/RentDesk.tsx',
  '/custom': 'src/pages/custom/CustomHub.tsx',
  '/custom/crm-erp': 'src/pages/custom/CrmErp.tsx',
  '/custom/ai-agents': 'src/pages/custom/AiAgents.tsx',
  '/custom/automation': 'src/pages/custom/Automation.tsx',
  '/custom/web-apps': 'src/pages/custom/WebApps.tsx',
  '/custom/institutions': 'src/pages/custom/Institutions.tsx',
  '/growth': 'src/pages/growth/GrowthHub.tsx',
  '/growth/seo-geo': 'src/pages/growth/SeoGeo.tsx',
  '/growth/social-media': 'src/pages/growth/SocialMedia.tsx',
  '/growth/ads': 'src/pages/growth/Ads.tsx',
  '/growth/branding': 'src/pages/growth/Branding.tsx',
  '/pricing': 'src/pages/PricingPage.tsx',
  '/about': 'src/pages/AboutPage.tsx',
  '/careers': 'src/pages/Careers.tsx',
  '/careers/full-stack-developer-intern': 'src/pages/careers/FullStackIntern.tsx',
  '/careers/ai-ml-engineer-intern': 'src/pages/careers/AiMlIntern.tsx',
  '/careers/ui-ux-frontend-developer-intern': 'src/pages/careers/UiUxIntern.tsx',
  '/contact': 'src/pages/ContactPage.tsx',
  '/demo': 'src/pages/DemoPage.tsx',
  '/thank-you': 'src/pages/ThankYouPage.tsx',
  '/privacy': 'src/pages/LegalPage.tsx',
  '/terms': 'src/pages/LegalPage.tsx',
  '/refund': 'src/pages/LegalPage.tsx',
  '/404': 'src/pages/NotFound.tsx',
  '/apps/apply-pilot': 'src/pages/apps/ApplyPilot.tsx',
  '/industries': 'src/pages/industries/IndustriesHub.tsx',
  '/industries/real-estate': 'src/pages/industries/RealEstate.tsx',
  '/industries/coaching': 'src/pages/industries/Coaching.tsx',
  '/industries/rentals': 'src/pages/industries/Rentals.tsx',
  '/industries/restaurants-retail': 'src/pages/industries/RestaurantsRetail.tsx',
  '/industries/clinics': 'src/pages/industries/Clinics.tsx',
  '/industries/hospitality': 'src/pages/industries/Hospitality.tsx',
  '/work': 'src/pages/WorkPage.tsx',
  '/blog': 'src/pages/BlogPage.tsx',
  '/partners': 'src/pages/PartnersPage.tsx',
  '/blog/how-coaching-institutes-lose-enquiries': 'src/pages/BlogPage.tsx',
  '/blog/what-is-geo': 'src/pages/BlogPage.tsx',
};
const manifestPath = path.join(dist, '.vite', 'manifest.json');
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {};
const entryKey = Object.keys(manifest).find((k) => manifest[k].isEntry);
const entryFiles = new Set([manifest[entryKey]?.file, ...(manifest[entryKey]?.imports || []).map((i) => manifest[i]?.file)]);

function preloadsFor(route) {
  const src = pageSource[route];
  if (!src || !manifest[src]) return '';
  const files = new Set();
  const walk = (key) => {
    const m = manifest[key];
    if (!m || files.has(m.file)) return;
    files.add(m.file);
    (m.imports || []).forEach(walk);
  };
  walk(src);
  return [...files]
    .filter((f) => !entryFiles.has(f))
    .map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`)
    .join('\n    ');
}

async function write(route, file) {
  try {
    const { html, head } = await render(route);
    heads[route] = head;
    const preload = preloadsFor(route);
    const out = base
      .replace('</head>', `    ${head}${preload ? `\n    ${preload}` : ''}\n</head>`)
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
    const target = path.join(dist, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, out);
    console.log(`  ✓ ${route.padEnd(26)} → ${file} (${Math.round(out.length / 1024)} kB)`);
  } catch (err) {
    failures++;
    console.error(`  ✗ ${route}: ${err?.stack || err}`);
  }
}

console.log('Prerendering pages…');
for (const route of routes) {
  await write(route, route === '/' ? 'index.html' : `${route.slice(1)}.html`);
}
await write('/404', '404.html');

if (!failures) writeKnowledge({ root, heads, data });

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
if (failures) {
  console.error(`${failures} page(s) failed to prerender.`);
  process.exit(1);
}
console.log(`Done: ${routes.length + 1} pages.`);
