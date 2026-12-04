import React, { Suspense, lazy } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, MessageCircle } from 'lucide-react';
import { Toaster } from 'sonner';
import Navbar1 from './ui/navbar-1';
import { SITE, whatsappLink } from '../data/site';
import { businessProducts, products } from '../data/products';
import { caseStudies } from '../data/work';
import { solutions } from '../data/solutions';
import { useMounted } from '../lib/hydration';

/* Loaded after the page is ready. If it can't load, the site carries on without it. */
const LazyAssistant = lazy(() => import('./assistant/Assistant').catch(() => ({ default: () => null })));
const AssistantMount: React.FC = () =>
  useMounted() ? <Suspense fallback={null}><LazyAssistant /></Suspense> : null;

const socials = [
  { label: 'Instagram', href: SITE.social.instagram },
  { label: 'LinkedIn', href: SITE.social.linkedin },
  { label: 'Facebook', href: SITE.social.facebook },
  { label: 'YouTube', href: SITE.social.youtube },
].filter((s) => s.href); // only show networks with a real URL

/** Product named in the WhatsApp pre-filled message, based on the current page. */
const productForPath = (path: string) => {
  const p = businessProducts.find((x) => x.route && path.startsWith(x.route));
  if (p) return p.name;
  const s = solutions.find((x) => path.startsWith(x.route));
  return s ? s.name : undefined;
};

const WhatsAppButton: React.FC = () => {
  const { pathname } = useLocation();
  return (
    <a
      href={whatsappLink(productForPath(pathname))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with 4ARKS on WhatsApp"
      data-track="whatsapp-click"
      className="fixed z-40 right-4 bottom-4 md:right-6 md:bottom-6 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_14px_30px_-10px_rgba(37,211,102,0.8)] hover:scale-105 transition-transform"
    >
      <MessageCircle size={24} />
    </a>
  );
};

const col = 'text-dark/75 hover:text-accent transition-colors';

const Footer: React.FC = () => (
  <footer className="px-3 md:px-4 pb-3 md:pb-4">
    <div className="relative overflow-hidden rounded-[32px] md:rounded-[40px] bg-white border border-dark/[0.05]">
      <div
        aria-hidden
        className="pointer-events-none select-none absolute inset-x-0 top-6 md:top-2 text-center font-display font-semibold leading-none tracking-[-0.06em] text-[30vw] md:text-[22vw]"
        style={{ background: 'linear-gradient(180deg, rgba(14,14,14,0.07) 0%, rgba(14,14,14,0) 80%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}
      >
        4ARKS
      </div>

      <div className="relative px-6 md:px-12 pt-24 md:pt-40 pb-8">
        <div className="flex flex-col items-center text-center">
          <span className="fa-icon-tile !w-14 !h-14 !rounded-2xl">
            <img src="/icon-128.png" alt="4ARKS logo" width={32} height={32} className="w-8 h-8 object-contain" />
          </span>
          <p className="mt-5 text-[15px] text-dark font-medium">Get connected<br />with 4ARKS on social</p>
          <p className="text-[13px] fa-muted mt-1">Don’t miss our new launches</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 pl-4 pr-1.5 rounded-full bg-[#F4F4F2] border border-dark/[0.05] text-[13px] text-dark hover:bg-dark hover:text-white transition-colors group"
              >
                {s.label}
                <span className="w-7 h-7 rounded-full bg-dark text-white flex items-center justify-center group-hover:bg-accent transition-colors"><ArrowUpRight size={13} /></span>
              </a>
            ))}
          </div>
          <p className="mt-8 font-display text-[22px] tracking-[-0.03em] text-dark">{SITE.descriptor}</p>
        </div>

        <div className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-[13px]">
          <div>
            <p className="text-dark/40 mb-3">Apps</p>
            <ul className="space-y-2">
              {products.filter((p) => p.route).map((p) => (
                <li key={p.key}><Link to={p.route!} className={col}>{p.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-dark/40 mb-3">Custom &amp; Growth</p>
            <ul className="space-y-2">
              <li><Link to="/custom" className={col}>Custom software</Link></li>
              <li><Link to="/custom/ai-agents" className={col}>WhatsApp agents</Link></li>
              <li><Link to="/custom/automation" className={col}>Automation</Link></li>
              <li><Link to="/growth" className={col}>Growth services</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-dark/40 mb-3">Company</p>
            <ul className="space-y-2">
              <li><Link to="/about" className={col}>About</Link></li>
              {caseStudies.length > 0 && <li><Link to="/work" className={col}>Work</Link></li>}
              <li><Link to="/careers" className={col}>Careers</Link></li>
              <li><Link to="/blog" className={col}>Blog</Link></li>
              <li><Link to="/partners" className={col}>Partners</Link></li>
              <li><Link to="/contact" className={col}>Contact</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-dark/40 mb-3">Reach us</p>
            <ul className="space-y-2">
              <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={col}>WhatsApp {SITE.whatsappDisplay}</a></li>
              <li><a href={`mailto:${SITE.email}`} className={`${col} break-all`}>{SITE.email}</a></li>
              <li className="text-dark/60">{SITE.address || `${SITE.city}, ${SITE.region}`}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-dark/[0.06] flex flex-col md:flex-row items-center justify-between gap-4 text-[12px] text-dark/45">
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            <Link to="/about" className="hover:text-dark">About</Link>
            <Link to="/apps" className="hover:text-dark">Apps</Link>
            <Link to="/pricing" className="hover:text-dark">Pricing</Link>
            <Link to="/privacy" className="hover:text-dark">Privacy</Link>
            <Link to="/terms" className="hover:text-dark">Terms</Link>
            <Link to="/refund" className="hover:text-dark">Refund policy</Link>
          </div>
          <p className="text-center">© 2026 4ARKS. All rights reserved. · Made in Bhopal, India</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-1.5 hover:text-dark cursor-pointer">
            Back to top <ArrowUp size={12} />
          </button>
        </div>
      </div>
    </div>
  </footer>
);

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen flex flex-col font-sans selection:bg-accent selection:text-white bg-bg">
    <Navbar1 />
    <main className="grow">{children}</main>
    <Footer />
    <WhatsAppButton />
    <AssistantMount />
    <Toaster position="top-center" richColors closeButton />
  </div>
);
