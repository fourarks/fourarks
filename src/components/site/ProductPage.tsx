import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, MessageCircle, Quote } from 'lucide-react';
import SEO from '../SEO';
import PageHero from './PageHero';
import ContactBlock from './ContactBlock';
import { Reveal, SectionHeader, FAQList, Pill } from './primitives';
import { ServiceArt } from './visuals';
import { getProduct, type ProductKey } from '../../data/products';
import { SITE, whatsappLink } from '../../data/site';

/**
 * App page template (website plan, "Product page template"). Demo video and proof
 * sections are added once a real video and approved testimonials exist.
 */
const ProductPage: React.FC<{ kind: Exclude<ProductKey, 'applypilot'> }> = ({ kind }) => {
  const p = getProduct(kind);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: p.name,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: p.whatIs,
    url: `${SITE.url}${p.route}`,
    publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url },
  };

  return (
    <div className="overflow-x-hidden">
      <SEO title={p.seoTitle} description={p.seoDescription} faqs={p.faqs} jsonLd={[schema]} />

      <PageHero
        pill={`${p.name} · ${p.category}`}
        title={p.headline[0]}
        fade={p.headline[1]}
        lead={p.sub}
        actions={
          <>
            <Link to={`/demo?product=${p.key}`} className="fa-btn fa-btn-dark">Book a free demo <ArrowRight size={15} /></Link>
            <a href={whatsappLink(p.name)} target="_blank" rel="noopener noreferrer" data-track="whatsapp-click" className="fa-btn fa-btn-light">
              <MessageCircle size={15} className="text-[#25D366]" /> WhatsApp us
            </a>
          </>
        }
      >
        <div className="mt-6 flex justify-center gap-2">
          <span className="fa-chip !bg-white/70">{p.industry}</span>
          <span className={`fa-chip ${p.status === 'Live' ? '!bg-emerald-50 !text-emerald-700 !border-emerald-200' : '!bg-accent/10 !text-accent !border-accent/20'}`}>{p.status}</span>
        </div>
      </PageHero>

      {/* Screenshot + What is */}
      <section className="fa-section !pt-16">
        <div className="fa-container space-y-4">
          <Reveal>
            <div className="fa-card p-3">
              <div className="rounded-[18px] overflow-hidden aspect-[4/3] sm:aspect-[16/7]" role="img" aria-label={`${p.name} ${p.category.toLowerCase()} screen`}>
                <ServiceArt kind={kind} className="w-full h-full" />
              </div>
            </div>
          </Reveal>
          <Reveal>
            <div className="fa-card p-7 md:p-10 grid md:grid-cols-[240px_1fr] gap-6">
              <h2 className="font-display text-[26px] tracking-[-0.03em] text-dark">What is {p.name}?</h2>
              <p className="text-[16px] leading-relaxed text-dark/70">{p.whatIs}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Who it is for */}
      <section className="fa-section !pt-0">
        <div className="fa-container">
          <SectionHeader pill="Who It’s For" title={p.whoFor} className="mb-10 max-w-[820px]" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {p.audiences.map((a, i) => (
              <Reveal key={a} delay={i * 0.05}>
                <div className="fa-card p-5 h-full flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-accent/10 text-accent flex items-center justify-center shrink-0"><Check size={14} /></span>
                  <span className="text-[14px] font-medium text-dark">{a}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="fa-section !pt-8">
        <div className="fa-container">
          <SectionHeader pill="The Problem" title="Sound Familiar?" align="center" className="mb-12" />
          <div className="grid md:grid-cols-3 gap-4">
            {p.problems.map((pr, i) => (
              <Reveal key={pr.title} delay={i * 0.06}>
                <div className="fa-card p-7 h-full">
                  <Quote size={20} className="text-accent" />
                  <p className="mt-5 font-display text-[19px] leading-snug tracking-[-0.02em] text-dark">{pr.quote}</p>
                  <p className="mt-5 text-[12px] uppercase tracking-[0.14em] text-dark/40">{pr.title}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="fa-section !pt-8">
        <div className="fa-container">
          <SectionHeader pill="Features" title={<>What {p.name}<br /><span className="fa-fade">Does for You</span></>} className="mb-12" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {p.features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.06}>
                <div className="fa-card p-7 h-full">
                  <span className={`fa-icon-tile !w-9 !h-9 !rounded-[10px] text-[12px] font-semibold ${i === 0 ? 'fa-icon-tile-accent' : ''}`}>{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-6 text-[17px] font-medium text-dark">{f.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed fa-muted">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works + pricing teaser — dark block */}
      <section className="fa-frame fa-dark-section fa-grain">
        <div className="relative z-[2] fa-container px-5 md:px-8 py-20 md:py-28">
          <SectionHeader pill="How It Works" title="From Demo" fade="to Daily Use." dark className="mb-12" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {p.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="rounded-[22px] bg-white/[0.04] border border-white/[0.08] p-6 h-full">
                  <span className="font-display text-[40px] leading-none tracking-[-0.05em]">0{i + 1}<span className="text-white/20">/0{p.steps.length}</span></span>
                  <h3 className="mt-6 text-[16px] font-medium">{s.title}</h3>
                  <p className="mt-2 text-[13px] text-white/55 leading-relaxed">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <div className="rounded-[24px] bg-white text-dark p-7 md:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <p className="text-[12px] uppercase tracking-[0.14em] text-dark/45">Pricing</p>
                <p className="mt-2 font-display text-[30px] tracking-[-0.04em] leading-none">{p.pricing}</p>
                <p className="mt-2 text-[13px] text-dark/55">Setup fee + monthly plan. Yearly plans come with a discount.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link to={`/demo?product=${p.key}`} className="fa-btn fa-btn-dark">Book a free demo</Link>
                <Link to="/pricing" className="fa-btn fa-btn-light">See pricing</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="fa-section">
        <div className="fa-container max-w-[760px]">
          <SectionHeader pill="FAQ" title={<>Questions About<br /><span className="fa-fade">{p.name}</span></>} align="center" className="mb-12" />
          <FAQList items={p.faqs} />
        </div>
      </section>

      {/* Upgrade line */}
      <section className="fa-section !pt-0">
        <div className="fa-container">
          <Reveal>
            <Link to="/custom" className="fa-card p-7 md:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6 group">
              <div>
                <Pill>4ARKS Custom</Pill>
                <p className="mt-4 font-display text-[26px] sm:text-[30px] leading-tight tracking-[-0.03em] text-dark">
                  Outgrown the app? <span className="fa-fade">Get it custom-built.</span>
                </p>
                <p className="mt-2 text-[14px] fa-muted">Need it built around your exact process? Talk to 4ARKS Custom.</p>
              </div>
              <span className="fa-btn fa-btn-dark shrink-0">See custom software <ArrowUpRight size={14} /></span>
            </Link>
          </Reveal>
        </div>
      </section>

      <ContactBlock
        title={<>See {p.name} on<br />Your Own Business</>}
        lead="Free 20-minute demo, online or in Bhopal. We’ll show you exactly how it fits your day."
        product={p.name}
        cta="Book My Free Demo"
      />
    </div>
  );
};

export default ProductPage;
