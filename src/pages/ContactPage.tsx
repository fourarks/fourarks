import React from 'react';
import { Link } from 'react-router-dom';
import { useClientSearchParams } from '../lib/hydration';
import { Mail, MessageCircle, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/site/PageHero';
import LeadForm from '../components/site/LeadForm';
import { Reveal } from '../components/site/primitives';
import { SITE, whatsappLink } from '../data/site';

const ContactPage: React.FC = () => {
  const params = useClientSearchParams();
  const growth = params.get('type') === 'growth';

  return (
    <div className="overflow-x-hidden">
      <SEO
        title="Contact 4ARKS – Bhopal"
        description="Contact 4ARKS in Bhopal on WhatsApp or email. Ask about our apps, custom software or a free growth audit. We reply within 24 hours."
      />
      <PageHero
        pill={growth ? 'Free Growth Audit' : 'Contact'}
        title={growth ? 'Get a Free' : 'Talk to the Team'}
        fade={growth ? 'Growth Audit.' : 'Building Your Software.'}
        lead={
          growth
            ? 'We check your Google profile, reviews, website speed and social presence, and send the audit on WhatsApp within 48 hours.'
            : 'WhatsApp is the fastest way to reach us. We reply within 24 hours.'
        }
      />

      <section className="fa-section !pt-16">
        <div className="fa-container grid lg:grid-cols-[1.3fr_1fr] gap-4 items-start">
          <Reveal>
            <div className="fa-card p-7 md:p-10">
              <h2 className="font-display text-[26px] tracking-[-0.03em] text-dark">{growth ? 'Request your audit' : 'Send a message'}</h2>
              <p className="text-[13px] fa-muted mt-1 mb-6">Name, WhatsApp, business type and one line — that’s all we need.</p>
              <LeadForm
                key={growth ? 'growth' : 'contact'}
                kind={growth ? 'growth' : 'contact'}
                cta={growth ? 'Get My Free Growth Audit' : 'Send Message'}
                messageLabel={growth ? 'Your website or Google profile (optional)' : 'Message'}
                messagePlaceholder={growth ? 'e.g. yourbusiness.com' : 'How can we help?'}
              />
            </div>
          </Reveal>

          <div className="space-y-4">
            <Reveal delay={0.06}>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" data-track="whatsapp-click" className="fa-card-dark p-7 flex items-center justify-between gap-4 group">
                <span className="flex items-center gap-4">
                  <span className="w-12 h-12 rounded-2xl bg-[#25D366] text-white flex items-center justify-center"><MessageCircle size={20} /></span>
                  <span>
                    <span className="block text-[12px] text-white/50">WhatsApp — fastest reply</span>
                    <span className="block text-[18px] font-medium">{SITE.whatsappDisplay}</span>
                  </span>
                </span>
                <ArrowUpRight size={18} className="text-white/50 group-hover:text-accent" />
              </a>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="fa-card p-6 space-y-4 text-[14px]">
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 group">
                  <span className="fa-icon-tile !w-9 !h-9 !rounded-[10px]"><Mail size={15} /></span>
                  <span className="font-medium text-dark break-all group-hover:text-accent">{SITE.email}</span>
                </a>
                <div className="flex items-center gap-3">
                  <span className="fa-icon-tile !w-9 !h-9 !rounded-[10px]"><MapPin size={15} /></span>
                  <span className="text-dark">{SITE.address || `${SITE.city}, ${SITE.region}, ${SITE.country}`}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="fa-icon-tile !w-9 !h-9 !rounded-[10px] !bg-[#F4F4F2] !text-dark !shadow-none"><Clock size={15} /></span>
                  <span className="fa-muted">Response time — within 24 hours</span>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.14}>
              <Link to="/demo" className="fa-card p-6 flex items-center justify-between gap-4 group">
                <span>
                  <span className="block text-[15px] font-medium text-dark">Want to see the software?</span>
                  <span className="block text-[13px] fa-muted">Book a free 20-minute demo</span>
                </span>
                <span className="w-10 h-10 shrink-0 rounded-full bg-dark text-white flex items-center justify-center group-hover:bg-accent transition-colors"><ArrowUpRight size={16} /></span>
              </Link>
            </Reveal>
            {/* TODO: add an embedded map once the office address is confirmed. */}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
