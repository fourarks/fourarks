import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, ArrowLeft, ArrowUpRight, Plus, Check, ShieldCheck, Lock, Search, PenTool, Rocket, Sparkles, MessageCircle,
  Workflow, LayoutDashboard, Lightbulb, KeyRound, Plug, GraduationCap, Building2, Car, Utensils, Stethoscope, Hotel, MousePointer2,
} from 'lucide-react';
import SEO from '../components/SEO';
import { Reveal, Pill, SectionHeader, FAQSection } from '../components/site/primitives';
import { ServiceArt, ArtPanel, Globe, type VisualKey } from '../components/site/visuals';
import ContactBlock from '../components/site/ContactBlock';
import { heroInitial } from '../lib/hydration';
import { businessProducts } from '../data/products';

/* ───────────────────────── content (from the 4ARKS homepage copy deck) ───────────────────────── */

const services = [
  {
    title: 'AI Apps for Your Industry',
    body: 'Ready software for coaching, real estate and rentals—log in and start this week.',
    chips: ['Syncic for coaching', 'Dsync for real estate', 'RentDesk for rentals'],
    link: { label: 'Explore our apps', to: '/apps' },
  },
  {
    title: 'Custom Software Development',
    body: 'CRMs, ERPs and apps designed around your exact workflow, with full code ownership.',
    chips: ['Workflow study', 'Design & build', 'Code handover'],
    link: { label: 'See custom software', to: '/custom' },
  },
  {
    title: 'WhatsApp & AI Agents',
    body: 'AI that replies, qualifies leads and books appointments on WhatsApp, day and night.',
    chips: ['WhatsApp Business API', 'Lead qualifying', 'Auto booking'],
    link: { label: 'See WhatsApp agents', to: '/custom/ai-agents' },
  },
  {
    title: 'SEO, GEO & Growth',
    body: 'Get found on Google and in AI answers, then turn visitors into real leads.',
    chips: ['Local SEO', 'AI search (GEO)', 'Ads & social'],
    link: { label: 'See growth services', to: '/growth' },
  },
];

const featured: { art: VisualKey; title: [string, string]; body: string; deliverables: string; industry: string; cta: string; to: string; linkText: string }[] = [
  { art: 'syncic', title: ['Syncic:', 'Coaching CRM'], body: 'Tracks every enquiry from first call to admission, so no student lead goes cold.', deliverables: 'Enquiry tracking · WhatsApp follow-ups', industry: 'Education', cta: 'View Product', to: '/apps/syncic', linkText: 'View Syncic coaching CRM' },
  { art: 'dsync', title: ['Dsync:', 'Real Estate CRM'], body: 'Follows every property lead from enquiry to site visit to booking, with timely reminders.', deliverables: 'Lead capture · Site-visit planner', industry: 'Real Estate', cta: 'View Product', to: '/apps/dsync', linkText: 'View Dsync real estate CRM' },
  { art: 'rentdesk', title: ['RentDesk:', 'Rental Software'], body: 'Runs bookings, vehicles, documents and deposits for car and bike rental agencies from one screen.', deliverables: 'Booking calendar · Return alerts', industry: 'Mobility', cta: 'View Product', to: '/apps/rentdesk', linkText: 'View RentDesk rental software' },
  { art: 'crm', title: ['Custom AI', 'Software'], body: 'Software designed around your exact workflow, when a ready-made app is not enough.', deliverables: 'Workflow study · Full code ownership', industry: 'Any Industry', cta: 'Book a Call', to: '/demo?type=custom', linkText: 'Book a strategy call for custom software' },
];

const steps = [
  { icon: Search, title: 'Understand & Scope', body: 'We study how your team works today, find where time and leads leak, and agree on a clear scope.', chip: 'Free demo' },
  { icon: PenTool, title: 'Set Up or Build', body: 'Apps are configured with your data; custom software is designed, approved by you, then built with weekly demos.', chip: 'Setup or build' },
  { icon: Rocket, title: 'Launch & Grow', body: 'We train your team, go live, and stay on support as your business and needs grow.', chip: 'Ongoing' },
];

