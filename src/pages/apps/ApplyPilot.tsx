import React, { useState } from 'react';
import { ArrowRight, Check, Loader2, Search, FileText, Wand2, ListChecks, Sparkles } from 'lucide-react';
import SEO from '../../components/SEO';
import PageHero from '../../components/site/PageHero';
import { Reveal, SectionHeader, FAQList, Pill } from '../../components/site/primitives';
import { ArtPanel } from '../../components/site/visuals';
import { useMounted } from '../../lib/hydration';
import { SITE } from '../../data/site';

/**
 * Apply Pilot — for students and freshers, not businesses (website plan).
 * Student tone and its own beta sign-up instead of the business demo flow.
 * Feature list must match what the product does today (product owner to check).
 */
const features = [
  { icon: Search, title: 'Job matching', body: 'See jobs that fit your skills and goals, not every listing on the internet.' },
  { icon: Wand2, title: 'Auto form-fill', body: 'Your details filled into application forms for you — no typing the same thing 50 times.' },
  { icon: FileText, title: 'CV tailored per job', body: 'A version of your CV shaped for each role you apply to.' },
  { icon: ListChecks, title: 'Application tracker', body: 'Every application in one list, so you always know where you stand.' },
];

const faqs = [
  { q: 'Who is Apply Pilot for?', a: 'College students and freshers looking for internships and first jobs.' },
  { q: 'Is it free?', a: 'Apply Pilot is in beta. Join the beta list and we’ll message you with access details and pricing, if any.' },
  { q: 'Does it apply to jobs without asking me?', a: 'You stay in control of where you apply. Apply Pilot does the repetitive form-filling and tracking for you.' },
  { q: 'Is my data safe?', a: 'Your details are used only to help you apply, and you can ask us to delete them at any time.' },
];

