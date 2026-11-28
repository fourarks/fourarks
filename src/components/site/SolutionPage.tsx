import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Check, ArrowUpRight } from 'lucide-react';
import SEO from '../SEO';
import PageHero from './PageHero';
import ContactBlock from './ContactBlock';
import { Reveal, SectionHeader, FAQList } from './primitives';
import { ServiceArt } from './visuals';
import { getSolution, customProcess, handover, customSolutions, growthServices, growthProcess } from '../../data/solutions';

/** Custom solution / Growth service page (website plan: hero · problem · what we build · example screens · process · FAQ · CTA). */
const SolutionPage: React.FC<{ id: string }> = ({ id }) => {
  const s = getSolution(id);
  const isCustom = s.kind === 'custom';
  const cta = isCustom ? 'Book a strategy call' : 'Get a free growth audit';
  const ctaTo = isCustom ? '/demo?type=custom' : '/contact?type=growth';
  const others = (isCustom ? customSolutions : growthServices).filter((o) => o.key !== s.key).slice(0, 3);
  const steps = s.process || growthProcess;
  const isRetainer = !isCustom && !s.process;

  return (
    <div className="overflow-x-hidden">
      <SEO title={s.seoTitle} description={s.seoDescription} faqs={s.faqs} />

      <PageHero
        pill={s.pill}
        title={s.headline[0]}
        fade={s.headline[1]}
        lead={s.sub}
        actions={
          <>
            <Link to={ctaTo} className="fa-btn fa-btn-dark">{cta} <ArrowRight size={15} /></Link>
            <a href="#how" className="fa-btn fa-btn-light">See how it works</a>
          </>
        }
      />

      {/* Example screen */}
      <section className="fa-section !pt-16 !pb-8">
        <div className="fa-container">
          <Reveal>
            <div className="fa-card p-3">
              <div className="rounded-[18px] overflow-hidden aspect-[4/3] sm:aspect-[16/7]" role="img" aria-label={`Example ${s.name.toLowerCase()} screen`}>
                <ServiceArt kind={s.art} className="w-full h-full" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Problem */}
      <section className="fa-section !pt-16">
        <div className="fa-container">
          <SectionHeader pill="The Problem" title={s.problem.title} fade={s.problem.fade} className="mb-12 max-w-[820px]" />
          <div className="grid md:grid-cols-3 gap-4">
            {s.problem.items.map((p, i) => (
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

      {/* What we build */}
      <section className="fa-section !pt-8">
        <div className="fa-container">
          <SectionHeader pill="What We Build" title={s.build.title} fade={s.build.fade} align="center" className="mb-12" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {s.build.items.map((f, i) => (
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

      {/* Process */}
      <section id="how" className="fa-frame fa-dark-section fa-grain scroll-mt-24">
        <div className="relative z-[2] fa-container px-5 md:px-8 py-20 md:py-28">
          {isCustom ? (
            <>
              <SectionHeader pill="Process" title="How We Build It" fade="With You." dark className="mb-12" />
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {customProcess.map((p, i) => (
                  <Reveal key={p.title} delay={i * 0.05}>
                    <div className="rounded-[22px] bg-white/[0.04] border border-white/[0.08] p-6 h-full">
                      <span className="font-display text-[36px] leading-none tracking-[-0.05em]">0{i + 1}</span>
                      <h3 className="mt-6 text-[16px] font-medium">{p.title}</h3>
                      <p className="mt-2 text-[13px] text-white/55 leading-relaxed">{p.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal className="mt-10 flex flex-wrap gap-2">
                <span className="text-[12px] text-white/45 mr-2 self-center">At handover:</span>
                {handover.map((h) => <span key={h} className="fa-chip fa-chip-dark"><Check size={12} className="text-accent" /> {h}</span>)}
              </Reveal>
            </>
          ) : (
            <>
              <SectionHeader
                pill="How It Works"
                title={isRetainer ? 'How a Retainer' : 'From Brief'}
                fade={isRetainer ? 'Works.' : 'to Brand Kit.'}
                dark
                className="mb-12"
              />
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {steps.map((p, i) => (
                  <Reveal key={p.title} delay={i * 0.05}>
                    <div className="rounded-[22px] bg-white/[0.04] border border-white/[0.08] p-6 h-full">
                      <span className="font-display text-[36px] leading-none tracking-[-0.05em]">0{i + 1}</span>
                      <h3 className="mt-6 text-[16px] font-medium">{p.title}</h3>
                      <p className="mt-2 text-[13px] text-white/55 leading-relaxed">{p.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
              {s.included && (
                <Reveal className="mt-10 flex flex-wrap gap-2">
                  <span className="text-[12px] text-white/45 mr-2 self-center">Included:</span>
                  {s.included.map((h) => <span key={h} className="fa-chip fa-chip-dark"><Check size={12} className="text-accent" /> {h}</span>)}
                </Reveal>
              )}
            </>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="fa-section">
        <div className="fa-container max-w-[760px]">
          <SectionHeader pill="FAQ" title={<>Common Questions<br /><span className="fa-fade">About {s.short}</span></>} align="center" className="mb-12" />
          <FAQList items={s.faqs} />
        </div>
      </section>

      {/* Related */}
      {others.length > 0 && (
        <section className="fa-section !pt-0">
          <div className="fa-container">
            <Reveal className="mb-6"><p className="text-[13px] text-dark/50">More from 4ARKS {isCustom ? 'Custom' : 'Growth'}</p></Reveal>
            <div className="grid md:grid-cols-3 gap-3">
              {others.map((o) => (
                <Reveal key={o.key}>
                  <Link to={o.route} className="fa-card p-5 flex items-center justify-between gap-4 group h-full">
                    <span>
                      <span className="block text-[15px] font-medium text-dark">{o.name}</span>
                      <span className="block text-[12.5px] fa-muted mt-0.5">{o.card}</span>
                    </span>
                    <span className="w-9 h-9 shrink-0 rounded-full bg-dark text-white flex items-center justify-center group-hover:bg-accent transition-colors"><ArrowUpRight size={14} /></span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactBlock
        title={isCustom ? <>Let’s Map<br />Your Workflow</> : <>Get a Free<br />Growth Audit</>}
        lead={isCustom ? 'Book a strategy call. We’ll understand your process and show you what we’d build.' : 'We check your Google profile, reviews, website speed and social presence, and send the audit on WhatsApp within 48 hours.'}
        kind={isCustom ? 'strategy' : 'growth'}
        cta={isCustom ? 'Book a Strategy Call' : 'Get My Free Growth Audit'}
        formTitle={isCustom ? 'Book a strategy call' : 'Get a free growth audit'}
        product={s.name}
      />
    </div>
  );
};

export default SolutionPage;