const features = {
  left: [
    { icon: Sparkles, title: 'AI-Powered Follow-ups', body: 'Reminders and WhatsApp messages go out on time, so no lead or payment is ever forgotten.' },
    { icon: LayoutDashboard, title: 'Smart Dashboards', body: 'See sales, bookings and team work on one screen—on your phone or laptop, updated live.' },
    { icon: Lightbulb, title: 'AI Daily Insights', body: 'A short daily summary shows what needs attention: hot leads, pending payments and slow days.' },
  ],
  right: [
    { icon: MessageCircle, title: 'WhatsApp-First Design', body: 'Leads, alerts and replies flow through the app your customers and staff already use daily.' },
    { icon: KeyRound, title: 'Role-Based Access', body: 'Owners, managers and staff each see exactly what they need—nothing more, nothing less.' },
    { icon: Plug, title: 'Seamless Integrations', body: 'Connects with Google Sheets, payment gateways, ad lead forms and the tools you already use.' },
  ],
};

const industries = [
  { icon: Building2, name: 'Real estate', line: 'Dsync · lead ads for launches', to: '/industries/real-estate' },
  { icon: GraduationCap, name: 'Coaching & ed-tech', line: 'Syncic · admission-season ads', to: '/industries/coaching' },
  { icon: Car, name: 'Car & bike rentals', line: 'RentDesk · local SEO', to: '/industries/rentals' },
  { icon: Utensils, name: 'Restaurants & retail', line: 'Ordering or loyalty tools', to: '/industries/restaurants-retail' },
  { icon: Stethoscope, name: 'Clinics & healthcare', line: 'Appointment & follow-up system', to: '/industries/clinics' },
  { icon: Hotel, name: 'Hotels & venues', line: 'Booking & enquiry system', to: '/industries/hospitality' },
];

// Engineering to confirm this list (plan: only tools the team really uses).
const tools = ['OpenAI', 'Claude', 'n8n', 'WhatsApp', 'Supabase', 'Next.js'];

const productRows = [
  ...businessProducts.map((p) => ({ name: p.name, category: p.category, line: `${p.productLine} (${p.industry})`, to: p.route! })),
  { name: '4ARKS', category: 'Custom AI Software', line: 'Built Around Your Workflow (Any Industry)', to: '/custom' },
];

const faqs = [
  { q: 'What does 4ARKS do for businesses?', a: '4ARKS is an AI-native software company in Bhopal. We build ready-to-use apps and custom software for Indian businesses.' },
  { q: 'What is the difference between Apps and Custom?', a: 'Apps are ready software you use on a monthly plan. Custom is software built around your workflow, and you own it.' },
  { q: 'Do I need technical knowledge to start?', a: 'No. If your team can use WhatsApp, they can use our software. We set it up and train your staff.' },
  { q: 'Do you work with businesses outside Bhopal?', a: 'Yes. We give demos online and set up our software for businesses across India.' },
];

/* ───────────────────────── sections ───────────────────────── */

const Hero = () => {
  const ease = [0.16, 1, 0.3, 1] as const;
  return (
    <section
      className="fa-frame min-h-[640px] h-[92vh] max-h-[920px] flex items-center bg-[#E9EAEE] bg-cover bg-no-repeat bg-[position:58%_center] md:bg-center"
      style={{ backgroundImage: 'url(/hero-bg.webp)' }}
    >
      <div className="relative z-[2] w-full fa-container px-5 text-center pt-16">
        <motion.div initial={heroInitial({ opacity: 0, y: 10 })} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Pill className="bg-white/70 backdrop-blur">AI-Native Software</Pill>
        </motion.div>

        <h1 className="fa-h1 text-dark mt-7 relative inline-block">
          <motion.span className="block" initial={heroInitial({ opacity: 0, y: 28 })} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.05, ease }}>
            AI Software Built
          </motion.span>
          <motion.span className="block" initial={heroInitial({ opacity: 0, y: 28 })} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.15, ease }}>
            for Your Business
          </motion.span>
          <motion.span
            initial={heroInitial({ opacity: 0, scale: 0.6 })} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6, duration: 0.6, ease }}
            className="hidden lg:flex absolute -right-[118px] bottom-[6%] gap-2"
            aria-hidden
          >
            <span className="fa-icon-tile fa-icon-tile-accent fa-float !w-12 !h-12 !rounded-2xl" style={{ ['--r' as string]: '-10deg' }}><Sparkles size={20} /></span>
            <span className="fa-icon-tile fa-float !w-11 !h-11 !rounded-2xl !bg-white !text-dark -mt-6" style={{ ['--r' as string]: '12deg', animationDelay: '1s' }}><MessageCircle size={18} /></span>
          </motion.span>
        </h1>

        <motion.p
          initial={heroInitial({ opacity: 0, y: 16 })} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-7 text-[16px] md:text-[17px] leading-relaxed text-dark/65 max-w-[520px] mx-auto"
        >
          From first workflow study to live software—we build AI tools that remove busywork, so your team can focus on selling.
        </motion.p>

        <motion.div initial={heroInitial({ opacity: 0, y: 16 })} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="mt-9 flex flex-wrap justify-center gap-3">
          <Link to="/apps" className="fa-btn fa-btn-dark">Explore Our Apps <ArrowRight size={15} /></Link>
          <Link to="/pricing" className="fa-btn fa-btn-light">View Pricing</Link>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={heroInitial({ opacity: 0 })} animate={{ opacity: 1 }} transition={{ delay: 1 }}
        className="absolute z-[2] bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full bg-white/70 backdrop-blur px-4 py-2 text-[12px] text-dark/60"
      >
        <MousePointer2 size={12} /> Scroll for more
      </motion.a>
    </section>
  );
};

