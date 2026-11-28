import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE } from '../data/site';

interface SEOProps {
  title?: string; // page title; " | 4ARKS" is appended
  fullTitle?: string; // exact title, used as-is (homepage)
  description?: string;
  canonical?: string;
  ogType?: string;
  ogImage?: string;
  faqs?: { q: string; a: string }[]; // adds FAQPage schema
  jsonLd?: Record<string, unknown>[]; // extra page schema (e.g. SoftwareApplication)
  noindex?: boolean;
}

export interface HeadData {
  title: string;
  description: string;
  canonical: string;
  ogType: string;
  ogImage: string;
  noindex: boolean;
  jsonLd: Record<string, unknown>[];
}

const DEFAULT_TITLE = '4ARKS | AI Software for Indian Businesses, Bhopal';
const DEFAULT_DESCRIPTION =
  '4ARKS builds AI software for Indian businesses: CRMs for coaching and real estate, rental software and custom apps. Book a free demo.';

/** Organization + LocalBusiness schema, on every page (website plan, SEO fix #5). */
const baseSchema = (): Record<string, unknown>[] => {
  const sameAs = Object.values(SITE.social).filter(Boolean);
  const address = {
    '@type': 'PostalAddress',
    ...(SITE.address ? { streetAddress: SITE.address } : {}),
    addressLocality: SITE.city,
    addressRegion: SITE.region,
    addressCountry: 'IN',
  };
  return [
    { '@context': 'https://schema.org', '@type': 'Organization', name: SITE.name, url: SITE.url, logo: `${SITE.url}/logo-dark.png`, email: SITE.email, sameAs },
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: SITE.name,
      url: SITE.url,
      image: `${SITE.url}/og-image.jpg`,
      telephone: `+${SITE.whatsappNumber}`,
      email: SITE.email,
      address,
      areaServed: 'IN',
    },
  ];
};

export function buildHead(props: SEOProps, pathname: string): HeadData {
  const title = props.fullTitle || (props.title ? `${props.title} | ${SITE.name}` : DEFAULT_TITLE);
  const description = props.description || DEFAULT_DESCRIPTION;
  const path = pathname === '/' ? '/' : pathname.replace(/\/$/, '');
  const canonical = props.canonical || `${SITE.url}${path}`;
  const ogImage = (props.ogImage || '/og-image.jpg').startsWith('http') ? props.ogImage! : `${SITE.url}${props.ogImage || '/og-image.jpg'}`;
  const jsonLd = [...baseSchema(), ...(props.jsonLd || [])];
  if (props.faqs?.length) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: props.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
  return { title, description, canonical, ogType: props.ogType || 'website', ogImage, noindex: !!props.noindex, jsonLd };
}

/** Collected during prerendering (no window); read by scripts/prerender.mjs. */
let ssrHead: HeadData | null = null;
export const takeSsrHead = () => {
  const h = ssrHead;
  ssrHead = null;
  return h;
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** HTML string for <head>, used by the prerender script. */
export function headToHtml(h: HeadData): string {
  const meta = (k: 'name' | 'property', id: string, c: string) => `<meta ${k}="${id}" content="${esc(c)}">`;
  return [
    `<title>${esc(h.title)}</title>`,
    meta('name', 'description', h.description),
    `<link rel="canonical" href="${esc(h.canonical)}">`,
    h.noindex ? meta('name', 'robots', 'noindex, follow') : '',
    meta('property', 'og:site_name', SITE.name),
    meta('property', 'og:title', h.title),
    meta('property', 'og:description', h.description),
    meta('property', 'og:type', h.ogType),
    meta('property', 'og:url', h.canonical),
    meta('property', 'og:image', h.ogImage),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', h.title),
    meta('name', 'twitter:description', h.description),
    meta('name', 'twitter:image', h.ogImage),
    `<script type="application/ld+json" id="page-jsonld">${JSON.stringify(h.jsonLd).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
}

function upsert(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}
function setMeta(key: 'name' | 'property', id: string, content: string) {
  upsert(`meta[${key}="${id}"]`, () => { const m = document.createElement('meta'); m.setAttribute(key, id); return m; }, 'content', content);
}

const SEO: React.FC<SEOProps> = (props) => {
  const { pathname } = useLocation();
  const head = buildHead(props, pathname);
  if (typeof window === 'undefined') ssrHead = head;

  const key = JSON.stringify(head);
  useEffect(() => {
    document.title = head.title;
    setMeta('name', 'description', head.description);
    upsert('link[rel="canonical"]', () => { const l = document.createElement('link'); l.setAttribute('rel', 'canonical'); return l; }, 'href', head.canonical);
    const robots = document.head.querySelector('meta[name="robots"]');
    if (head.noindex) setMeta('name', 'robots', 'noindex, follow');
    else robots?.remove();
    setMeta('property', 'og:site_name', SITE.name);
    setMeta('property', 'og:title', head.title);
    setMeta('property', 'og:description', head.description);
    setMeta('property', 'og:type', head.ogType);
    setMeta('property', 'og:url', head.canonical);
    setMeta('property', 'og:image', head.ogImage);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', head.title);
    setMeta('name', 'twitter:description', head.description);
    setMeta('name', 'twitter:image', head.ogImage);
    let s = document.getElementById('page-jsonld');
    if (!s) {
      s = document.createElement('script');
      s.id = 'page-jsonld';
      s.setAttribute('type', 'application/ld+json');
      document.head.appendChild(s);
    }
    s.textContent = JSON.stringify(head.jsonLd);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return null;
};

export default SEO;
