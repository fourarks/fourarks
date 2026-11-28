import React, { Suspense } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import { markHydrated } from './lib/hydration';
import { lazyPage, prefetchPages } from './lib/chunkReload';

const AppsHub = lazyPage(() => import('./pages/apps/AppsHub'));
const Syncic = lazyPage(() => import('./pages/apps/Syncic'));
const Dsync = lazyPage(() => import('./pages/apps/Dsync'));
const RentDesk = lazyPage(() => import('./pages/apps/RentDesk'));
const ApplyPilot = lazyPage(() => import('./pages/apps/ApplyPilot'));
const IndustriesHub = lazyPage(() => import('./pages/industries/IndustriesHub'));
const RealEstate = lazyPage(() => import('./pages/industries/RealEstate'));
const Coaching = lazyPage(() => import('./pages/industries/Coaching'));
const Rentals = lazyPage(() => import('./pages/industries/Rentals'));
const RestaurantsRetail = lazyPage(() => import('./pages/industries/RestaurantsRetail'));
const Clinics = lazyPage(() => import('./pages/industries/Clinics'));
const Hospitality = lazyPage(() => import('./pages/industries/Hospitality'));
const WorkPage = lazyPage(() => import('./pages/WorkPage'));
const CaseStudyPage = lazyPage(() => import('./pages/WorkPage').then((m) => ({ default: m.CaseStudyPage })));
const BlogIndex = lazyPage(() => import('./pages/BlogPage'));
const BlogPost = lazyPage(() => import('./pages/BlogPage').then((m) => ({ default: m.BlogPost })));
const PartnersPage = lazyPage(() => import('./pages/PartnersPage'));
const CustomHub = lazyPage(() => import('./pages/custom/CustomHub'));
const CrmErp = lazyPage(() => import('./pages/custom/CrmErp'));
const AiAgents = lazyPage(() => import('./pages/custom/AiAgents'));
const Automation = lazyPage(() => import('./pages/custom/Automation'));
const WebApps = lazyPage(() => import('./pages/custom/WebApps'));
const Institutions = lazyPage(() => import('./pages/custom/Institutions'));
const GrowthHub = lazyPage(() => import('./pages/growth/GrowthHub'));
const SeoGeo = lazyPage(() => import('./pages/growth/SeoGeo'));
const SocialMedia = lazyPage(() => import('./pages/growth/SocialMedia'));
const Ads = lazyPage(() => import('./pages/growth/Ads'));
const Branding = lazyPage(() => import('./pages/growth/Branding'));
const PricingPage = lazyPage(() => import('./pages/PricingPage'));
const AboutPage = lazyPage(() => import('./pages/AboutPage'));
const CareersPage = lazyPage(() => import('./pages/Careers'));
const FullStackIntern = lazyPage(() => import('./pages/careers/FullStackIntern'));
const AiMlIntern = lazyPage(() => import('./pages/careers/AiMlIntern'));
const UiUxIntern = lazyPage(() => import('./pages/careers/UiUxIntern'));
const ContactPage = lazyPage(() => import('./pages/ContactPage'));
const DemoPage = lazyPage(() => import('./pages/DemoPage'));
const ThankYouPage = lazyPage(() => import('./pages/ThankYouPage'));
const LegalPage = lazyPage(() => import('./pages/LegalPage'));
const NotFound = lazyPage(() => import('./pages/NotFound'));

const PageFallback = () => <div className="min-h-screen bg-bg" aria-busy="true" />;

/** Old URLs → new URLs (also mirrored as 301s in vercel.json and public/_redirects). */
export const redirects: [string, string][] = [
  ['/services', '/custom'],
  ['/services/ai-crm', '/custom/crm-erp'],
  ['/services/whatsapp-call-automation', '/custom/ai-agents'],
  ['/services/workflow-automation', '/custom/automation'],
  ['/services/website-development', '/custom/web-apps'],
  ['/services/branding-design', '/growth/branding'],
  ['/get-started', '/demo'],
  ['/process', '/about'],
];

function App() {
  const location = useLocation();

  React.useEffect(() => {
    markHydrated();
    // Warm up the other pages' scripts in the background so links open instantly.
    window.addEventListener('load', prefetchPages, { once: true });
    if (document.readyState === 'complete') prefetchPages();
  }, []);

  React.useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <Layout>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route index element={<Home />} />

          <Route path="/apps" element={<AppsHub />} />
          <Route path="/apps/syncic" element={<Syncic />} />
          <Route path="/apps/dsync" element={<Dsync />} />
          <Route path="/apps/rentdesk" element={<RentDesk />} />
          <Route path="/apps/apply-pilot" element={<ApplyPilot />} />

          <Route path="/industries" element={<IndustriesHub />} />
          <Route path="/industries/real-estate" element={<RealEstate />} />
          <Route path="/industries/coaching" element={<Coaching />} />
          <Route path="/industries/rentals" element={<Rentals />} />
          <Route path="/industries/restaurants-retail" element={<RestaurantsRetail />} />
          <Route path="/industries/clinics" element={<Clinics />} />
          <Route path="/industries/hospitality" element={<Hospitality />} />

          <Route path="/custom" element={<CustomHub />} />
          <Route path="/custom/crm-erp" element={<CrmErp />} />
          <Route path="/custom/ai-agents" element={<AiAgents />} />
          <Route path="/custom/automation" element={<Automation />} />
          <Route path="/custom/web-apps" element={<WebApps />} />
          <Route path="/custom/institutions" element={<Institutions />} />

          <Route path="/growth" element={<GrowthHub />} />
          <Route path="/growth/seo-geo" element={<SeoGeo />} />
          <Route path="/growth/social-media" element={<SocialMedia />} />
          <Route path="/growth/ads" element={<Ads />} />
          <Route path="/growth/branding" element={<Branding />} />

          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/partners" element={<PartnersPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/careers/full-stack-developer-intern" element={<FullStackIntern />} />
          <Route path="/careers/ai-ml-engineer-intern" element={<AiMlIntern />} />
          <Route path="/careers/ui-ux-frontend-developer-intern" element={<UiUxIntern />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/demo" element={<DemoPage />} />
          <Route path="/thank-you" element={<ThankYouPage />} />
          <Route path="/privacy" element={<LegalPage doc="privacy" />} />
          <Route path="/terms" element={<LegalPage doc="terms" />} />
          <Route path="/refund" element={<LegalPage doc="refund" />} />

          {redirects.map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}

export default App;
