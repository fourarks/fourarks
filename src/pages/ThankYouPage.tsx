import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Clock, MessageCircle, Check, LayoutGrid } from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/site/PageHero';
import { Reveal } from '../components/site/primitives';
import { SITE, whatsappLink } from '../data/site';

const ThankYouPage: React.FC = () => {
  const location = useLocation();
  const formData = location.state?.formData as { contactName?: string; kind?: string } | undefined;
  const what = formData?.kind === 'strategy' ? 'strategy call' : 'demo';

  return (
    <div className="overflow-x-hidden">
      <SEO title="Request Received — Thank You" description="Your request has been received. The 4ARKS team will message you on WhatsApp within 24 hours." noindex />
      <PageHero
        pill="Request received"
        title={`Thank You${formData?.contactName ? `, ${formData.contactName}` : ''}.`}
        fade="Here’s What’s Next."
        lead={`We’ll message you on WhatsApp within 24 hours to fix a time for your ${what}.`}
      >
        <div className="mt-10 flex justify-center">
          <span className="w-16 h-16 rounded-[20px] bg-accent text-white flex items-center justify-center shadow-[0_20px_40px_-14px_rgba(255,77,31,0.8)]"><Check size={28} /></span>
        </div>
      </PageHero>

      <section className="fa-section !pt-16">
        <div className="fa-container grid md:grid-cols-3 gap-4">
          <Reveal>
            <div className="fa-card-dark p-7 h-full flex flex-col">
              <span className="fa-icon-tile fa-icon-tile-accent"><Clock size={17} /></span>
              <h2 className="mt-6 font-display text-[22px] tracking-[-0.03em]">Within 24 hours</h2>
              <p className="mt-2 text-[13.5px] text-white/55 leading-relaxed">Someone from the 4ARKS team will message you on WhatsApp to confirm a time that suits you.</p>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="fa-card p-7 h-full flex flex-col group">
              <span className="w-10 h-10 rounded-xl bg-[#25D366] text-white flex items-center justify-center"><MessageCircle size={17} /></span>
              <h2 className="mt-6 font-display text-[22px] tracking-[-0.03em] text-dark">Can’t wait?</h2>
              <p className="mt-2 text-[13.5px] fa-muted leading-relaxed">Message us now on WhatsApp at {SITE.whatsappDisplay}.</p>
              <span className="mt-auto pt-6 text-[13px] text-dark/60 group-hover:text-accent flex items-center gap-1.5">Open WhatsApp <ArrowUpRight size={13} /></span>
            </a>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="fa-card p-7 h-full flex flex-col">
              <span className="fa-icon-tile"><LayoutGrid size={17} /></span>
              <h2 className="mt-6 font-display text-[22px] tracking-[-0.03em] text-dark">While you wait</h2>
              <p className="mt-2 text-[13.5px] fa-muted leading-relaxed">Look around our apps and custom software.</p>
              <div className="mt-auto pt-6 flex flex-wrap gap-2">
                <Link to="/apps" className="fa-btn fa-btn-light fa-btn-sm">Apps</Link>
                <Link to="/custom" className="fa-btn fa-btn-light fa-btn-sm">Custom</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default ThankYouPage;
