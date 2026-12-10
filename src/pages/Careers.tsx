import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Rocket, Users, TrendingUp, MapPin, Award } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/site/PageHero'
import { Reveal, SectionHeader, FAQSection } from '../components/site/primitives'
import { ApplicationForm } from '../components/careers/ApplicationForm'
import { ApplicationsClosed, ApplyButton, Countdown, useApplicationsOpen } from '../components/careers/Deadline'
import { landing, roles } from '../data/careers'

const whyIcons = [Rocket, Users, TrendingUp, MapPin, Award]

export const ApplySection: React.FC<{ initialRole?: (typeof roles)[number]['key'] }> = ({ initialRole }) => {
  const [open, close] = useApplicationsOpen()
  return (
    <section id="apply" className="fa-section scroll-mt-24">
      <div className="fa-container max-w-[860px]">
        {open ? (
          <>
            <SectionHeader pill="Apply Now" title="Apply for an Internship" lead="One short form for all three roles." className="mb-8" />
            <Countdown className="mb-6" />
            <Reveal>
              <div className="fa-card p-6 sm:p-10">
                <ApplicationForm initialRole={initialRole} onClosed={close} />
              </div>
            </Reveal>
          </>
        ) : (
          <ApplicationsClosed />
        )}
      </div>
    </section>
  )
}

const RolesHeader: React.FC = () => {
  const [open] = useApplicationsOpen()
  return <SectionHeader pill={open ? 'Open Roles' : 'Roles'} title={open ? 'Open internships' : 'Internship roles'} className="mb-10" />
}

/** Countdown under the hero while applications are open. */
const DeadlineBanner: React.FC = () => {
  const [open] = useApplicationsOpen()
  if (!open) return null
  return (
    <section className="fa-section !pt-10 !pb-0">
      <div className="fa-container max-w-[860px]">
        <Countdown />
      </div>
    </section>
  )
}

const CareersPage: React.FC = () => (
  <div className="overflow-x-hidden">
    <SEO fullTitle={landing.seoTitle} description={landing.seoDescription} faqs={landing.faqs} />
    <PageHero
      pill="Careers · Internships"
      title="Remote Tech Internships"
      fade="at 4ARKS"
      lead={landing.lead}
      actions={
        <>
          <ApplyButton />
          <a href="#internships" className="fa-btn fa-btn-light">See open internships</a>
        </>
      }
    />

    <DeadlineBanner />

    <section className="fa-section !pt-16 !pb-10">
      <div className="fa-container max-w-[860px]">
        <Reveal>
          <p className="text-[17px] leading-[1.75] text-dark/75">{landing.intro}</p>
        </Reveal>
      </div>
    </section>

    {/* Open internships */}
    <section id="internships" className="fa-section !pt-10 scroll-mt-24">
      <div className="fa-container">
        <RolesHeader />
        <Reveal>
          <div className="fa-card overflow-hidden">
            <div className="hidden md:grid grid-cols-[1.6fr_1fr_1fr_auto] gap-4 px-7 py-4 text-[11px] uppercase tracking-[0.14em] text-dark/40 border-b border-dark/[0.06]">
              <span>Role</span><span>Type</span><span>Location</span><span className="w-24" />
            </div>
            {roles.map((r) => (
              <Link key={r.key} to={r.route} className="grid md:grid-cols-[1.6fr_1fr_1fr_auto] gap-1 md:gap-4 items-center px-7 py-5 border-b last:border-b-0 border-dark/[0.06] hover:bg-[#F7F7F6] transition-colors group">
                <span className="font-display text-[19px] tracking-[-0.02em] text-dark group-hover:text-accent">{r.title}</span>
                <span className="text-[14px] text-dark/60">Internship, full-time</span>
                <span className="text-[14px] text-dark/60">Remote, India</span>
                <span className="text-[13px] text-dark/60 group-hover:text-accent flex items-center gap-1 md:w-24 md:justify-end mt-2 md:mt-0">View role <ArrowUpRight size={13} /></span>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>

    {/* Why intern */}
    <section className="fa-section !pt-8">
      <div className="fa-container">
        <SectionHeader pill="Why 4ARKS" title="Why intern at 4ARKS" className="mb-10" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {landing.why.map((w, i) => {
            const Icon = whyIcons[i]
            return (
              <Reveal key={w.title} delay={i * 0.05}>
                <div className="fa-card p-6 h-full">
                  <span className={`fa-icon-tile !w-9 !h-9 !rounded-[10px] ${i === 2 ? 'fa-icon-tile-accent' : ''}`}><Icon size={15} /></span>
                  <h3 className="mt-5 text-[15px] font-medium text-dark">{w.title}</h3>
                  <p className="mt-1.5 text-[13px] fa-muted leading-relaxed">{w.body}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>

    {/* How we hire */}
    <section className="fa-frame fa-dark-section fa-grain">
      <div className="relative z-[2] fa-container px-5 md:px-8 py-20 md:py-24">
        <SectionHeader pill="Process" title="How we hire" dark className="mb-10" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {landing.hiring.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <div className="rounded-[22px] bg-white/[0.04] border border-white/[0.08] p-6 h-full">
                <span className="font-display text-[34px] leading-none tracking-[-0.05em]">0{i + 1}</span>
                <h3 className="mt-5 text-[15px] font-medium">{s.title}</h3>
                <p className="mt-1.5 text-[13px] text-white/55 leading-relaxed">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <FAQSection items={landing.faqs} title="Frequently asked questions" pill="FAQ" />
    <ApplySection />
  </div>
)

export default CareersPage
