import React from 'react';
import { useClientSearchParams } from '../lib/hydration';
import { Monitor, ListChecks, MessageCircle, CalendarCheck } from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/site/PageHero';
import LeadForm from '../components/site/LeadForm';
import { Reveal } from '../components/site/primitives';
import { businessProducts, getProduct, type ProductKey } from '../data/products';
import { SITE, whatsappLink } from '../data/site';

/**
 * /demo — one page for all Apps; ?type=custom turns it into a strategy-call request,
 * ?product=syncic preselects a product.
 * TODO: add a booking calendar (Calendly / Cal.com) once the team picks one.
 */
const DemoPage: React.FC = () => {
  const params = useClientSearchParams();
  const custom = params.get('type') === 'custom';
  const pk = params.get('product') as ProductKey | null;
  const product = pk && businessProducts.some((p) => p.key === pk) ? getProduct(pk).name : '';
  const interests = [...businessProducts.map((p) => p.name), 'Custom software', 'Not sure yet'];

  const happens = custom
    ? [
        { icon: ListChecks, title: 'We listen', body: 'You walk us through how work happens today and where it breaks.' },
        { icon: Monitor, title: 'We sketch', body: 'We outline what we would build and how your team would use it.' },
        { icon: CalendarCheck, title: 'You decide', body: 'You get a clear next step and a quote — no pressure.' },
      ]
    : [
        { icon: Monitor, title: 'See it live', body: 'We show the app working on a business like yours, in about 20 minutes.' },
        { icon: ListChecks, title: 'Ask anything', body: 'Setup, pricing, your data, WhatsApp — we answer it all.' },
        { icon: CalendarCheck, title: 'Start when ready', body: 'If it fits, we set it up with your data and train your team.' },
      ];

  return (
    <div className="overflow-x-hidden">
      <SEO
        title={custom ? 'Book a Strategy Call' : 'Book a Free Demo'}
        description={custom ? 'Book a free strategy call with 4ARKS to plan custom AI software around your workflow.' : 'Book a free 20-minute demo of Syncic, Dsync or RentDesk — online or in Bhopal.'}
      />
      <PageHero
        pill={custom ? 'Strategy Call' : 'Free Demo'}
        title={custom ? 'Book a Free' : 'See It Working on'}
        fade={custom ? 'Strategy Call.' : 'Your Own Business.'}
        lead={custom ? 'Tell us about your business. We’ll message you on WhatsApp to fix a time.' : 'Free 20-minute demo, online or in Bhopal. Pick a product — or tell us you’re not sure.'}
      />

      <section className="fa-section !pt-16">
        <div className="fa-container grid lg:grid-cols-[1.2fr_1fr] gap-4 items-start">
          <Reveal>
            <div className="fa-card p-7 md:p-10">
              <h2 className="font-display text-[26px] tracking-[-0.03em] text-dark">{custom ? 'Request a call' : 'Request your demo'}</h2>
              <p className="text-[13px] fa-muted mt-1 mb-6">We’ll confirm a time on WhatsApp within 24 hours.</p>
              <LeadForm
                key={`${custom}-${product}`}
                kind={custom ? 'strategy' : 'demo'}
                interests={custom ? undefined : interests}
                product={custom ? 'Custom software' : product || 'Not sure yet'}
                cta={custom ? 'Book My Strategy Call' : 'Get My Free Demo'}
                goToThankYou
              />
            </div>
          </Reveal>
          <div className="space-y-4">
            <Reveal delay={0.06}>
              <div className="fa-card-dark p-7 md:p-8">
                <p className="text-[12px] uppercase tracking-[0.14em] text-white/45">What happens in the {custom ? 'call' : 'demo'}</p>
                <div className="mt-6 space-y-5">
                  {happens.map((h) => (
                    <div key={h.title} className="flex gap-4">
                      <span className="fa-icon-tile fa-icon-tile-accent !w-9 !h-9 !rounded-[10px] shrink-0"><h.icon size={15} /></span>
                      <div>
                        <p className="text-[15px] font-medium">{h.title}</p>
                        <p className="text-[13px] text-white/55 mt-0.5">{h.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <a href={whatsappLink(product || undefined)} target="_blank" rel="noopener noreferrer" data-track="whatsapp-click" className="fa-card p-6 flex items-center gap-4">
                <span className="w-11 h-11 rounded-2xl bg-[#25D366] text-white flex items-center justify-center shrink-0"><MessageCircle size={18} /></span>
                <span>
                  <span className="block text-[15px] font-medium text-dark">Prefer WhatsApp?</span>
                  <span className="block text-[13px] fa-muted">Message {SITE.whatsappDisplay} and we’ll set it up there.</span>
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DemoPage;
