import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Minus } from 'lucide-react';
import SEO from '../SEO';
import PageHero from './PageHero';
import ContactBlock from './ContactBlock';
import { Reveal, SectionHeader, FAQList, Pill } from './primitives';
import { ServiceArt } from './visuals';
import { getIndustry } from '../../data/industries';
import { getProduct } from '../../data/products';

/** Industry page (website plan: hero · 3 daily problems · recommended App · custom-build · growth add-on · FAQ · CTA). */
const IndustryPage: React.FC<{ id: string }> = ({ id }) => {
  const ind = getIndustry(id);
  const app = ind.app ? getProduct(ind.app) : null;
  const primaryTo = app ? `/demo?product=${app.key}` : '/demo?type=custom';
  const primaryLabel = app ? 'Book a free demo' : 'Book a strategy call';

  return (
    <div className="overflow-x-hidden">
      <SEO title={ind.seoTitle} description={ind.seoDescription} faqs={ind.faqs} />
      <PageHero
        pill={ind.name}
        title={ind.headline[0]}
        fade={ind.headline[1]}
        lead={ind.sub}
        actions={<Link to={primaryTo} className="fa-btn fa-btn-dark">{primaryLabel} <ArrowRight size={15} /></Link>}
      />

      {/* Problems */}
      <section className="fa-section !pt-16">
        <div className="fa-container">
          <SectionHeader pill="Every Day" title={<>Three Problems<br /><span className="fa-fade">We Hear Every Week</span></>} className="mb-12" />
          <div className="grid md:grid-cols-3 gap-4">
            {ind.problems.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="fa-card p-7 h-full">
                  <span className="w-9 h-9 rounded-xl bg-accent/10 text-accent flex items-center justify-center"><Minus size={16} /></span>
                  <h3 className="mt-6 text-[17px] font-medium text-dark">{p.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed fa-muted">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended app (or custom for industries without one) */}
      <section className="fa-section !pt-0">
        <div className="fa-container">
          <Reveal>
            <div className="fa-card p-3 grid lg:grid-cols-[1.2fr_1fr] gap-3">
              <div className="rounded-[18px] overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[360px]">
                <ServiceArt kind={ind.art} className="w-full h-full" />
              </div>
              <div className="p-5 md:p-8 flex flex-col">
                {app ? (
                  <>
                    <Pill>Recommended App</Pill>
                    <h2 className="mt-5 font-display text-[32px] tracking-[-0.03em] leading-tight text-dark">{app.name} <span className="fa-fade">· {app.category}</span></h2>
                    <p className="mt-3 text-[15px] fa-muted">{app.benefit}</p>
                    <ul className="mt-6 space-y-2.5">
                      {app.features.slice(0, 5).map((f) => (
                        <li key={f.title} className="flex items-start gap-2.5 text-[14px] text-dark/75"><Check size={15} className="text-accent mt-0.5 shrink-0" /> {f.title}</li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-8 flex flex-wrap gap-2">
                      <Link to={`/demo?product=${app.key}`} className="fa-btn fa-btn-dark fa-btn-sm">Book a free demo</Link>
                      <Link to={app.route!} className="fa-btn fa-btn-light fa-btn-sm">View {app.name} {app.category.toLowerCase()} <ArrowUpRight size={13} /></Link>
                    </div>
                  </>
                ) : (
                  <>
                    <Pill>Built for You</Pill>
                    <h2 className="mt-5 font-display text-[32px] tracking-[-0.03em] leading-tight text-dark">{ind.custom.title}</h2>
                    <p className="mt-3 text-[15px] fa-muted">We don’t have a ready-made app for this industry yet, so we build it around how you work — and you own it.</p>
                    <ul className="mt-6 space-y-2.5">
                      {ind.custom.items.map((it) => (
                        <li key={it} className="flex items-start gap-2.5 text-[14px] text-dark/75"><Check size={15} className="text-accent mt-0.5 shrink-0" /> {it}</li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-8">
                      <Link to="/demo?type=custom" className="fa-btn fa-btn-dark fa-btn-sm">Book a strategy call</Link>
                    </div>
                  </>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Custom + Growth */}
      <section className="fa-section !pt-8">
        <div className="fa-container grid md:grid-cols-2 gap-4">
          {app && (
            <Reveal>
              <Link to="/custom" className="fa-card-dark p-8 h-full flex flex-col group">
                <span className="fa-pill fa-pill-dark w-fit">4ARKS Custom</span>
                <h2 className="mt-5 font-display text-[26px] tracking-[-0.03em]">{ind.custom.title}</h2>
                <ul className="mt-5 space-y-2.5">
                  {ind.custom.items.map((it) => (
                    <li key={it} className="flex items-start gap-2.5 text-[14px] text-white/70"><Check size={15} className="text-accent mt-0.5 shrink-0" /> {it}</li>
                  ))}
                </ul>
                <span className="mt-auto pt-8 text-[13px] text-white/60 group-hover:text-accent flex items-center gap-1.5">See custom software <ArrowUpRight size={13} /></span>
              </Link>
            </Reveal>
          )}
          <Reveal delay={0.06} className={app ? '' : 'md:col-span-2'}>
            <Link to={ind.growth.route} className="fa-card p-8 h-full flex flex-col group">
              <span className="fa-pill w-fit">4ARKS Growth</span>
              <h2 className="mt-5 font-display text-[26px] tracking-[-0.03em] text-dark">{ind.growth.title}</h2>
              <ul className="mt-5 space-y-2.5">
                {ind.growth.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5 text-[14px] text-dark/70"><Check size={15} className="text-accent mt-0.5 shrink-0" /> {it}</li>
                ))}
              </ul>
              <span className="mt-auto pt-8 text-[13px] text-dark/60 group-hover:text-accent flex items-center gap-1.5">See growth services <ArrowUpRight size={13} /></span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="fa-section !pt-8">
        <div className="fa-container max-w-[760px]">
          <SectionHeader pill="FAQ" title={<>Questions From<br /><span className="fa-fade">{ind.name}</span></>} align="center" className="mb-12" />
          <FAQList items={ind.faqs} />
        </div>
      </section>

      <ContactBlock
        title={<>Let’s Talk About<br />Your Business</>}
        lead={app ? `See ${app.name} working on a business like yours. Free 20-minute demo, online or in Bhopal.` : 'Tell us how your business runs today. We’ll show you what we would build.'}
        kind={app ? 'demo' : 'strategy'}
        cta={app ? 'Get My Free Demo' : 'Book a Strategy Call'}
        product={app?.name}
      />
    </div>
  );
};

export default IndustryPage;
