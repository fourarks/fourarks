import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Megaphone, Handshake, Briefcase, Presentation, Headset, Wallet, Check } from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/site/PageHero';
import LeadForm from '../components/site/LeadForm';
import { Reveal, SectionHeader, FAQSection } from '../components/site/primitives';
import { businessProducts } from '../data/products';

/**
 * Partners (website plan: reseller and agency programme for the Apps).
 * TODO: add commission / margin terms once agreed; the page intentionally doesn't promise numbers.
 */
const who = [
  { icon: Megaphone, title: 'Marketing agencies', body: 'Give your clients software that follows up the leads your campaigns bring in.' },
  { icon: Briefcase, title: 'IT resellers & consultants', body: 'Add ready-made apps for coaching, real estate and rentals to what you offer.' },
  { icon: Handshake, title: 'Industry networks', body: 'Associations and advisers who work closely with businesses in our industries.' },
];

const support = [
  { icon: Presentation, title: 'Demo training', body: 'We train your team to demo our apps with confidence.' },
  { icon: Headset, title: 'Setup handled by us', body: 'We set up and train your clients, so you don’t need a tech team.' },
  { icon: Wallet, title: 'Partner terms', body: 'Referral and reseller terms shared on your onboarding call.' },
];

const steps = ['Apply below', 'Onboarding call', 'Demo training', 'Refer or resell'];

const faqs = [
  { q: 'Which products can partners sell?', a: `Our ready-made apps: ${businessProducts.map((p) => p.name).join(', ')}. Custom projects can be referred too.` },
  { q: 'Do I need technical knowledge?', a: 'No. We handle setup, training and support for every client you bring.' },
  { q: 'What do partners earn?', a: 'Partner terms depend on the model — referral or reseller — and are shared on the onboarding call.' },
  { q: 'Is the programme open outside Bhopal?', a: 'Yes. Partners can work with businesses anywhere in India.' },
];

const PartnersPage: React.FC = () => (
  <div className="overflow-x-hidden">
    <SEO title="Partner Programme for Agencies & Resellers" description="Partner with 4ARKS: resell or refer Syncic, Dsync and RentDesk to your clients. Demo training and client setup handled by us." faqs={faqs} />
    <PageHero
      pill="Partners"
      title="Grow With"
      fade="4ARKS Apps."
      lead="A reseller and referral programme for agencies, consultants and industry networks. You bring the relationship — we handle setup, training and support."
      actions={<a href="#apply" className="fa-btn fa-btn-dark">Become a partner <ArrowRight size={15} /></a>}
    />

    <section className="fa-section !pt-16">
      <div className="fa-container">
        <SectionHeader pill="Who It’s For" title={<>Built for People Who<br /><span className="fa-fade">Already Advise Businesses</span></>} className="mb-12" />
        <div className="grid md:grid-cols-3 gap-4">
          {who.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.06}>
              <div className="fa-card p-7 h-full">
                <span className={`fa-icon-tile ${i === 0 ? 'fa-icon-tile-accent' : ''}`}><w.icon size={17} /></span>
                <h3 className="mt-6 text-[17px] font-medium text-dark">{w.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed fa-muted">{w.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="fa-frame fa-dark-section fa-grain">
      <div className="relative z-[2] fa-container px-5 md:px-8 py-20 md:py-24 grid lg:grid-cols-2 gap-12">
        <div>
          <SectionHeader pill="What You Get" title="We Do the" fade="Heavy Lifting." dark />
          <div className="mt-10 space-y-5">
            {support.map((s) => (
              <div key={s.title} className="flex gap-4">
                <span className="fa-icon-tile fa-icon-tile-accent !w-9 !h-9 !rounded-[10px] shrink-0"><s.icon size={15} /></span>
                <div>
                  <p className="text-[15px] font-medium">{s.title}</p>
                  <p className="text-[13px] text-white/55 mt-0.5">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="self-end">
          <p className="text-[12px] uppercase tracking-[0.14em] text-white/45">How it works</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {steps.map((s, i) => (
              <div key={s} className="rounded-[20px] bg-white/[0.04] border border-white/[0.08] p-5">
                <span className="font-display text-[30px] leading-none tracking-[-0.05em]">0{i + 1}</span>
                <p className="mt-4 text-[14px]">{s}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {businessProducts.map((p) => (
              <Link key={p.key} to={p.route!} className="fa-chip fa-chip-dark"><Check size={12} className="text-accent" /> {p.name}</Link>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section id="apply" className="fa-section scroll-mt-24">
      <div className="fa-container max-w-[640px]">
        <Reveal>
          <div className="fa-card p-7 md:p-10">
            <h2 className="font-display text-[26px] tracking-[-0.03em] text-dark">Apply to partner with us</h2>
            <p className="text-[13px] fa-muted mt-1 mb-6">We’ll message you on WhatsApp to set up an onboarding call.</p>
            <LeadForm kind="contact" cta="Apply to Partner" messageLabel="About your agency or network" messagePlaceholder="Who are your clients? Which apps interest you?" />
          </div>
        </Reveal>
      </div>
    </section>

    <FAQSection items={faqs} />
  </div>
);

export default PartnersPage;
