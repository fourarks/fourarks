import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Quote } from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/site/PageHero';
import ContactBlock from '../components/site/ContactBlock';
import { Reveal, Pill } from '../components/site/primitives';
import { caseStudies, getCaseStudy, type Segment } from '../data/work';
import { businessProducts } from '../data/products';
import NotFound from './NotFound';

/** /work — list of approved case studies (website plan). */
export const WorkPage: React.FC = () => {
  const [filter, setFilter] = useState<Segment | string>('All');
  const industriesInUse = Array.from(new Set(caseStudies.map((c) => c.industry)));
  const chips = ['All', 'Apps', 'Custom', 'Growth', ...industriesInUse];
  const shown = caseStudies.filter((c) => filter === 'All' || c.segment === filter || c.industry === filter);
  const empty = caseStudies.length === 0;

  return (
    <div className="overflow-x-hidden">
      <SEO title="Work – Real Software in Real Businesses" description="Case studies of software and growth work by 4ARKS, each published with the client’s approval." noindex={empty} />
      <PageHero pill="Work" title="Real Software," fade="Running in Real Businesses." lead="Proof, not promises. Every case study here is published with the client’s written approval." />

      <section className="fa-section !pt-14">
        <div className="fa-container">
          {empty ? (
            <Reveal>
              <div className="fa-card p-8 md:p-12 grid md:grid-cols-[1.2fr_1fr] gap-8 items-center">
                <div>
                  <Pill>Coming soon</Pill>
                  <h2 className="mt-5 font-display text-[30px] tracking-[-0.03em] leading-tight text-dark">Our first case studies are with our clients for approval.</h2>
                  <p className="mt-3 text-[15px] fa-muted">We only publish results our clients confirm. In the meantime, see the products running today — or ask for a live demo.</p>
                  <Link to="/demo" className="mt-6 fa-btn fa-btn-dark">Book a free demo <ArrowRight size={15} /></Link>
                </div>
                <div className="grid gap-2">
                  {businessProducts.map((p) => (
                    <Link key={p.key} to={p.route!} className="fa-card-soft p-4 flex items-center justify-between gap-3 group">
                      <span>
                        <span className="block text-[15px] font-medium text-dark">{p.name}</span>
                        <span className="block text-[12.5px] fa-muted">{p.category}</span>
                      </span>
                      <ArrowUpRight size={15} className="text-dark/40 group-hover:text-accent" />
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          ) : (
            <>
              <div className="flex flex-wrap gap-2 mb-10">
                {chips.map((c) => (
                  <button key={c} onClick={() => setFilter(c)} className={`h-9 px-4 rounded-full text-[13px] border cursor-pointer ${filter === c ? 'bg-dark text-white border-dark' : 'bg-white border-dark/10 text-dark/70'}`}>
                    {c}
                  </button>
                ))}
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {shown.map((c) => (
                  <Reveal key={c.slug}>
                    <Link to={`/work/${c.slug}`} className="fa-card p-3 h-full flex flex-col group">
                      {c.screenshots[0] && <img src={c.screenshots[0]} alt={`${c.client} — ${c.delivered}`} className="rounded-[18px] aspect-[16/10] object-cover w-full" loading="lazy" />}
                      <div className="p-4">
                        <p className="text-[12px] text-dark/45">{c.industry} · {c.city} · {c.segment}</p>
                        <h2 className="mt-1 font-display text-[22px] tracking-[-0.03em] text-dark">{c.client}</h2>
                        <p className="mt-1 text-[14px] fa-muted">{c.delivered}</p>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
      <ContactBlock title={<>Want the Same for<br />Your Business?</>} />
    </div>
  );
};

/** /work/:slug — case study layout from the plan. */
export const CaseStudyPage: React.FC = () => {
  const { slug = '' } = useParams();
  const c = getCaseStudy(slug);
  if (!c) return <NotFound />;
  return (
    <div className="overflow-x-hidden">
      <SEO title={`${c.client} – ${c.delivered}`} description={`${c.client}, ${c.industry} in ${c.city}: ${c.delivered}. A 4ARKS case study.`} />
      <PageHero pill={`${c.industry} · ${c.city}`} title={c.client} fade={c.delivered} />
      <section className="fa-section !pt-14">
        <div className="fa-container max-w-[900px] space-y-12">
          <Reveal>
            <h2 className="font-display text-[26px] tracking-[-0.03em] text-dark">The problem</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-dark/70">“{c.problem}”</p>
          </Reveal>
          <Reveal>
            <h2 className="font-display text-[26px] tracking-[-0.03em] text-dark">What we built</h2>
            <ul className="mt-4 space-y-2">{c.built.map((b) => <li key={b} className="text-[15px] text-dark/70">• {b}</li>)}</ul>
            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              {c.screenshots.map((s, i) => <img key={s} src={s} alt={`${c.client} screenshot ${i + 1}`} className="rounded-[18px] border border-dark/[0.06]" loading="lazy" />)}
            </div>
          </Reveal>
          {c.results.length > 0 && (
            <Reveal>
              <h2 className="font-display text-[26px] tracking-[-0.03em] text-dark">The result</h2>
              <div className="mt-4 grid sm:grid-cols-3 gap-3">
                {c.results.map(([n, l]) => (
                  <div key={l} className="fa-card p-6"><p className="font-display text-[40px] tracking-[-0.05em] leading-none text-dark">{n}</p><p className="mt-2 text-[13px] fa-muted">{l}</p></div>
                ))}
              </div>
            </Reveal>
          )}
          {c.quote && (
            <Reveal>
              <div className="fa-card-dark p-8 flex gap-6 items-start">
                {c.quote.photo && <img src={c.quote.photo} alt={c.quote.name} className="w-16 h-16 rounded-2xl object-cover" />}
                <div>
                  <Quote size={20} className="text-accent" />
                  <p className="mt-3 font-display text-[20px] leading-snug tracking-[-0.02em]">{c.quote.text}</p>
                  <p className="mt-3 text-[13px] text-white/50">{c.quote.name} · {c.quote.role}, {c.client}</p>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>
      <ContactBlock title={<>Want the Same for<br />Your Business?</>} />
    </div>
  );
};

export default WorkPage;
