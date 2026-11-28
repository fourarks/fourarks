import React from 'react';
import { Mail, MessageCircle, MapPin } from 'lucide-react';
import { Pill, Reveal } from './primitives';
import LeadForm, { type LeadKind } from './LeadForm';
import { SITE, whatsappLink } from '../../data/site';

/** Gradient contact card + short lead form (reference section 17). */
const ContactBlock: React.FC<{
  title?: React.ReactNode;
  lead?: string;
  kind?: LeadKind;
  cta?: string;
  formTitle?: string;
  product?: string;
}> = ({
  title = (
    <>
      Let’s Build Your
      <br />
      AI Software
    </>
  ),
  lead = 'See it working on your own business. Free 20-minute demo, online or in Bhopal.',
  kind = 'demo',
  cta = 'Get My Free Demo',
  formTitle = 'Tell us what you need',
  product,
}) => (
  <section className="px-3 md:px-4 py-6" id="contact">
    <div
      className="fa-frame !m-0 fa-grain"
      style={{ background: 'radial-gradient(55% 75% at 62% 55%, rgba(255,77,31,0.9) 0%, rgba(255,77,31,0.35) 35%, rgba(255,77,31,0) 70%), linear-gradient(160deg, #EDEDEB 0%, #DADAD7 100%)' }}
    >
      <div className="relative z-[2] grid lg:grid-cols-[1fr_minmax(0,460px)] gap-10 p-6 sm:p-10 md:p-14">
        <Reveal className="flex flex-col justify-between gap-10">
          <div>
            <Pill className="bg-white/70">Contact</Pill>
            <h2 className="fa-h2 text-dark mt-5">{title}</h2>
            <p className="mt-5 text-dark/60 max-w-[440px]">{lead}</p>
          </div>
          <div className="space-y-3">
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 group w-fit">
              <span className="fa-icon-tile !w-10 !h-10"><Mail size={16} /></span>
              <span>
                <span className="block text-[11px] text-dark/50">E-mail address</span>
                <span className="text-[14px] font-medium text-dark group-hover:text-accent transition-colors">{SITE.email}</span>
              </span>
            </a>
            <a href={whatsappLink(product)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group w-fit">
              <span className="fa-icon-tile !w-10 !h-10"><MessageCircle size={16} /></span>
              <span>
                <span className="block text-[11px] text-dark/50">WhatsApp number</span>
                <span className="text-[14px] font-medium text-dark group-hover:text-accent transition-colors">{SITE.whatsappDisplay}</span>
              </span>
            </a>
            <div className="flex items-center gap-3">
              <span className="fa-icon-tile !w-10 !h-10"><MapPin size={16} /></span>
              <span>
                <span className="block text-[11px] text-dark/50">Office</span>
                <span className="text-[14px] font-medium text-dark">{SITE.address || `${SITE.city}, ${SITE.region}, ${SITE.country}`}</span>
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="fa-card p-6 sm:p-8">
            <h3 className="text-[20px] font-display font-medium tracking-[-0.02em] text-dark">{formTitle}</h3>
            <p className="text-[13px] fa-muted mt-1 mb-4">We reply on WhatsApp within 24 hours.</p>
            <LeadForm kind={kind} cta={cta} product={product} />
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default ContactBlock;
