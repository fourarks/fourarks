import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, Target, Zap, Hourglass, Bell, FileText, ListChecks } from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/site/PageHero';
import ContactBlock from '../components/site/ContactBlock';
import { Reveal, Pill, SectionHeader } from '../components/site/primitives';
import { ArtPanel, Globe } from '../components/site/visuals';
import { SITE } from '../data/site';

// Website plan: keep 4 of the previous 6 values.
const values = [
  { icon: Eye, title: 'Radical Transparency', body: 'You see what we build and why. Clear scope, clear pricing, no black boxes.' },
  { icon: Target, title: 'Outcomes Before Outputs', body: 'We measure success by what changes for your business — leads followed up, bookings tracked, hours saved.' },
  { icon: Zap, title: 'Speed Without Compromise', body: 'We ship working software in weeks, with weekly demos so you see progress as it happens.' },
  { icon: Hourglass, title: 'Long-Term Thinking', body: 'Every technical decision is made to age well — stable, well-documented technology your team can rely on.' },
];

const aiNative = [
  { icon: Bell, title: 'Follow-ups that send themselves', body: 'Reminders and WhatsApp messages go out on time without anyone remembering.' },
  { icon: FileText, title: 'Summaries, not paperwork', body: 'Calls, days and pipelines are summarised so owners see what matters.' },
  { icon: ListChecks, title: 'Built in, not bolted on', body: 'AI does the repetitive work inside the software — not as a chatbot added on top.' },
];

const AboutPage: React.FC = () => (
  <div className="overflow-x-hidden">
    <SEO title="About 4ARKS – AI Software Company in Bhopal" description="4ARKS is an AI-native software company started in Bhopal in January 2026, building ready-made apps and custom software for Indian businesses." />
    <PageHero
      pill="About 4ARKS"
      title="AI-Native Software,"
      fade="Made in Bhopal."
      lead="4ARKS builds AI-native software that runs the daily work of Indian businesses — ready to use, or built around you."
      actions={<Link to="/demo" className="fa-btn fa-btn-dark">Book a free demo <ArrowRight size={15} /></Link>}
    />

    {/* Story */}
    <section className="fa-section">
      <div className="fa-container grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16">
        <div>
          <SectionHeader pill="Our Story" title="Started in Bhopal," fade="January 2026." />
          <Reveal delay={0.1} className="mt-10">
            <div className="fa-card-dark relative overflow-hidden p-7 min-h-[240px] flex flex-col justify-between">
              <Globe className="absolute -right-24 -bottom-24 w-[380px] opacity-80" />
              <span className="relative fa-chip fa-chip-dark w-fit"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Available across India</span>
              <p className="relative mt-10 font-display text-[28px] leading-tight tracking-[-0.03em]">Based in <span className="text-accent">{SITE.city}</span>, India</p>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.05} className="space-y-5 text-[16px] leading-[1.75] text-dark/65 lg:pt-14">
          <p>
            4ARKS started in Bhopal in January 2026 with a simple observation: most growing businesses still run on registers,
            spreadsheets and memory. Enquiries get lost, follow-ups are forgotten and owners spend their evenings chasing updates.
          </p>
          <p>
            The AI and engineering tools that large companies use are now available to any team that knows how to use them. We
            build with them — <span className="text-dark">ready-made apps</span> for industries like coaching, real estate and
            rentals, and <span className="text-dark">custom software</span> for businesses whose process needs its own system.
          </p>
          <p>
            Our goal is simple: less busywork, more business. Software your team actually uses every day, set up and supported
            by people who understand how Indian businesses work.
          </p>
        </Reveal>
      </div>
    </section>

    {/* Mission + AI-native */}
    <section className="fa-section !pt-0">
      <div className="fa-container grid md:grid-cols-2 gap-4">
        <Reveal>
          <div className="fa-card p-3 h-full">
            <ArtPanel tone="ember" className="rounded-[18px] h-full min-h-[300px] p-7">
              <div className="h-full flex flex-col">
                <Pill className="bg-white/70 w-fit">Mission</Pill>
                <p className="mt-auto pt-16 font-display text-[26px] sm:text-[30px] leading-[1.15] tracking-[-0.03em] text-dark">
                  Give every growing Indian business software that removes busywork — ready to use, or built around how it works.
                </p>
              </div>
            </ArtPanel>
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="fa-card-dark h-full p-8 md:p-10">
            <span className="fa-pill fa-pill-dark">What AI-native means for us</span>
            <div className="mt-8 space-y-6">
              {aiNative.map((a) => (
                <div key={a.title} className="flex gap-4">
                  <span className="fa-icon-tile fa-icon-tile-accent !w-9 !h-9 !rounded-[10px] shrink-0"><a.icon size={15} /></span>
                  <div>
                    <p className="text-[15px] font-medium">{a.title}</p>
                    <p className="text-[13px] text-white/55 mt-0.5">{a.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>

    {/* Values */}
    <section className="fa-section !pt-8">
      <div className="fa-container">
        <SectionHeader pill="Values" title="How We Think." fade="How We Build." align="center" className="mb-12" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.06}>
              <div className="fa-card p-7 h-full">
                <span className={`fa-icon-tile ${i === 0 ? 'fa-icon-tile-accent' : ''}`}><v.icon size={17} /></span>
                <h3 className="mt-6 text-[17px] font-medium text-dark">{v.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed fa-muted">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        {/* Team photo goes here once available (website plan). */}
      </div>
    </section>

    <ContactBlock title={<>Let’s Talk About<br />Your Business</>} />
  </div>
);

export default AboutPage;
