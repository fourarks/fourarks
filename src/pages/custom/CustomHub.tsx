import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Building2, GitBranch, GraduationCap, Landmark } from 'lucide-react';
import SEO from '../../components/SEO';
import PageHero from '../../components/site/PageHero';
import ContactBlock from '../../components/site/ContactBlock';
import { Reveal, SectionHeader, FAQSection } from '../../components/site/primitives';
import { ServiceArt } from '../../components/site/visuals';
import { customSolutions, customProcess, handover } from '../../data/solutions';

const audiences = [
  { icon: Building2, title: 'Growing companies', body: 'Teams whose process has outgrown spreadsheets and generic tools.' },
  { icon: GitBranch, title: 'Multi-branch businesses', body: 'One system across every branch, with each location’s own view.' },
  { icon: GraduationCap, title: 'Institutions', body: 'Colleges and schools moving records and assets off paper.' },
  { icon: Landmark, title: 'Government', body: 'Departments and public bodies that need live dashboards.' },
];

// TODO: confirm what each care plan includes and its price (Finance & Pricing sheet).
const carePlans = [
  { name: 'Basic', body: 'Keeps your software healthy.', items: ['Bug fixes', 'Hosting and uptime monitoring', 'Security updates'] },
  { name: 'Standard', body: 'For software your team uses every day.', items: ['Everything in Basic', 'Small changes each month', 'AI and API cost monitoring'], highlight: true },
  { name: 'Priority', body: 'For business-critical systems.', items: ['Everything in Standard', 'Faster response times', 'New features on a planned roadmap'] },
];

const faqs = [
  { q: 'Who owns the code?', a: 'You do. At handover you receive the full codebase, admin access and documentation.' },
  { q: 'How long does a custom project take?', a: 'It depends on scope. We agree a timeline in the blueprint stage, before any build starts.' },
  { q: 'Are there running costs after launch?', a: 'Yes. Hosting and AI API usage are real costs, billed to your accounts. A yearly care plan covers maintenance and support.' },
  { q: 'Can you start from one of your apps?', a: 'Yes. If one of our apps is close to what you need, we can extend it into a custom system around your process.' },
  { q: 'Do you work outside Bhopal?', a: 'Yes. Workflow studies can be done on-site or online, and we work with businesses across India.' },
];

const CustomHub: React.FC = () => (
  <div className="overflow-x-hidden">
    <SEO
      title="Custom Software Development in Bhopal"
      description="Custom AI software built around how your business actually works — CRMs, ERPs, WhatsApp agents, automation and web apps. You own the code. 4ARKS, Bhopal."
      faqs={faqs}
    />
    <PageHero
      pill="4ARKS Custom"
      title="Software Built Around How"
      fade="Your Business Actually Works."
      lead="We study your daily workflow, then build AI-native software your team uses every day. You own the code and the data."
      actions={<Link to="/demo?type=custom" className="fa-btn fa-btn-dark">Book a strategy call <ArrowRight size={15} /></Link>}
    />

    {/* Who it is for */}
    <section className="fa-section !pt-16">
      <div className="fa-container">
        <SectionHeader pill="Who It’s For" title={<>For Businesses That<br /><span className="fa-fade">Need More Than an App</span></>} className="mb-12" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {audiences.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.05}>
              <div className="fa-card p-6 h-full">
                <span className="fa-icon-tile !w-10 !h-10"><a.icon size={17} /></span>
                <h3 className="mt-5 text-[16px] font-medium text-dark">{a.title}</h3>
                <p className="mt-1 text-[13px] fa-muted">{a.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* What we build */}
    <section className="fa-section !pt-0">
      <div className="fa-container">
        <SectionHeader pill="What We Build" title={<>Five Kinds of<br /><span className="fa-fade">Custom Software</span></>} align="center" className="mb-12" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {customSolutions.map((s, i) => (
            <Reveal key={s.key} delay={(i % 3) * 0.06}>
              <Link to={s.route} className="fa-card p-3 h-full flex flex-col group">
                <div className="rounded-[18px] overflow-hidden aspect-[16/10]">
                  <ServiceArt kind={s.art} className="w-full h-full transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="font-display text-[21px] tracking-[-0.03em] text-dark">{s.name}</h3>
                  <p className="mt-1.5 text-[13.5px] fa-muted">{s.card}</p>
                  <span className="mt-auto pt-5 text-[13px] text-dark/60 group-hover:text-accent flex items-center gap-1.5">Learn more <ArrowUpRight size={13} /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* Process + handover */}
    <section className="fa-frame fa-dark-section fa-grain">
      <div className="relative z-[2] fa-container px-5 md:px-8 py-20 md:py-28">
        <SectionHeader pill="Process" title="Five Steps," fade="One Owner: You." dark className="mb-12" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {customProcess.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <div className="rounded-[22px] bg-white/[0.04] border border-white/[0.08] p-6 h-full">
                <span className="font-display text-[36px] leading-none tracking-[-0.05em]">0{i + 1}</span>
                <h3 className="mt-6 text-[16px] font-medium">{s.title}</h3>
                <p className="mt-2 text-[13px] text-white/55 leading-relaxed">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <div className="rounded-[24px] bg-white text-dark p-7 md:p-9">
            <p className="text-[12px] uppercase tracking-[0.14em] text-dark/45">What you get at handover</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {handover.map((h) => (
                <span key={h} className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-[#F4F4F2] text-[14px]"><Check size={14} className="text-accent" /> {h}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>

    {/* Care plans */}
    <section className="fa-section">
      <div className="fa-container">
        <SectionHeader
          pill="Care Plans"
          title={<>Care Plans That<br /><span className="fa-fade">Keep It Running</span></>}
          lead="Hosting and AI API costs are real, so we say so plainly. A yearly care plan covers maintenance, hosting support and new features."
          className="mb-12"
        />
        <div className="grid md:grid-cols-3 gap-4">
          {carePlans.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.06}>
              <div className={`${c.highlight ? 'fa-card-dark' : 'fa-card'} p-7 h-full`}>
                <p className={`text-[16px] font-medium ${c.highlight ? 'text-white' : 'text-dark'}`}>{c.name}</p>
                <p className={`text-[13px] ${c.highlight ? 'text-white/50' : 'text-dark/50'}`}>{c.body}</p>
                <p className={`mt-6 font-display text-[26px] tracking-[-0.03em] ${c.highlight ? 'text-white' : 'text-dark'}`}>Yearly plan</p>
                <ul className="mt-5 space-y-2.5">
                  {c.items.map((it) => (
                    <li key={it} className={`flex items-start gap-2.5 text-[13px] ${c.highlight ? 'text-white/75' : 'text-dark/70'}`}><Check size={14} className="text-accent mt-0.5 shrink-0" /> {it}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <FAQSection items={faqs} />
    <ContactBlock
      title={<>Tell Us How<br />Your Business Works</>}
      lead="Book a strategy call. We’ll map your workflow and show you what we’d build — and what it would take."
      kind="strategy"
      cta="Book a Strategy Call"
      formTitle="Book a strategy call"
    />
  </div>
);

export default CustomHub;