const About = () => (
  <section id="about" className="fa-section !pb-16">
    <div className="fa-container">
      <SectionHeader pill="About Us" title="AI-Native Software," fade="Built for Daily Work" className="mb-12" />

      <div className="grid lg:grid-cols-[1.35fr_1fr] gap-4">
        <Reveal>
          <div className="fa-card-dark relative overflow-hidden h-full min-h-[380px] p-7 sm:p-9 flex flex-col">
            <Globe className="absolute -bottom-[38%] left-1/2 -translate-x-1/2 w-[120%] max-w-[720px] opacity-90" />
            <div className="relative">
              <span className="fa-chip fa-chip-dark"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Available across India</span>
              <p className="mt-6 font-display text-[30px] sm:text-[38px] leading-[1.1] tracking-[-0.03em] max-w-[420px]">
                Based in <span className="text-accent">Bhopal</span>, India
              </p>
            </div>
            <div className="relative mt-auto pt-10">
              <Link to="/demo" className="fa-btn fa-btn-ghost-dark fa-btn-sm backdrop-blur">Start a Project <ArrowUpRight size={13} /></Link>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-4">
          <Reveal delay={0.08}>
            <div className="fa-card p-7 h-full flex items-end justify-between gap-6">
              <div>
                <p className="text-[14px] text-dark/65 max-w-[240px] leading-snug">
                  Three industry products, one AI core—built for coaching, real estate and rentals, and ready to customise for you.
                </p>
                <span className="mt-5 fa-chip">🇮🇳 Made in India</span>
              </div>
              <span className="font-display text-[80px] sm:text-[96px] leading-none tracking-[-0.06em] fa-fade">03</span>
            </div>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="fa-card p-5 h-full flex items-center gap-5">
              <div className="w-24 h-28 shrink-0 rounded-2xl overflow-hidden">
                <ArtPanel tone="ember" className="w-full h-full">
                  <div className="w-full h-full flex items-center justify-center">
                    <img src="/icon-128.png" alt="" className="w-12 h-12 object-contain" />
                  </div>
                </ArtPanel>
              </div>
              <div>
                <p className="font-display text-[20px] leading-snug tracking-[-0.02em] text-dark">“Good software feels simple—because the hard work is hidden.”</p>
                <p className="mt-3 text-[12px] text-dark/50">Founder, 4ARKS</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.1}>
        <div className="mt-12 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
          <p className="text-[12px] text-dark/45 leading-tight shrink-0">Built for growing<br className="hidden md:block" /> businesses</p>
          <div className="flex flex-wrap items-center gap-x-9 gap-y-4">
            {businessProducts.map((p) => (
              <Link key={p.key} to={p.route!} className="font-display text-[21px] font-semibold tracking-[-0.03em] text-dark/30 hover:text-dark transition-colors">{p.name}</Link>
            ))}
            {[[GraduationCap, 'Education'], [Building2, 'Real Estate'], [Car, 'Mobility']].map(([I, l]) => {
              const Icon = I as typeof Car;
              return (
                <span key={l as string} className="flex items-center gap-2 text-[15px] font-medium text-dark/30"><Icon size={18} /> {l as string}</span>
              );
            })}
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

