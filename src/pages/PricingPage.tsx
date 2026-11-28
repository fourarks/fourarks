import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/site/PageHero';
import ContactBlock from '../components/site/ContactBlock';
import { Reveal, SectionHeader, FAQSection } from '../components/site/primitives';
import { businessProducts } from '../data/products';

type Tab = 'apps' | 'custom' | 'growth';
const tabs: { id: Tab; label: string; model: string }[] = [
  { id: 'apps', label: 'Apps', model: 'Setup fee + monthly plan' },
  { id: 'custom', label: 'Custom', model: 'Project fee + yearly care plan' },
  { id: 'growth', label: 'Growth', model: 'Monthly retainer' },
];

// Prices stay "shared in demo" until the Finance & Pricing sheet is final (website plan).
const appIncludes = ['Free demo & setup', 'Hosted & maintained by us', 'WhatsApp alerts', 'Team training', 'Support & updates'];

const carePlans = [
  { name: 'Basic', items: ['Bug fixes', 'Hosting and uptime monitoring', 'Security updates'] },
  { name: 'Standard', items: ['Everything in Basic', 'Small changes each month', 'AI and API cost monitoring'], highlight: true },
  { name: 'Priority', items: ['Everything in Standard', 'Faster response times', 'New features on a planned roadmap'] },
];

// TODO: confirm package contents and minimum term.
const growthPackages = [
  { name: 'Starter', body: 'Get found locally.', items: ['Google Business Profile', 'Local SEO', 'Monthly ranking report'] },
  { name: 'Growth', body: 'Be seen every week.', items: ['Everything in Starter', 'Social media content calendar', 'Posts, reels and captions', 'AI-search (GEO) visibility'], highlight: true },
  { name: 'Full', body: 'Bring in leads you can track.', items: ['Everything in Growth', 'Google and Meta ads', 'Landing pages', 'Lead tracking into your CRM'] },
];

const faqs = [
  { q: 'Why don’t you show every price on the website?', a: 'Some prices depend on your team size and setup. Where a price isn’t fixed yet, we share it in the demo — clearly, before you commit.' },
  { q: 'What does the payment structure look like?', a: 'Apps: a one-time setup fee, then a monthly or yearly plan. Custom: usually 50% upfront and 50% on delivery, or three milestones for larger projects. Growth: billed monthly.' },
  { q: 'Is GST included?', a: 'Prices are quoted before GST. GST is added as applicable and shown on every invoice.' },
  { q: 'Are there running costs for custom software?', a: 'Yes. Hosting and AI API usage are real costs, billed to your accounts. A yearly care plan covers maintenance and support.' },
  { q: 'Can I start on an app and move to custom later?', a: 'Yes. Many businesses start on an app and move to custom software when their process outgrows it.' },
  { q: 'Do you offer refunds?', a: 'Yes, under the terms in our refund and cancellation policy.' },
];

/* ── "Which one is right for me?" — 3-question picker ── */
const questions = [
  { q: 'What do you need most right now?', options: [['Software to run daily work', 'software'], ['More customers', 'growth']] },
  { q: 'Is your business in coaching, real estate or car/bike rentals?', options: [['Yes', 'yes'], ['No / something else', 'no']] },
  { q: 'Is your process standard, or very specific to you (many branches, unusual steps)?', options: [['Fairly standard', 'standard'], ['Very specific', 'specific']] },
] as const;

