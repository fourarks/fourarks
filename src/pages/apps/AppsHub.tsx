import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Server, MessageCircle, Wrench, GraduationCap, LifeBuoy } from 'lucide-react';
import SEO from '../../components/SEO';
import PageHero from '../../components/site/PageHero';
import ContactBlock from '../../components/site/ContactBlock';
import { Reveal, SectionHeader, Pill } from '../../components/site/primitives';
import { ServiceArt } from '../../components/site/visuals';
import { products } from '../../data/products';

const included = [
  { icon: Server, title: 'Hosted by us', body: 'No servers to manage. Log in from your phone or laptop.' },
  { icon: MessageCircle, title: 'WhatsApp-ready', body: 'Reminders and messages go out on the app your customers use.' },
  { icon: Wrench, title: 'Setup help', body: 'We set the app up with your data before you start.' },
  { icon: GraduationCap, title: 'Training', body: 'A short session so your whole team is comfortable on day one.' },
  { icon: LifeBuoy, title: 'Support', body: 'Help when you need it, and updates as the app improves.' },
];

const statusClass = (s: string) =>
  s === 'Live' ? '!bg-emerald-50 !text-emerald-700 !border-emerald-200' : s === 'Beta' ? '!bg-amber-50 !text-amber-700 !border-amber-200' : '!bg-accent/10 !text-accent !border-accent/20';

const AppsHub: React.FC = () => (
  <div className="overflow-x-hidden">
    <SEO
      title="AI Apps for Coaching, Real Estate & Rentals"
      description="Ready-made AI apps for Indian businesses: Syncic for coaching institutes, Dsync for real estate and RentDesk for car and bike rentals. Hosted, WhatsApp-ready, set up for you."
    />
    <PageHero
      pill="4ARKS Apps"
      title="Software That’s Ready"
      fade="on Day One."
      lead="Pick your industry. Log in. Start. Ready-made AI apps for Indian businesses — set up with your data and supported by our team."
      actions={<Link to="/demo" className="fa-btn fa-btn-dark">Book a free demo <ArrowRight size={15} /></Link>}
    />

    <section className="fa-section !pt-16">
      <div className="fa-container">
        <SectionHeader pill="Our Apps" title={<>One App for<br /><span className="fa-fade">Each Industry</span></>} className="mb-12" />
        <div className="grid md:grid-cols-2 gap-4">
          {products.map((p, i) => {
            const card = (
              <div className="fa-card p-3 h-full flex flex-col group">
                <div className="rounded-[18px] overflow-hidden aspect-[16/9] bg-[#EDEDEB] relative">
                  {p.key !== 'applypilot' ? (
                    <ServiceArt kind={p.key} className="w-full h-full transition-transform duration-700 group-hover:scale-[1.03]" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-display text-[40px] tracking-[-0.04em] text-dark/20">Apply Pilot</div>
                  )}
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="fa-chip">{p.industry}</span>
                    <span className={`fa-chip ${statusClass(p.status)}`}>{p.status}</span>
                  </div>
                  <h3 className="mt-4 font-display text-[24px] tracking-[-0.03em] text-dark">{p.name} <span className="text-dark/35">· {p.category}</span></h3>
                  <p className="mt-1.5 text-[14px] fa-muted">{p.benefit}</p>
                  <p className="mt-auto pt-5 text-[13px] text-dark/60 flex items-center gap-1.5">
                    {p.route ? <>View {p.name} <ArrowUpRight size={13} /></> : 'Page coming soon · for students & freshers'}
                  </p>
                </div>
              </div>
            );
            return (
              <Reveal key={p.key} delay={(i % 2) * 0.06}>
                {p.route ? <Link to={p.route} aria-label={`View ${p.name} ${p.category.toLowerCase()}`} className="block h-full">{card}</Link> : card}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>

    <section className="fa-section !pt-0">
      <div className="fa-container">
        <SectionHeader pill="Included" title="What Every App Includes" align="center" className="mb-12" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {included.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.05}>
              <div className="fa-card p-6 h-full">
                <span className={`fa-icon-tile !w-9 !h-9 !rounded-[10px] ${i === 1 ? 'fa-icon-tile-accent' : ''}`}><it.icon size={15} /></span>
                <h3 className="mt-5 text-[15px] font-medium text-dark">{it.title}</h3>
                <p className="mt-1 text-[13px] fa-muted leading-relaxed">{it.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="fa-section !pt-0">
      <div className="fa-container">
        <Reveal>
          <Link to="/custom" className="fa-card-dark p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6 group">
            <div>
              <Pill dark>4ARKS Custom</Pill>
              <p className="mt-4 font-display text-[30px] sm:text-[38px] leading-tight tracking-[-0.03em]">Outgrown the app?<br /><span className="fa-fade-dark">Get it custom-built.</span></p>
              <p className="mt-3 text-[14px] text-white/55 max-w-[460px]">When your process is too specific for a ready-made app, we build software around exactly how you work — and you own the code.</p>
            </div>
            <span className="fa-btn fa-btn-accent shrink-0">See custom software <ArrowUpRight size={14} /></span>
          </Link>
        </Reveal>
      </div>
    </section>

    <ContactBlock title={<>Find the Right App<br />for Your Business</>} />
  </div>
);

export default AppsHub;
