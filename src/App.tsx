import React, { Suspense, lazy } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import { markHydrated } from './lib/hydration';

const AppsHub = lazy(() => import('./pages/apps/AppsHub'));
const Syncic = lazy(() => import('./pages/apps/Syncic'));
const Dsync = lazy(() => import('./pages/apps/Dsync'));
const RentDesk = lazy(() => import('./pages/apps/RentDesk'));
const ApplyPilot = lazy(() => import('./pages/apps/ApplyPilot'));
const IndustriesHub = lazy(() => import('./pages/industries/IndustriesHub'));
const RealEstate = lazy(() => import('./pages/industries/RealEstate'));
const Coaching = lazy(() => import('./pages/industries/Coaching'));
const Rentals = lazy(() => import('./pages/industries/Rentals'));
const RestaurantsRetail = lazy(() => import('./pages/industries/RestaurantsRetail'));
const Clinics = lazy(() => import('./pages/industries/Clinics'));
const Hospitality = lazy(() => import('./pages/industries/Hospitality'));
const WorkPage = lazy(() => import('./pages/WorkPage'));
const CaseStudyPage = lazy(() => import('./pages/WorkPage').then((m) => ({ default: m.CaseStudyPage })));
const BlogIndex = lazy(() => import('./pages/BlogPage'));
const BlogPost = lazy(() => import('./pages/BlogPage').then((m) => ({ default: m.BlogPost })));
const PartnersPage = lazy(() => import('./pages/PartnersPage'));
const CustomHub = lazy(() => import('./pages/custom/CustomHub'));
const CrmErp = lazy(() => import('./pages/custom/CrmErp'));
const AiAgents = lazy(() => import('./pages/custom/AiAgents'));
const Automation = lazy(() => import('./pages/custom/Automation'));
const WebApps = lazy(() => import('./pages/custom/WebApps'));
const Institutions = lazy(() => import('./pages/custom/Institutions'));
const GrowthHub = lazy(() => import('./pages/growth/GrowthHub'));
const SeoGeo = lazy(() => import('./pages/growth/SeoGeo'));
const SocialMedia = lazy(() => import('./pages/growth/SocialMedia'));
const Ads = lazy(() => import('./pages/growth/Ads'));
const Branding = lazy(() => import('./pages/growth/Branding'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const CareersPage = lazy(() => import('./pages/Careers'));
const FullStackIntern = lazy(() => import('./pages/careers/FullStackIntern'));
const AiMlIntern = lazy(() => import('./pages/careers/AiMlIntern'));
const UiUxIntern = lazy(() => import('./pages/careers/UiUxIntern'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const DemoPage = lazy(() => import('./pages/DemoPage'));
const ThankYouPage = lazy(() => import('./pages/ThankYouPage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const NotFound = lazy(() => import('./pages/NotFound'));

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