const Picker: React.FC<{ onPick: (t: Tab) => void }> = ({ onPick }) => {
  const [answers, setAnswers] = useState<string[]>([]);
  const step = answers.length;
  let result: Tab | null = null;
  if (answers[0] === 'growth') result = 'growth';
  else if (answers.length === 3) result = answers[1] === 'yes' && answers[2] === 'standard' ? 'apps' : 'custom';
  const copy: Record<Tab, string> = {
    apps: 'Start with a 4ARKS App — ready software for your industry, set up in days.',
    custom: '4ARKS Custom fits you — software built around your exact process.',
    growth: '4ARKS Growth fits you — SEO, social and ads to bring in more customers.',
  };

  return (
    <div className="fa-card p-7 md:p-9">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-[24px] tracking-[-0.03em] text-dark">Which one is right for me?</h2>
        {answers.length > 0 && (
          <button onClick={() => setAnswers([])} className="text-[12px] text-dark/50 hover:text-dark flex items-center gap-1 cursor-pointer"><RotateCcw size={12} /> Start over</button>
        )}
      </div>
      {result ? (
        <div className="mt-6">
          <p className="text-[16px] text-dark">{copy[result]}</p>
          <button onClick={() => onPick(result!)} className="mt-5 fa-btn fa-btn-dark fa-btn-sm cursor-pointer">Show {tabs.find((t) => t.id === result)!.label} pricing <ArrowRight size={13} /></button>
        </div>
      ) : (
        <div className="mt-6">
          <p className="text-[12px] text-dark/45">Question {step + 1} of {answers[0] === 'growth' ? 1 : 3}</p>
          <p className="mt-1 text-[16px] text-dark">{questions[step].q}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {questions[step].options.map(([label, val]) => (
              <button key={val} onClick={() => setAnswers([...answers, val])} className="h-10 px-5 rounded-full border border-dark/10 bg-white text-[14px] text-dark hover:bg-dark hover:text-white transition-colors cursor-pointer">
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const Card: React.FC<{ dark?: boolean; children: React.ReactNode }> = ({ dark, children }) => (
  <div className={`${dark ? 'fa-card-dark' : 'fa-card'} p-7 h-full flex flex-col`}>{children}</div>
);
const Ticks: React.FC<{ items: string[]; dark?: boolean }> = ({ items, dark }) => (
  <ul className="mt-5 space-y-2.5">
    {items.map((it) => (
      <li key={it} className={`flex items-start gap-2.5 text-[13px] ${dark ? 'text-white/75' : 'text-dark/70'}`}><Check size={14} className="text-accent mt-0.5 shrink-0" /> {it}</li>
    ))}
  </ul>
);

const PricingPage: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const [tab, setTab] = useState<Tab>('apps'); // matches the prerendered HTML; ?tab= applied after mount
  const [yearly, setYearly] = useState(false);

  useEffect(() => {
    const t = params.get('tab') as Tab;
    if (t && tabs.some((x) => x.id === t)) setTab(t);
  }, [params]);

  const choose = (t: Tab) => {
    setTab(t);
    setParams(t === 'apps' ? {} : { tab: t }, { replace: true });
    document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="overflow-x-hidden">
      <SEO
        title="Pricing – Apps, Custom Software & Growth"
        description="How 4ARKS pricing works: apps on a setup fee + monthly plan, custom software on a project fee + care plan, and growth services on a monthly retainer."
        faqs={faqs}
      />
      <PageHero
        pill="Pricing"
        title="Clear Pricing for Every"
        fade="Stage of Your Business."
        lead="Pay monthly for a ready app, or own custom software outright. Start small and scale when you’re ready."
      />

      <section id="plans" className="fa-section !pt-14 scroll-mt-28">
        <div className="fa-container">
          <div className="flex justify-center">
            <div role="tablist" aria-label="Pricing type" className="inline-flex gap-1 rounded-full bg-white border border-dark/[0.06] p-1 shadow-[0_10px_30px_-14px_rgba(14,14,14,0.2)]">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={tab === t.id}
                  onClick={() => choose(t.id)}
                  className={`h-10 px-6 rounded-full text-[14px] transition-colors cursor-pointer ${tab === t.id ? 'bg-dark text-white' : 'text-dark/60 hover:text-dark'}`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <p className="text-center mt-4 text-[13px] text-dark/50">{tabs.find((t) => t.id === tab)!.model}</p>

          <div className="mt-10" role="tabpanel">
            {tab === 'apps' && (
              <>
                <div className="flex justify-center mb-6">
                  <label className="inline-flex items-center gap-3 text-[13px] text-dark/70 cursor-pointer">
                    Monthly
                    <button type="button" role="switch" aria-checked={yearly} aria-label="Yearly billing" onClick={() => setYearly((v) => !v)} className={`w-12 h-7 rounded-full relative transition-colors cursor-pointer ${yearly ? 'bg-accent' : 'bg-[#E4E4E2]'}`}>
                      <span className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-all ${yearly ? 'left-6' : 'left-1'}`} />
                    </button>
                    Yearly <span className="fa-chip !h-6 !text-[11px]">Save with yearly</span>
                  </label>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  {businessProducts.map((p, i) => (
                    <Reveal key={p.key} delay={i * 0.06}>
                      <Card dark={i === 0}>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className={`text-[16px] font-medium ${i === 0 ? 'text-white' : 'text-dark'}`}>{p.name}</p>
                            <p className={`text-[12px] ${i === 0 ? 'text-white/45' : 'text-dark/45'}`}>{p.category}</p>
                          </div>
                          <span className={`fa-chip shrink-0 ${i === 0 ? 'fa-chip-dark' : ''}`}>{p.status}</span>
                        </div>
                        <p className={`mt-7 font-display text-[28px] tracking-[-0.04em] leading-tight ${i === 0 ? 'text-white' : 'text-dark'}`}>{p.pricing}</p>
                        <p className={`mt-1 text-[12px] ${i === 0 ? 'text-white/45' : 'text-dark/45'}`}>Setup fee + {yearly ? 'yearly plan (discounted)' : 'monthly plan'}</p>
                        <Link to={`/demo?product=${p.key}`} className={`mt-6 fa-btn fa-btn-sm w-full ${i === 0 ? 'fa-btn-accent' : 'fa-btn-dark'}`}>Book a free demo</Link>
                        <Ticks items={appIncludes} dark={i === 0} />
                      </Card>
                    </Reveal>
                  ))}
                </div>
              </>
            )}

            {tab === 'custom' && (
              <div className="grid lg:grid-cols-[1fr_1.6fr] gap-4">
                <Reveal>
                  <Card dark>
                    <p className="text-[16px] font-medium">Custom project</p>
                    <p className="text-[12px] text-white/45">Software built around your workflow</p>
                    <p className="mt-7 font-display text-[28px] tracking-[-0.04em] leading-tight">Quote after the strategy call</p>
                    <p className="mt-1 text-[12px] text-white/45">One-time project fee + yearly care plan</p>
                    <Link to="/demo?type=custom" className="mt-6 fa-btn fa-btn-accent fa-btn-sm w-full">Book a strategy call</Link>
                    <Ticks dark items={['Workflow study & blueprint', 'Weekly demos during the build', 'Full code ownership', 'Team training', '30–60 days of free fixes']} />
                  </Card>
                </Reveal>
                <div className="grid sm:grid-cols-3 gap-4">
                  {carePlans.map((c, i) => (
                    <Reveal key={c.name} delay={i * 0.06}>
                      <Card>
                        <p className="text-[12px] uppercase tracking-[0.14em] text-dark/45">Care plan</p>
                        <p className="mt-1 text-[18px] font-medium text-dark">{c.name}</p>
                        <p className="mt-4 font-display text-[20px] tracking-[-0.03em] text-dark">Yearly</p>
                        <Ticks items={c.items} />
                      </Card>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

            {tab === 'growth' && (
              <div className="grid md:grid-cols-3 gap-4">
                {growthPackages.map((g, i) => (
                  <Reveal key={g.name} delay={i * 0.06}>
                    <Card dark={g.highlight}>
                      <p className={`text-[16px] font-medium ${g.highlight ? 'text-white' : 'text-dark'}`}>{g.name}</p>
                      <p className={`text-[12px] ${g.highlight ? 'text-white/45' : 'text-dark/45'}`}>{g.body}</p>
                      <p className={`mt-7 font-display text-[26px] tracking-[-0.04em] leading-tight ${g.highlight ? 'text-white' : 'text-dark'}`}>Price shared after audit</p>
                      <p className={`mt-1 text-[12px] ${g.highlight ? 'text-white/45' : 'text-dark/45'}`}>Monthly retainer</p>
                      <Link to="/contact?type=growth" className={`mt-6 fa-btn fa-btn-sm w-full ${g.highlight ? 'fa-btn-accent' : 'fa-btn-dark'}`}>Get a free growth audit</Link>
                      <Ticks items={g.items} dark={g.highlight} />
                    </Card>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Picker + payment terms */}
      <section className="fa-section !pt-0">
        <div className="fa-container grid lg:grid-cols-2 gap-4">
          <Reveal><Picker onPick={choose} /></Reveal>
          <Reveal delay={0.06}>
            <div className="fa-card p-7 md:p-9 h-full">
              <h2 className="font-display text-[24px] tracking-[-0.03em] text-dark">Payment terms</h2>
              <ul className="mt-6 space-y-4 text-[14px] text-dark/70">
                <li><span className="text-dark font-medium">Apps:</span> setup fee upfront, then a monthly or yearly plan.</li>
                <li><span className="text-dark font-medium">Custom:</span> usually 50% upfront and 50% on delivery; larger projects in three milestones.</li>
                <li><span className="text-dark font-medium">Growth:</span> billed monthly, in advance.</li>
                <li><span className="text-dark font-medium">GST:</span> added as applicable on every invoice.</li>
              </ul>
              <Link to="/refund" className="mt-6 inline-flex items-center gap-1.5 text-[13px] text-accent">Read the refund &amp; cancellation policy <ArrowRight size={13} /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <FAQSection items={faqs} title={<>Common Questions<br /><span className="fa-fade">About Pricing</span></>} />
      <ContactBlock title={<>Get a Price for<br />Your Business</>} lead="Book a free demo and we’ll share exact pricing for your setup — no commitment." />
    </div>
  );
};

export default PricingPage;