const Services = () => {
  const [open, setOpen] = useState(0);
  return (
    <section className="fa-section !pt-16">
      <div className="fa-container grid lg:grid-cols-[1fr_1.15fr] gap-12 lg:gap-16">
        <div className="flex flex-col">
          <SectionHeader
            pill="Services"
            title={<>End-to-End<br /><span className="fa-fade">AI Software</span></>}
            lead="We turn daily business problems into software your team trusts—combining workflow study, design, engineering and support in one team."
          />
          <Reveal delay={0.1} className="mt-10 lg:mt-auto">
            <div className="rounded-[24px] overflow-hidden h-[200px] max-w-[360px]">
              <ServiceArt kind="workflow" className="w-full h-full" />
            </div>
          </Reveal>
        </div>

        <div className="space-y-3">
          {services.map((s, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={s.title} delay={i * 0.05}>
                <div className={`rounded-[24px] transition-colors duration-300 ${isOpen ? 'fa-card-dark' : 'fa-card shadow-none hover:shadow-md'}`}>
                  <button onClick={() => setOpen(i)} aria-expanded={isOpen} className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer">
                    <h3 className={`font-display font-medium tracking-[-0.03em] transition-all ${isOpen ? 'text-[26px] sm:text-[30px] text-white leading-tight' : 'text-[18px] text-dark'}`}>{s.title}</h3>
                    <span className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${isOpen ? 'bg-white/10 text-white rotate-45' : 'bg-[#F4F4F2] text-dark'}`}>
                      <Plus size={15} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
                        <div className="px-6 pb-6">
                          <p className="text-[14px] text-white/60 max-w-[440px] leading-relaxed">{s.body}</p>
                          <div className="mt-6 flex flex-wrap gap-2">{s.chips.map((c) => <span key={c} className="fa-chip fa-chip-dark">{c}</span>)}</div>
                          <Link to={s.link.to} className="mt-6 inline-flex items-center gap-2 text-[13px] text-white hover:text-accent transition-colors">
                            {s.link.label} <ArrowRight size={14} />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const Featured = () => (
  <section className="fa-section !pt-8">
    <div className="fa-container">
      <SectionHeader pill="Featured Work" title={<>Software Running<br /><span className="fa-fade">Real Businesses</span></>} align="center" className="mb-12" />
      <div className="space-y-6">
        {featured.map((f, i) => (
          <Reveal key={f.to}>
            <div className="fa-card p-3 group">
              <Link to={f.to} aria-label={f.linkText} className="block relative rounded-[18px] overflow-hidden aspect-[4/3] sm:aspect-[16/8]">
                <ServiceArt kind={f.art} className="w-full h-full transition-transform duration-700 group-hover:scale-[1.02]" />
              </Link>
              <div className="px-3 sm:px-4 pt-5 pb-3 grid sm:grid-cols-[1.1fr_1.4fr_1.1fr_0.8fr_auto] gap-5 items-start">
                <div>
                  <div className="flex gap-1.5 mb-3" aria-hidden>
                    {featured.map((_, d) => <span key={d} className={`h-1.5 rounded-full ${d === i ? 'w-5 bg-accent' : 'w-1.5 bg-dark/15'}`} />)}
                  </div>
                  <h3 className="font-display text-[22px] leading-tight tracking-[-0.03em] text-dark">{f.title[0]}<br />{f.title[1]}</h3>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-dark/35 mb-1.5">Description</p>
                  <p className="text-[13px] text-dark/65 leading-relaxed">{f.body}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-dark/35 mb-1.5">Deliverables</p>
                  <p className="text-[13px] text-dark/65 leading-relaxed">{f.deliverables}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-dark/35 mb-1.5">Industry</p>
                  <p className="text-[13px] text-dark/65">{f.industry}</p>
                </div>
                <Link to={f.to} className="fa-btn fa-btn-dark fa-btn-sm self-center" aria-label={f.linkText}>{f.cta} <ArrowUpRight size={13} /></Link>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const Process = () => {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * (track.current.clientWidth * 0.6), behavior: 'smooth' });
  return (
    <section className="fa-section overflow-hidden">
      <div className="fa-container grid lg:grid-cols-[320px_1fr] gap-10">
        <div className="flex flex-col">
          <SectionHeader pill="Process" title={<>From Idea<br /><span className="fa-fade">to Live Software</span></>} />
          <Reveal delay={0.1} className="mt-8 flex gap-2">
            <button onClick={() => scroll(-1)} aria-label="Previous step" className="w-10 h-10 rounded-full bg-dark text-white flex items-center justify-center cursor-pointer hover:bg-accent transition-colors"><ArrowLeft size={16} /></button>
            <button onClick={() => scroll(1)} aria-label="Next step" className="w-10 h-10 rounded-full bg-white border border-dark/10 text-dark flex items-center justify-center cursor-pointer hover:border-dark transition-colors"><ArrowRight size={16} /></button>
          </Reveal>
        </div>
        <div ref={track} className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar -mr-5 pr-5 lg:-mr-[calc((100vw-1200px)/2+32px)]">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06} className="snap-start shrink-0 w-[82%] sm:w-[340px]">
              <div className="fa-card p-7 h-full min-h-[340px] flex flex-col">
                <span className="fa-icon-tile fa-icon-tile-accent"><s.icon size={18} /></span>
                <h3 className="mt-8 font-display text-[22px] tracking-[-0.03em] text-dark">{s.title}</h3>
                <p className="mt-3 text-[13px] leading-relaxed fa-muted">{s.body}</p>
                <div className="mt-auto pt-8 flex items-end justify-between">
                  <span className="fa-chip uppercase !text-[11px] tracking-wide">{s.chip}</span>
                  <span className="font-display text-[44px] leading-none tracking-[-0.05em] text-dark">0{i + 1}<span className="text-dark/20">/0{steps.length}</span></span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const Benefits = () => (
  <section className="fa-section !pt-8">
    <div className="fa-container">
      <SectionHeader pill="Benefits" title="Why Choose 4ARKS" align="center" className="mb-12" />
      <div className="grid md:grid-cols-5 gap-4">
        <Reveal className="md:col-span-3">
          <div className="fa-card p-7 h-full">
            <div className="relative h-[190px] rounded-[18px] bg-[#F7F7F6] overflow-hidden" aria-hidden>
              <div className="absolute inset-x-6 top-1/2 h-px bg-dark/10" />
              {[
                { t: 'Leads', x: '8%', y: '18%' },
                { t: 'Bookings', x: '58%', y: '12%' },
                { t: 'Hours', x: '24%', y: '60%' },
                { t: 'Revenue', x: '66%', y: '62%' },
              ].map((c, i) => (
                <span key={c.t} className="absolute fa-chip fa-float !h-9 shadow-[0_8px_20px_-10px_rgba(14,14,14,0.3)]" style={{ left: c.x, top: c.y, animationDelay: `${i * 0.7}s` }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" /> {c.t} <Check size={12} className="text-emerald-600" />
                </span>
              ))}
            </div>
            <h3 className="mt-6 text-[17px] font-medium text-dark">Results over Features</h3>
            <p className="mt-1.5 text-[13px] fa-muted max-w-[460px]">We measure what changes for you—leads followed up, bookings tracked, hours saved—not how many features we ship.</p>
          </div>
        </Reveal>
        <Reveal className="md:col-span-2" delay={0.06}>
          <div className="fa-card p-7 h-full">
            <div className="h-[190px] rounded-[18px] bg-[#F7F7F6] flex items-center justify-center gap-3" aria-hidden>
              {['WhatsApp', 'Hindi', 'GST'].map((t, i) => (
                <div key={t} className={`flex flex-col items-center gap-2 ${i === 1 ? '-translate-y-2' : ''}`}>
                  <span className={`w-14 h-14 rounded-2xl flex items-center justify-center ${i === 1 ? 'bg-dark text-white shadow-[0_14px_28px_-12px_rgba(14,14,14,0.7)]' : 'bg-white border border-dark/10 text-dark shadow-sm'}`}><Check size={20} /></span>
                  <span className="text-[11px] text-dark/50">{t}</span>
                </div>
              ))}
            </div>
            <h3 className="mt-6 text-[17px] font-medium text-dark">Built for India</h3>
            <p className="mt-1.5 text-[13px] fa-muted">WhatsApp-first, Hindi and English ready, GST-friendly, and priced for growing Indian businesses, not foreign budgets.</p>
          </div>
        </Reveal>
        <Reveal className="md:col-span-2" delay={0.08}>
          <div className="fa-card p-7 h-full">
            <div className="h-[190px] rounded-[18px] bg-[#F7F7F6] flex items-center justify-center relative overflow-hidden" aria-hidden>
              <div className="absolute w-48 h-48 rounded-full border border-dark/5" />
              <div className="absolute w-32 h-32 rounded-full border border-dark/[0.07]" />
              <span className="relative w-16 h-16 rounded-2xl bg-white border border-dark/10 shadow-[0_18px_36px_-14px_rgba(14,14,14,0.35)] flex items-center justify-center">
                <ShieldCheck size={26} className="text-dark" />
                <span className="absolute -right-2 -bottom-2 w-7 h-7 rounded-full bg-accent text-white flex items-center justify-center"><Lock size={12} /></span>
              </span>
            </div>
            <h3 className="mt-6 text-[17px] font-medium text-dark">Secure by Design</h3>
            <p className="mt-1.5 text-[13px] fa-muted">Role-based access, encrypted data and regular backups, built in from day one. Your data always stays yours.</p>
          </div>
        </Reveal>
        <Reveal className="md:col-span-3" delay={0.1}>
          <div className="fa-card p-7 h-full">
            <div className="h-[190px] rounded-[18px] bg-[#F7F7F6] p-6 flex items-center justify-center" aria-hidden>
              <div className="w-full max-w-[340px] bg-white rounded-xl border border-dark/[0.06] p-4 space-y-3">
                {['Customer name', 'WhatsApp number'].map((l) => (
                  <div key={l}>
                    <div className="text-[10px] text-dark/40 mb-1">{l}</div>
                    <div className="h-7 rounded-lg bg-[#F4F4F2]" />
                  </div>
                ))}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] text-dark/50 flex items-center gap-1.5"><span className="w-4 h-4 rounded bg-accent text-white flex items-center justify-center"><Check size={10} /></span> Send reminder</span>
                  <span className="h-7 px-4 rounded-full bg-dark text-white text-[10px] flex items-center">Save</span>
                </div>
              </div>
            </div>
            <h3 className="mt-6 text-[17px] font-medium text-dark">Simple by Design</h3>
            <p className="mt-1.5 text-[13px] fa-muted max-w-[460px]">Made for owners and staff, not engineers. If your team can use WhatsApp, they can use our software.</p>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

const FeatureCard: React.FC<{ f: { icon: React.ElementType; title: string; body: string } }> = ({ f }) => (
  <div className="fa-card p-5">
    <span className="fa-icon-tile !w-9 !h-9 !rounded-[10px]"><f.icon size={15} /></span>
    <h3 className="mt-4 text-[15px] font-medium text-dark">{f.title}</h3>
    <p className="mt-1 text-[12.5px] leading-relaxed fa-muted">{f.body}</p>
  </div>
);

const Features = () => (
  <section className="fa-section !pt-8">
    <div className="fa-container">
      <SectionHeader pill="Features" title="Everything in One Place" align="center" className="mb-14" />
      <div className="relative grid lg:grid-cols-[1fr_160px_1fr] gap-4 lg:gap-8 items-center">
        <div className="space-y-4">{features.left.map((f, i) => <Reveal key={f.title} delay={i * 0.06}><FeatureCard f={f} /></Reveal>)}</div>
        <Reveal className="relative hidden lg:flex items-center justify-center h-full">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 160 100" preserveAspectRatio="none" aria-hidden>
            {[16.6, 50, 83.4].map((y) => (
              <g key={y} stroke="#0E0E0E" strokeOpacity="0.15" strokeDasharray="2 3" fill="none">
                <path d={`M0 ${y} C 40 ${y}, 50 50, 80 50`} vectorEffect="non-scaling-stroke" />
                <path d={`M160 ${y} C 120 ${y}, 110 50, 80 50`} vectorEffect="non-scaling-stroke" />
              </g>
            ))}
          </svg>
          <span className="relative w-24 h-24 rounded-[28px] bg-accent flex flex-col items-center justify-center gap-1 shadow-[0_24px_48px_-16px_rgba(255,77,31,0.8)] ring-8 ring-white">
            <img src="/icon-128.png" alt="" className="w-10 h-10 object-contain" />
            <span className="text-[10px] font-semibold text-white tracking-wide">4ARKS</span>
          </span>
        </Reveal>
        <div className="space-y-4">{features.right.map((f, i) => <Reveal key={f.title} delay={i * 0.06}><FeatureCard f={f} /></Reveal>)}</div>
      </div>
    </div>
  </section>
);

const Industries = () => (
  <section className="fa-section !pt-8">
    <div className="fa-container">
      <SectionHeader pill="Industries" title={<>Software for<br /><span className="fa-fade">Your Industry</span></>} align="center" className="mb-12" />
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {industries.map((ind, i) => (
          <Reveal key={ind.name} delay={(i % 3) * 0.05}>
            <Link to={ind.to} className="fa-card p-5 sm:p-6 h-full flex flex-col group">
              <span className="fa-icon-tile !w-10 !h-10 group-hover:!bg-accent transition-colors"><ind.icon size={17} /></span>
              <h3 className="mt-5 text-[16px] font-medium text-dark">{ind.name}</h3>
              <p className="mt-1 text-[12.5px] fa-muted">{ind.line}</p>
              <span className="mt-auto pt-4 text-[12px] text-dark/50 group-hover:text-accent flex items-center gap-1">Explore <ArrowUpRight size={12} /></span>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const Tools = () => {
  const spots = [
    { x: '6%', y: '16%', r: '-12deg' }, { x: '14%', y: '68%', r: '8deg' }, { x: '26%', y: '2%', r: '6deg' },
    { x: '82%', y: '12%', r: '10deg' }, { x: '88%', y: '56%', r: '-8deg' }, { x: '70%', y: '88%', r: '6deg' },
  ];
  return (
    <section className="fa-section">
      <div className="fa-container relative min-h-[380px] flex items-center justify-center">
        {tools.map((t, i) => (
          <span key={t} className="hidden md:flex absolute fa-float items-center h-11 px-4 rounded-2xl bg-white border border-dark/[0.06] text-[13px] font-medium text-dark shadow-[0_14px_30px_-14px_rgba(14,14,14,0.3)]" style={{ left: spots[i].x, top: spots[i].y, ['--r' as string]: spots[i].r, animationDelay: `${i * 0.4}s` }}>
            <span className={`w-1.5 h-1.5 rounded-full mr-2 ${i % 2 === 0 ? 'bg-accent' : 'bg-dark/30'}`} />{t}
          </span>
        ))}
        <div className="relative text-center max-w-[520px]">
          <SectionHeader pill="Tools" title={<>We Build With<br /><span className="fa-fade">Trusted AI Tools</span></>} align="center" lead="We design, build and run your software on proven AI models and cloud platforms—fast, secure and ready to grow with you." />
          <div className="md:hidden mt-6 flex flex-wrap justify-center gap-2">{tools.map((t) => <span key={t} className="fa-chip">{t}</span>)}</div>
          <Reveal delay={0.15} className="mt-8">
            <Link to="/demo" className="fa-btn fa-btn-dark fa-btn-sm">Get Started <ArrowRight size={13} /></Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

const DarkBlock = () => (
  <section className="fa-frame fa-dark-section fa-grain">
    <div className="absolute inset-x-0 top-0 h-[420px] pointer-events-none" style={{ background: 'radial-gradient(50% 100% at 50% 0%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 100%)' }} />
    <div className="relative z-[2] fa-container px-5 md:px-8 py-24 md:py-32 space-y-24 md:space-y-32">
      {/* In numbers */}
      <div className="grid lg:grid-cols-2 gap-12 items-end">
        <Reveal>
          <span className="fa-pill fa-pill-dark">In Numbers</span>
          <h2 className="fa-h2 mt-5 text-white">AI-Native<br />Software, Built<br /><span className="fa-fade-dark">for Real Work</span></h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-[15px] text-white/60 max-w-[400px] leading-relaxed">
            “We build every product around one question: what does the owner forget, miss or repeat every single day?”
          </p>
          <p className="mt-2 text-[12px] text-white/40">Founder, 4ARKS</p>
          <div className="mt-8 h-1 w-full rounded-full bg-white/10 overflow-hidden">
            <motion.div initial={{ width: 0 }} whileInView={{ width: '24%' }} viewport={{ once: true }} transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }} className="h-full bg-accent rounded-full" />
          </div>
          <p className="mt-5 text-[11px] tracking-[0.18em] text-white/45">OUR PRODUCTS</p>
          <p className="font-display text-[110px] sm:text-[150px] leading-[0.9] tracking-[-0.07em]">0<span className="text-accent">3</span></p>
        </Reveal>
      </div>

      {/* Product list */}
      <div>
        <SectionHeader pill="Products" title={<>Built by 4ARKS<br /><span className="fa-fade-dark">in Bhopal</span></>} dark className="mb-10" />
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {productRows.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.04}>
              <Link to={r.to} className="grid grid-cols-[1fr_auto] md:grid-cols-[1fr_1fr_1.4fr_auto] gap-4 items-center py-5 group">
                <span className="font-display text-[18px] tracking-[-0.02em]">{r.name}</span>
                <span className="hidden md:block text-[13px] text-white/60">{r.category}</span>
                <span className="hidden md:block text-[13px] text-white/45">{r.line}</span>
                <span className="text-[13px] text-white/50 flex items-center gap-2 group-hover:text-accent transition-colors">/ 2026 <ArrowUpRight size={14} /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
      {/* Team and testimonials stay hidden until real names, photos and approved quotes exist (website plan, trust rules). */}
    </div>
  </section>
);

const Pricing = () => {
  const [yearly, setYearly] = useState(false);
  return (
    <section className="fa-section">
      <div className="fa-container">
        <Reveal>
          <Pill>Pricing Plans</Pill>
          <h2 className="fa-h2 mt-5 text-dark max-w-[760px]">
            From ready apps to custom<br />clear scope, fair pricing{' '}
            <button
              type="button"
              role="switch"
              aria-checked={yearly}
              aria-label="Show yearly app plans"
              onClick={() => setYearly((v) => !v)}
              className={`inline-flex align-middle mx-1 w-[64px] h-[34px] rounded-full relative transition-colors cursor-pointer ${yearly ? 'bg-accent' : 'bg-[#E4E4E2]'}`}
            >
              <span className={`absolute top-1 w-[26px] h-[26px] rounded-full bg-white shadow transition-all ${yearly ? 'left-[34px]' : 'left-1'}`} />
            </button>{' '}
            <span className="fa-fade">yearly.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid md:grid-cols-2 gap-4 max-w-[980px]">
          <Reveal>
            <div className="fa-card p-7 h-full flex flex-col">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[15px] font-medium text-dark">Apps Plan</p>
                  <p className="text-[12px] text-dark/45">For growing teams</p>
                </div>
                <Link to="/demo" className="fa-btn fa-btn-dark fa-btn-sm">Get Started</Link>
              </div>
              <p className="mt-8 font-display text-[34px] tracking-[-0.04em] leading-none text-dark">
                Price shared in demo
              </p>
              <p className="mt-2 text-[12px] text-dark/45">{yearly ? 'Yearly plans come with a discount.' : 'Setup fee + monthly plan, per product.'}</p>
              <p className="mt-6 text-[13px] fa-muted">Ready software for your industry, hosted by us, with setup and training included.</p>
              <ul className="mt-5 space-y-2.5">
                {['Free demo & setup', 'Hosted & maintained', 'WhatsApp alerts', 'Support & updates'].map((it) => (
                  <li key={it} className="flex items-start gap-2.5 text-[13px] text-dark/70"><Check size={14} className="text-accent mt-0.5 shrink-0" /> {it}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="fa-card-dark p-7 h-full flex flex-col">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[15px] font-medium">Custom Plan</p>
                  <p className="text-[12px] text-white/45">For established businesses</p>
                </div>
                <Link to="/demo?type=custom" className="fa-btn fa-btn-accent fa-btn-sm">Book a Call</Link>
              </div>
              <p className="mt-8 font-display text-[34px] tracking-[-0.04em] leading-none">Quote after a call</p>
              <p className="mt-2 text-[12px] text-white/45">Project fee + yearly care plan.</p>
              <p className="mt-6 text-[13px] text-white/60">Software built around your workflow, with full code ownership and a yearly care plan.</p>
              <ul className="mt-5 space-y-2.5">
                {['Everything in Apps', 'Workflow study & design', 'Full code ownership', 'Training & care plan'].map((it) => (
                  <li key={it} className="flex items-start gap-2.5 text-[13px] text-white/75"><Check size={14} className="text-accent mt-0.5 shrink-0" /> {it}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <Reveal className="mt-8">
          <Link to="/pricing" className="text-[13px] text-dark/55 hover:text-accent inline-flex items-center gap-1.5">See full pricing details <ArrowRight size={13} /></Link>
        </Reveal>
      </div>
    </section>
  );
};

const Home: React.FC = () => (
  <div className="overflow-x-hidden">
    <SEO
      fullTitle="4ARKS | AI Software for Indian Businesses, Bhopal"
      description="4ARKS builds AI software for Indian businesses: CRMs for coaching and real estate, rental software and custom apps. Book a free demo."
      faqs={faqs}
    />
    <Hero />
    <About />
    <Services />
    <Featured />
    <Process />
    <Benefits />
    <Features />
    <Industries />
    <Tools />
    <DarkBlock />
    <Pricing />
    <FAQSection items={faqs} title={<>Frequently Asked<br /><span className="fa-fade">Questions</span></>} pill="FAQs" />
    <ContactBlock />
  </div>
);

export default Home;
