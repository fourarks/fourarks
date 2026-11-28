import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import SEO from '../../components/SEO';
import PageHero from '../../components/site/PageHero';
import ContactBlock from '../../components/site/ContactBlock';
import { Reveal, SectionHeader, FAQSection, Pill } from '../../components/site/primitives';
import { ServiceArt } from '../../components/site/visuals';
import { growthServices, growthProcess } from '../../data/solutions';
import { businessProducts } from '../../data/products';

// Bundle ideas from the website plan: an app paired with the growth service that fits its industry.
const bundles = [
  { app: 'RentDesk', appRoute: '/apps/rentdesk', growth: 'Local SEO', growthRoute: '/growth/seo-geo', line: 'Get found by people searching for rentals nearby — and manage every booking they make.' },
  { app: 'Syncic', appRoute: '/apps/syncic', growth: 'Admission-season ads', growthRoute: '/growth/ads', line: 'Bring in enquiries during admission season — and follow up every one until admission.' },
  { app: 'Dsync', appRoute: '/apps/dsync', growth: 'Lead ads for launches', growthRoute: '/growth/ads', line: 'Fill a project launch with leads — and get every one to a site visit on time.' },
];

const faqs = [
  { q: 'What is included in the free growth audit?', a: 'We check your Google profile, reviews, website speed and social presence, and send the audit on WhatsApp within 48 hours.' },
  { q: 'Do I need to use one of your apps?', a: 'No. Growth services work on their own. They also connect well with our apps, so every new lead lands in your CRM.' },
  { q: 'How is a retainer billed?', a: 'Monthly, in advance, for the package you choose. Ad spend for Google and Meta is paid directly to them.' },
  { q: 'Do you guarantee results?', a: 'We don’t guarantee rankings or lead numbers — no one honestly can. We guarantee the work and report on it every month.' },
];

const GrowthHub: React.FC = () => (
  <div className="overflow-x-hidden">
    <SEO
      title="Growth Services – SEO, GEO, Social Media & Ads"
      description="More customers, found on Google, AI search and social: SEO & GEO, social media, performance ads and branding from 4ARKS, Bhopal. Get a free growth audit."
      faqs={faqs}
    />
    <PageHero
      pill="4ARKS Growth"
      title="Software Runs Your Business."
      fade="We Bring You More of It."
      lead="More customers, found on Google, AI search and social — with growth that’s measured, not guessed."
      actions={<Link to="/contact?type=growth" className="fa-btn fa-btn-dark">Get a free growth audit <ArrowRight size={15} /></Link>}
    />

    <section className="fa-section !pt-16">
      <div className="fa-container">
        <SectionHeader pill="Services" title={<>Four Ways to<br /><span className="fa-fade">Bring In Customers</span></>} className="mb-12" />
        <div className="grid md:grid-cols-2 gap-4">
          {growthServices.map((g, i) => (
            <Reveal key={g.key} delay={(i % 2) * 0.06}>
              <Link to={g.route} className="fa-card p-3 h-full flex flex-col group">
                <div className="rounded-[18px] overflow-hidden aspect-[16/9]">
                  <ServiceArt kind={g.art} className="w-full h-full transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="font-display text-[24px] tracking-[-0.03em] text-dark">{g.name}</h3>
                  <p className="mt-1.5 text-[14px] fa-muted">{g.promise}</p>
                  {g.included && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {g.included.map((it) => <span key={it} className="fa-chip !h-7 !text-[11.5px]">{it}</span>)}
                    </div>
                  )}
                  <span className="mt-auto pt-5 text-[13px] text-dark/60 group-hover:text-accent flex items-center gap-1.5">See {g.short} <ArrowUpRight size={13} /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="fa-frame fa-dark-section fa-grain">
      <div className="relative z-[2] fa-container px-5 md:px-8 py-20 md:py-28">
        <SectionHeader pill="How It Works" title="How a Retainer" fade="Works." dark className="mb-12" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {growthProcess.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <div className="rounded-[22px] bg-white/[0.04] border border-white/[0.08] p-6 h-full">
                <span className="font-display text-[36px] leading-none tracking-[-0.05em]">0{i + 1}</span>
                <h3 className="mt-6 text-[16px] font-medium">{p.title}</h3>
                <p className="mt-2 text-[13px] text-white/55 leading-relaxed">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="fa-section">
      <div className="fa-container">
        <SectionHeader
          pill="Bundles"
          title={<>Software + Growth,<br /><span className="fa-fade">Working Together</span></>}
          lead="Pair an app with the growth service that fits your industry — new leads arrive straight in the software that follows them up."
          className="mb-12"
        />
        <div className="grid md:grid-cols-3 gap-4">
          {bundles.filter((b) => businessProducts.some((p) => p.name === b.app)).map((b, i) => (
            <Reveal key={b.app} delay={i * 0.06}>
              <div className="fa-card p-7 h-full flex flex-col">
                <div className="flex items-center gap-2 flex-wrap">
                  <Link to={b.appRoute} className="fa-chip !bg-dark !text-white !border-dark">{b.app}</Link>
                  <Plus size={14} className="text-dark/40" />
                  <Link to={b.growthRoute} className="fa-chip !bg-accent/10 !text-accent !border-accent/20">{b.growth}</Link>
                </div>
                <p className="mt-6 text-[15px] leading-relaxed text-dark/70">{b.line}</p>
                <Link to="/contact?type=growth" className="mt-auto pt-6 text-[13px] text-dark/60 hover:text-accent flex items-center gap-1.5">Ask about this bundle <ArrowUpRight size={13} /></Link>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <Pill>Pricing</Pill>
          <p className="mt-3 text-[14px] fa-muted">Three monthly packages — Starter, Growth and Full. <Link to="/pricing?tab=growth" className="text-accent">See growth pricing →</Link></p>
        </Reveal>
      </div>
    </section>

    <FAQSection items={faqs} />
    <ContactBlock
      title={<>Get a Free<br />Growth Audit</>}
      lead="We check your Google profile, reviews, website speed and social presence, and send the audit on WhatsApp within 48 hours."
      kind="growth"
      cta="Get My Free Growth Audit"
      formTitle="Get a free growth audit"
    />
  </div>
);

export default GrowthHub;