const BetaForm: React.FC = () => {
  const mounted = useMounted();
  const [f, setF] = useState({ name: '', whatsapp: '', college: '', course: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [err, setErr] = useState('');
  const input = 'w-full bg-[#F7F7F6] text-dark border border-dark/[0.07] rounded-[14px] px-4 py-3.5 text-[15px] outline-none placeholder:text-dark/35 focus:bg-white focus:border-accent';

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (f.name.trim().length < 2 || !/^[+\d][\d\s-]{8,15}$/.test(f.whatsapp.trim()) || !f.college.trim()) {
      setErr('Please fill in your name, WhatsApp number and college.');
      return;
    }
    setErr('');
    setStatus('loading');
    try {
      const res = await fetch(import.meta.env.VITE_CONTACT_WEBHOOK || '', {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          formType: 'getstarted',
          leadType: 'applypilot-beta',
          contactName: f.name,
          whatsappNumber: f.whatsapp,
          industry: 'Student',
          businessName: f.college,
          role: f.course,
          services: ['Apply Pilot'],
          preferredContact: 'WhatsApp',
        }),
      });
      const data = await res.json();
      setStatus(res.ok && data.result === 'success' ? 'done' : 'error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'done') {
    return (
      <div role="status" className="rounded-2xl bg-[#F4F4F2] p-8 text-center">
        <div className="mx-auto w-11 h-11 rounded-full bg-accent text-white flex items-center justify-center"><Check size={20} /></div>
        <p className="mt-4 font-medium text-dark">You’re on the list! We’ll message you on WhatsApp when your access is ready.</p>
      </div>
    );
  }

  return (
    <form method="post" onSubmit={submit} noValidate className="space-y-3">
      <input className={input} placeholder="Your name *" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" aria-label="Your name" />
      <input className={input} placeholder="WhatsApp number *" value={f.whatsapp} onChange={(e) => setF({ ...f, whatsapp: e.target.value })} inputMode="tel" autoComplete="tel" aria-label="WhatsApp number" />
      <input className={input} placeholder="College *" value={f.college} onChange={(e) => setF({ ...f, college: e.target.value })} aria-label="College" />
      <input className={input} placeholder="Course and year (e.g. B.Tech, 3rd year)" value={f.course} onChange={(e) => setF({ ...f, course: e.target.value })} aria-label="Course and year" />
      {err && <p role="alert" className="text-[13px] text-red-500">{err}</p>}
      {status === 'error' && <p role="alert" className="text-[13px] text-red-500">Couldn’t sign you up — try again, or message us on WhatsApp at {SITE.whatsappDisplay}.</p>}
      <button type="submit" disabled={!mounted || status === 'loading'} className="fa-btn fa-btn-accent w-full !h-12 disabled:opacity-60">
        {status === 'loading' ? <Loader2 size={16} className="animate-spin" /> : <>Join the beta <ArrowRight size={15} /></>}
      </button>
    </form>
  );
};

const ApplyPilot: React.FC = () => (
  <div className="overflow-x-hidden">
    <SEO
      title="Apply Pilot – Apply to More Jobs in Less Time"
      description="Apply Pilot helps college students and freshers apply to more right-fit jobs in less time: job matching, auto form-fill, a CV tailored per job and an application tracker. Beta."
      faqs={faqs}
      jsonLd={[{ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Apply Pilot', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', description: 'Job application assistant for college students and freshers.', url: `${SITE.url}/apps/apply-pilot`, publisher: { '@type': 'Organization', name: SITE.name } }]}
    />
    <PageHero
      pill="Apply Pilot · Beta · For students"
      title="Less Form-Filling."
      fade="More Interviews."
      lead="Your job hunt, on autopilot. Apply Pilot finds right-fit jobs, fills the forms and tailors your CV — so you spend time preparing, not typing."
      actions={<a href="#join" className="fa-btn fa-btn-dark">Join the beta <ArrowRight size={15} /></a>}
    />

    <section className="fa-section !pt-16">
      <div className="fa-container">
        <Reveal>
          <div className="fa-card p-7 md:p-10 grid md:grid-cols-[240px_1fr] gap-6">
            <h2 className="font-display text-[26px] tracking-[-0.03em] text-dark">What is Apply Pilot?</h2>
            <p className="text-[16px] leading-relaxed text-dark/70">
              Apply Pilot is a job-application assistant for college students and freshers. It matches you with jobs that fit, fills in
              application forms for you, tailors your CV for each role, and keeps every application in one tracker — so you can apply to
              more right-fit jobs in less time.
            </p>
          </div>
        </Reveal>
      </div>
    </section>

    <section className="fa-section !pt-0">
      <div className="fa-container">
        <SectionHeader pill="How It Helps" title={<>Apply Smarter,<br /><span className="fa-fade">Not Harder</span></>} className="mb-12" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06}>
              <div className="fa-card p-7 h-full">
                <span className={`fa-icon-tile ${i === 0 ? 'fa-icon-tile-accent' : ''}`}><f.icon size={17} /></span>
                <h3 className="mt-6 text-[17px] font-medium text-dark">{f.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed fa-muted">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section id="join" className="px-3 md:px-4 py-6 scroll-mt-24">
      <div className="fa-frame !m-0">
        <ArtPanel tone="ember" className="p-6 sm:p-10 md:p-14">
          <div className="grid lg:grid-cols-[1fr_minmax(0,440px)] gap-10 items-center">
            <Reveal>
              <Pill className="bg-white/70">Beta</Pill>
              <h2 className="fa-h2 text-dark mt-5">Get Early Access<br /><span className="fa-fade">to Apply Pilot</span></h2>
              <ul className="mt-6 space-y-2.5">
                {['Built for students and freshers', 'Early access while in beta', 'We’ll message you on WhatsApp'].map((t) => (
                  <li key={t} className="flex items-center gap-2.5 text-[14px] text-dark/75"><Sparkles size={14} className="text-accent" /> {t}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="fa-card p-6 sm:p-8"><BetaForm /></div>
            </Reveal>
          </div>
        </ArtPanel>
      </div>
    </section>

    <section className="fa-section">
      <div className="fa-container max-w-[760px]">
        <SectionHeader pill="FAQ" title={<>Questions About<br /><span className="fa-fade">Apply Pilot</span></>} align="center" className="mb-12" />
        <FAQList items={faqs} />
      </div>
    </section>
  </div>
);

export default ApplyPilot;
