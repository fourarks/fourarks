import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { Pill } from '../components/site/primitives';
import { SITE } from '../data/site';

/**
 * Privacy, Terms and Refund pages.
 *
 * DRAFT: this text is a starting point written for the website build, not legal
 * advice. Have it reviewed (Indian IT Act 2000, DPDP Act 2023, consumer law,
 * payment-gateway requirements), then set LEGAL_REVIEWED = true to hide the notice.
 */
const LEGAL_REVIEWED = false;
const UPDATED = '4 December 2026';

type Doc = { title: string; seo: string; intro: string; sections: { h: string; p: string[] }[] };
const contact = `${SITE.email} or WhatsApp ${SITE.whatsappDisplay}`;

const docs: Record<'privacy' | 'terms' | 'refund', Doc> = {
  privacy: {
    title: 'Privacy Policy',
    seo: 'How 4ARKS collects, uses and protects personal data on its website, apps and services.',
    intro: `This policy explains how ${SITE.name} (“we”, “us”) collects and uses personal data when you visit our website, use our apps (such as Syncic, Dsync and RentDesk) or work with us on custom software and growth services.`,
    sections: [
      { h: 'What we collect', p: ['Details you give us: your name, WhatsApp number, email, business type and any message you send through our forms or WhatsApp.', 'Data you store in our apps: records your business adds, such as enquiries, leads, bookings or customer documents.', 'Usage data: basic analytics such as pages visited and device type, used to improve the website.'] },
      { h: 'How we use it', p: ['To reply to you, arrange demos and calls, and provide the services you sign up for.', 'To run, secure and improve our apps and website.', 'We do not sell your personal data.'] },
      { h: 'Data in our apps', p: ['Your business owns the data it stores in our apps. We process it only to provide the service, and you can ask us to export or delete it when you stop using the app.'] },
      { h: 'Sharing', p: ['We use trusted providers for hosting, messaging (including WhatsApp Business), email and analytics. They process data only on our instructions.', 'We may disclose data where the law requires it.'] },
      { h: 'Website assistant', p: ['Questions you type into the assistant are sent to an AI provider (Groq) to write the reply. Phone numbers and email addresses in those questions are removed automatically first, but please don’t share sensitive information there.', 'We don’t save these conversations on our servers. Your browser remembers them until you close the tab. If you send an enquiry through the assistant, those details are saved like any other form and are not sent to the AI provider.', 'To prevent misuse, we use a Cloudflare security check and count requests using a scrambled form of your internet address, kept for up to one day.'] },
      { h: 'Security and retention', p: ['We use access controls, encryption and backups to protect data. We keep personal data only as long as needed for the purposes above or as required by law.'] },
      { h: 'Your rights', p: [`You can ask to access, correct or delete your personal data, or withdraw consent, by contacting us at ${contact}.`] },
    ],
  },
  terms: {
    title: 'Terms of Service',
    seo: 'Terms that apply to using the 4ARKS website, apps, custom software and growth services.',
    intro: `These terms apply when you use the ${SITE.name} website, subscribe to one of our apps, or engage us for custom software or growth services.`,
    sections: [
      { h: 'Apps (subscriptions)', p: ['Apps are provided on a setup fee plus a monthly or yearly plan. Plans renew for the same period unless cancelled.', 'You are responsible for the accuracy of the data you add and for the users you give access to.'] },
      { h: 'Custom software', p: ['Scope, price and timeline are agreed in writing before the build starts. Payment is usually 50% upfront and 50% on delivery, or in agreed milestones.', 'On full payment, you receive the codebase, admin access and documentation for the software built for you. Third-party tools and libraries remain under their own licences.'] },
      { h: 'Growth services', p: ['Growth services are billed monthly in advance for the agreed package and minimum term.', 'We do not guarantee specific rankings, followers or ad results, as these depend on factors outside our control.'] },
      { h: 'Fees and taxes', p: ['Prices are quoted before GST, which is added as applicable. Third-party costs such as hosting, AI APIs and WhatsApp/Meta message fees are billed separately unless stated otherwise.'] },
      { h: 'Acceptable use', p: ['You agree not to use our apps for unlawful purposes, spam, or to send WhatsApp messages that break Meta’s policies.'] },
      { h: 'Liability', p: ['We provide our services with reasonable care and skill. To the extent the law allows, our total liability is limited to the fees you paid us in the three months before the claim.'] },
      { h: 'Law', p: [`These terms are governed by the laws of India, with courts in ${SITE.city}, ${SITE.region} having jurisdiction.`] },
    ],
  },
  refund: {
    title: 'Refund & Cancellation Policy',
    seo: 'Refund and cancellation terms for 4ARKS apps, custom software projects and growth services.',
    intro: 'This policy explains how cancellations and refunds work for each type of service.',
    sections: [
      { h: 'Apps', p: ['You can cancel your plan at any time; it stays active until the end of the current billing period.', 'Setup fees cover work already done and are not refundable once setup has started.'] },
      { h: 'Custom software', p: ['Revision rounds are included in every project. If we cannot deliver what was agreed and documented, we will fix it or refund the payment for the affected milestone.', 'Payments for milestones already delivered and accepted are not refundable.'] },
      { h: 'Growth services', p: ['Retainers can be cancelled with notice before the next billing cycle, after any agreed minimum term. Months already started are not refundable.'] },
      { h: 'How to request', p: [`Contact us at ${contact} with your invoice details. Approved refunds are processed to the original payment method.`] },
    ],
  },
};

const LegalPage: React.FC<{ doc: keyof typeof docs }> = ({ doc }) => {
  const d = docs[doc];
  return (
    <div className="overflow-x-hidden">
      <SEO title={d.title} description={d.seo} />
      <section className="fa-frame fa-glow-hero fa-grain">
        <div className="relative z-[2] fa-container px-5 md:px-8 pt-36 md:pt-44 pb-14">
          <Pill className="bg-white/70">Legal</Pill>
          <h1 className="fa-h1 text-dark mt-6 !text-[clamp(38px,5vw,64px)]">{d.title}</h1>
          <p className="mt-4 text-[13px] text-dark/50">Last updated {UPDATED}</p>
        </div>
      </section>
      <section className="fa-section !pt-14">
        <div className="fa-container max-w-[760px]">
          {!LEGAL_REVIEWED && (
            <p className="mb-8 rounded-2xl bg-accent/10 text-accent text-[13px] px-5 py-3">Draft — this policy is under legal review and may change.</p>
          )}
          <p className="text-[16px] leading-relaxed text-dark/75">{d.intro}</p>
          {d.sections.map((s) => (
            <div key={s.h} className="mt-10">
              <h2 className="font-display text-[24px] tracking-[-0.03em] text-dark">{s.h}</h2>
              {s.p.map((t) => <p key={t} className="mt-3 text-[15px] leading-relaxed text-dark/70">{t}</p>)}
            </div>
          ))}
          <p className="mt-12 text-[14px] text-dark/60">
            Questions? Contact us at {contact}. See also{' '}
            {(['privacy', 'terms', 'refund'] as const).filter((k) => k !== doc).map((k, i) => (
              <React.Fragment key={k}>{i > 0 && ' and '}<Link to={`/${k}`} className="text-accent">{docs[k].title}</Link></React.Fragment>
            ))}
            .
          </p>
        </div>
      </section>
    </div>
  );
};

export default LegalPage;
