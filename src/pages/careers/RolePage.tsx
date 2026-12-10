import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowLeft, Check, ArrowUpRight } from 'lucide-react'
import SEO from '../../components/SEO'
import PageHero from '../../components/site/PageHero'
import { Reveal } from '../../components/site/primitives'
import { ApplySection } from '../Careers'
import { ApplyButton, useApplicationsOpen } from '../../components/careers/Deadline'
import { getRole, roles, internship, internshipDetails, aboutCompany, isApplicationsOpen, type RoleKey } from '../../data/careers'
import { SITE } from '../../data/site'

const H2: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="font-display text-[26px] tracking-[-0.03em] text-dark">{children}</h2>
)

const HowToApply: React.FC<{ text: string }> = ({ text }) => {
  const [open] = useApplicationsOpen()
  return (
    <>
      <H2>{open ? 'How to apply' : 'Applications closed'}</H2>
      <p className="mt-3 text-[16px] leading-relaxed text-dark/75">
        {open ? text : 'Applications for this batch closed on 11 December 2026. Every applicant will get an email update. Round 2 is a task submission and Round 3 is an online or offline interview.'}
      </p>
      <ApplyButton className="mt-5" />
    </>
  )
}

/**
 * One page per internship (careers spec): Google for Jobs only reads JobPosting
 * markup on a page that describes a single job. The markup is dropped when
 * applications are closed, since expired jobs must not stay marked up.
 */
const RolePage: React.FC<{ id: RoleKey }> = ({ id }) => {
  const r = getRole(id)
  const others = roles.filter((o) => o.key !== id)

  const jobPosting = {
    '@context': 'https://schema.org/',
    '@type': 'JobPosting',
    title: r.title,
    description: r.schemaDescription,
    identifier: { '@type': 'PropertyValue', name: '4ARKS', value: r.identifier },
    datePosted: internship.datePosted,
    validThrough: internship.validThrough,
    employmentType: ['INTERN', 'FULL_TIME'],
    hiringOrganization: { '@type': 'Organization', name: '4ARKS', sameAs: SITE.url, logo: `${SITE.url}/logo-dark.png` },
    jobLocationType: 'TELECOMMUTE',
    applicantLocationRequirements: { '@type': 'Country', name: 'India' },
    directApply: true, // the application form is on this page
  }

  return (
    <div className="overflow-x-hidden">
      <SEO title={r.seoTitle} description={r.seoDescription} jsonLd={isApplicationsOpen() ? [jobPosting] : []} />
      <PageHero
        pill="Internship · 100% remote"
        title={r.title}
        lead="Internship · Full-time · 100% remote (anywhere in India)"
        actions={
          <>
            <ApplyButton />
            <Link to="/careers" className="fa-btn fa-btn-light"><ArrowLeft size={14} /> All internships</Link>
          </>
        }
      />

      <article className="fa-section !pt-16">
        <div className="fa-container max-w-[860px] space-y-12">
          <Reveal>
            <p className="text-[17px] leading-[1.75] text-dark/75">{r.intro}</p>
          </Reveal>

          <Reveal>
            <H2>About 4ARKS</H2>
            <p className="mt-3 text-[16px] leading-relaxed text-dark/70">
              {aboutCompany} We are a small, fast-moving team, and we hire only skilled people who can take ownership of real work.
            </p>
          </Reveal>

          <Reveal>
            <H2>What you will do</H2>
            <ul className="mt-4 space-y-2.5">
              {r.tasks.map((t) => (
                <li key={t} className="flex gap-3 text-[16px] leading-relaxed text-dark/75"><span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />{t}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <H2>Skills we are looking for</H2>
            <ul className="mt-4 space-y-2.5">
              {r.skills.map((t) => (
                <li key={t} className="flex gap-3 text-[16px] leading-relaxed text-dark/75"><Check size={16} className="text-accent mt-1 shrink-0" />{t}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <H2>What you will achieve in 2 months</H2>
            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              {r.outcomes.map((o, i) => (
                <div key={o} className="fa-card p-5">
                  <span className="font-display text-[28px] leading-none tracking-[-0.05em] text-accent">0{i + 1}</span>
                  <p className="mt-3 text-[15px] text-dark/75">{o}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <H2>Internship details</H2>
            <dl className="mt-4 fa-card divide-y divide-dark/[0.06]">
              {internshipDetails.map(([k, v]) => (
                <div key={k} className="grid sm:grid-cols-[160px_1fr] gap-1 sm:gap-4 px-6 py-4">
                  <dt className="text-[13px] font-medium text-dark">{k}</dt>
                  <dd className="text-[14px] text-dark/70">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal>
            <HowToApply text={r.howToApply} />
          </Reveal>

          <Reveal>
            <p className="text-[13px] text-dark/50 mb-3">Related internships</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {others.map((o) => (
                <Link key={o.key} to={o.route} className="fa-card p-5 flex items-center justify-between gap-3 group">
                  <span className="text-[15px] font-medium text-dark group-hover:text-accent">{o.title}</span>
                  <ArrowUpRight size={15} className="text-dark/40 group-hover:text-accent shrink-0" />
                </Link>
              ))}
            </div>
            <Link to="/careers" className="mt-4 inline-flex items-center gap-1.5 text-[13px] text-dark/60 hover:text-accent">
              <ArrowLeft size={13} /> All internships at 4ARKS
            </Link>
          </Reveal>
        </div>
      </article>

      <ApplySection initialRole={id} />
    </div>
  )
}

export default RolePage
