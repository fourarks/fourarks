import React, { useState } from 'react'
import { Loader2, ArrowRight, Check, Upload, FileText, X } from 'lucide-react'
import {
  roles, getRole, type RoleKey, STATUS_OPTIONS, GRAD_YEARS, SKILL_OPTIONS, SOURCE_OPTIONS, THANK_YOU, internship, isApplicationsOpen,
} from '../../data/careers'
import { SITE } from '../../data/site'
import { useMounted } from '../../lib/hydration'

/**
 * Internship application — one form for all three roles (careers spec, "Application form fields").
 * Sends formType 'careers' to the existing webhook. The resume travels as base64 in
 * `resumeBase64`; the Google Apps Script must save it to Drive (see docs/careers-apps-script.gs).
 * Legacy column names (dob, gender, experience, …) are still sent so the sheet stays aligned.
 */
const MAX_FILE = 5 * 1024 * 1024
const MAX_WORDS = 150

type Form = {
  fullName: string; email: string; phone: string; cityState: string; linkedin: string
  role: RoleKey | ''; college: string; degree: string; status: string; gradYear: string
  github: string; portfolio: string; skills: string[]; project: string
  fullTime: '' | 'Yes' | 'No'; commitments: string; source: string; ack: boolean
}

const empty = (role?: RoleKey): Form => ({
  fullName: '', email: '', phone: '', cityState: '', linkedin: '',
  role: role || '', college: '', degree: '', status: '', gradYear: '',
  github: '', portfolio: '', skills: [], project: '',
  fullTime: '', commitments: '', source: '', ack: false,
})

const words = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0)
const isUrl = (s: string) => /^https?:\/\/\S+\.\S+/.test(s.trim())

const input =
  'w-full bg-[#F7F7F6] text-dark border rounded-[14px] px-4 py-3.5 text-[15px] outline-none transition-all placeholder:text-dark/35 focus:bg-white focus:border-accent focus:ring-4 focus:ring-accent/10'

const Field: React.FC<{ label: string; required?: boolean; error?: string; hint?: string; children: React.ReactNode; as?: 'label' | 'div' }> = ({ label, required, error, hint, children, as = 'label' }) => {
  const Tag = as
  return (
    <Tag className="block">
      <span className="block text-[13px] font-medium text-dark/75 mb-1.5">
        {label} {required && <span className="text-accent">*</span>}
      </span>
      {children}
      {hint && !error && <span className="block text-[12px] text-dark/45 mt-1">{hint}</span>}
      {error && <span role="alert" className="block text-[12px] text-red-500 mt-1">{error}</span>}
    </Tag>
  )
}

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <fieldset className="space-y-4">
    <legend className="font-display text-[18px] font-medium tracking-[-0.02em] text-dark border-b border-dark/[0.06] pb-2 mb-2 w-full">{title}</legend>
    {children}
  </fieldset>
)

const toBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(String(r.result).split(',')[1] || '')
    r.onerror = () => reject(r.error)
    r.readAsDataURL(file)
  })

export function ApplicationForm({ initialRole, onClosed }: { initialRole?: RoleKey; onClosed?: () => void }) {
  const mounted = useMounted()
  const [f, setF] = useState<Form>(() => empty(initialRole))
  const [resume, setResume] = useState<File | null>(null)
  const [errors, setErrors] = useState<Partial<Record<keyof Form | 'resume', string>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')

  const role = f.role ? getRole(f.role) : null
  const needGithub = role ? role.needs.github : false
  const needPortfolio = role ? role.needs.portfolio : false

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setF((p) => ({ ...p, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }
  const border = (k: keyof Form | 'resume') => (errors[k] ? 'border-red-400' : 'border-dark/[0.07]')

  const pickResume = (file: File | undefined) => {
    if (!file) return
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setResume(null)
      setErrors((e) => ({ ...e, resume: 'Please upload your resume as a PDF.' }))
      return
    }
    if (file.size > MAX_FILE) {
      setResume(null)
      setErrors((e) => ({ ...e, resume: 'Your resume must be 5 MB or smaller.' }))
      return
    }
    setResume(file)
    setErrors((e) => ({ ...e, resume: undefined }))
  }

  const validate = () => {
    const e: typeof errors = {}
    if (f.fullName.trim().length < 2) e.fullName = 'Please enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Please enter a valid email address.'
    if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, ''))) e.phone = 'Please enter a valid 10-digit mobile number.'
    if (f.cityState.trim().length < 2) e.cityState = 'Please enter your city and state.'
    if (f.linkedin.trim() && !isUrl(f.linkedin)) e.linkedin = 'Please enter a full link starting with https://'
    if (!f.role) e.role = 'Please choose the role you are applying for.'
    if (f.college.trim().length < 2) e.college = 'Please enter your college or university.'
    if (f.degree.trim().length < 2) e.degree = 'Please enter your degree and branch.'
    if (!f.status) e.status = 'Please choose your current status.'
    if (!f.gradYear) e.gradYear = 'Please choose your graduation year.'
    if (!resume) e.resume = 'Please upload your resume (PDF, max 5 MB).'
    if (needGithub && !isUrl(f.github)) e.github = 'Please add your GitHub profile link.'
    else if (f.github.trim() && !isUrl(f.github)) e.github = 'Please enter a full link starting with https://'
    if (needPortfolio && !isUrl(f.portfolio)) e.portfolio = 'Please add your portfolio link — it is required for this role.'
    else if (f.portfolio.trim() && !isUrl(f.portfolio)) e.portfolio = 'Please enter a full link starting with https://'
    if (f.skills.length === 0) e.skills = 'Please pick at least one skill.'
    if (!f.project.trim()) e.project = 'Please link one project you built and tell us what you did.'
    else if (!/https?:\/\/\S+/.test(f.project)) e.project = 'Please include a link to the project.'
    else if (words(f.project) > MAX_WORDS) e.project = `Please keep this to ${MAX_WORDS} words.`
    if (!f.fullTime) e.fullTime = 'Please answer this question.'
    if (!f.source) e.source = 'Please tell us how you heard about this internship.'
    if (!f.ack) e.ack = 'Please confirm to continue.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!isApplicationsOpen()) return onClosed?.() // the deadline passed while the page was open
    if (f.fullTime === 'No') return
    if (!validate()) {
      requestAnimationFrame(() => document.querySelector('#apply [role=alert]')?.closest('label,div,fieldset')?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
      return
    }
    setStatus('sending')
    try {
      const resumeBase64 = await toBase64(resume!)
      const phone = `+91 ${f.phone.replace(/\D/g, '')}`
      const res = await fetch(import.meta.env.VITE_CONTACT_WEBHOOK || '', {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          formType: 'careers',
          fullName: f.fullName.trim(),
          email: f.email.trim(),
          countryCode: '+91',
          phone,
          city: f.cityState.trim(),
          cityState: f.cityState.trim(),
          linkedin: f.linkedin.trim() || 'Not provided',
          role: role!.title,
          roleId: role!.identifier,
          college: f.college.trim(),
          degree: f.degree.trim(),
          currentStatus: f.status,
          graduationYear: f.gradYear,
          github: f.github.trim() || 'Not provided',
          portfolio: f.portfolio.trim() || 'Not provided',
          skills: f.skills.join(', '),
          project: f.project.trim(),
          coverLetter: f.project.trim(),
          fullTimeAvailable: f.fullTime,
          commitments: f.commitments.trim() || 'None',
          source: f.source,
          stipendAndNoFeeAcknowledged: 'Yes',
          resumeName: resume!.name,
          resumeMimeType: 'application/pdf',
          resumeBase64,
          // legacy columns
          dob: 'Not collected', gender: 'Not collected', country: 'India', state: 'See cityState',
          experience: f.status, currentRole: f.degree.trim(),
        }),
      })
      const json = await res.json()
      if (res.ok && json.result === 'success') {
        setStatus('done')
        document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div role="status" className="rounded-2xl bg-[#F4F4F2] p-8 text-center">
        <div className="mx-auto w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center"><Check size={22} /></div>
        <p className="mt-4 text-[16px] font-medium text-dark max-w-[460px] mx-auto">{THANK_YOU}</p>
      </div>
    )
  }

  const rejectNo = f.fullTime === 'No'

  return (
    <form method="post" onSubmit={submit} noValidate className="space-y-9">
      <Section title="Basic details">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Full name" required error={errors.fullName}>
            <input className={`${input} ${border('fullName')}`} value={f.fullName} onChange={(e) => set('fullName', e.target.value)} autoComplete="name" />
          </Field>
          <Field label="Email address" required error={errors.email}>
            <input type="email" className={`${input} ${border('email')}`} value={f.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" />
          </Field>
          <Field label="Phone number (WhatsApp)" required error={errors.phone}>
            <div className={`flex items-center rounded-[14px] border bg-[#F7F7F6] focus-within:bg-white focus-within:border-accent ${border('phone')}`}>
              <span className="pl-4 pr-2 text-[15px] text-dark/60">+91</span>
              <input
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={10}
                placeholder="10-digit number"
                className="flex-1 min-w-0 bg-transparent py-3.5 pr-4 text-[15px] outline-none placeholder:text-dark/35"
                value={f.phone}
                onChange={(e) => set('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
              />
            </div>
          </Field>
          <Field label="City and state" required error={errors.cityState}>
            <input className={`${input} ${border('cityState')}`} value={f.cityState} onChange={(e) => set('cityState', e.target.value)} placeholder="e.g. Bhopal, Madhya Pradesh" autoComplete="address-level2" />
          </Field>
        </div>
        <Field label="LinkedIn profile" error={errors.linkedin}>
          <input inputMode="url" className={`${input} ${border('linkedin')}`} value={f.linkedin} onChange={(e) => set('linkedin', e.target.value)} placeholder="https://linkedin.com/in/…" />
        </Field>
      </Section>

      <Section title="Role and education">
        <Field label="Role you are applying for" required error={errors.role}>
          <select className={`${input} ${border('role')} cursor-pointer`} value={f.role} onChange={(e) => set('role', e.target.value as RoleKey)}>
            <option value="" disabled>Choose a role</option>
            {roles.map((r) => <option key={r.key} value={r.key}>{r.title}</option>)}
          </select>
        </Field>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="College or university" required error={errors.college}>
            <input className={`${input} ${border('college')}`} value={f.college} onChange={(e) => set('college', e.target.value)} />
          </Field>
          <Field label="Degree and branch" required error={errors.degree}>
            <input className={`${input} ${border('degree')}`} value={f.degree} onChange={(e) => set('degree', e.target.value)} placeholder="Example: B.Tech CSE" />
          </Field>
          <Field label="Current status" required error={errors.status}>
            <select className={`${input} ${border('status')} cursor-pointer`} value={f.status} onChange={(e) => set('status', e.target.value)}>
              <option value="" disabled>Choose one</option>
              {STATUS_OPTIONS.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
          <Field label="Graduation year" required error={errors.gradYear}>
            <select className={`${input} ${border('gradYear')} cursor-pointer`} value={f.gradYear} onChange={(e) => set('gradYear', e.target.value)}>
              <option value="" disabled>Choose a year</option>
              {GRAD_YEARS.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
        </div>
      </Section>

      <Section title="Skills and work">
        <Field as="div" label="Resume" required error={errors.resume} hint="PDF only, max 5 MB.">
          <label className={`flex items-center gap-3 rounded-[14px] border border-dashed px-4 py-4 cursor-pointer bg-[#F7F7F6] hover:bg-white ${errors.resume ? 'border-red-400' : 'border-dark/15'}`}>
            {resume ? <FileText size={18} className="text-accent shrink-0" /> : <Upload size={18} className="text-dark/50 shrink-0" />}
            <span className="flex-1 min-w-0 text-[14px] text-dark/70 truncate">{resume ? resume.name : 'Choose your resume (PDF)'}</span>
            {resume && (
              <button type="button" aria-label="Remove resume" onClick={(e) => { e.preventDefault(); setResume(null) }} className="text-dark/40 hover:text-dark cursor-pointer"><X size={16} /></button>
            )}
            <input type="file" accept="application/pdf,.pdf" className="sr-only" onChange={(e) => { pickResume(e.target.files?.[0]); e.target.value = '' }} />
          </label>
        </Field>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="GitHub profile" required={needGithub} error={errors.github} hint={role ? (needGithub ? `Required for ${role.short}.` : 'Optional for this role.') : 'Required for Full Stack and AI/ML.'}>
            <input inputMode="url" className={`${input} ${border('github')}`} value={f.github} onChange={(e) => set('github', e.target.value)} placeholder="https://github.com/…" />
          </Field>
          <Field label="Portfolio link (Behance, Dribbble, Figma or website)" required={needPortfolio} error={errors.portfolio} hint={role ? (needPortfolio ? `Required for ${role.short}.` : 'Optional for this role.') : 'Required for UI/UX.'}>
            <input inputMode="url" className={`${input} ${border('portfolio')}`} value={f.portfolio} onChange={(e) => set('portfolio', e.target.value)} placeholder="https://" />
          </Field>
        </div>
        <Field as="div" label="Skills you are comfortable with" required error={errors.skills}>
          <div className="flex flex-wrap gap-2">
            {SKILL_OPTIONS.map((s) => {
              const on = f.skills.includes(s)
              return (
                <label key={s} className={`inline-flex items-center gap-2 h-9 px-3.5 rounded-full border text-[13px] cursor-pointer transition-colors ${on ? 'bg-dark text-white border-dark' : 'bg-white text-dark/70 border-dark/10 hover:border-dark/30'}`}>
                  <input type="checkbox" className="sr-only" checked={on} onChange={() => set('skills', on ? f.skills.filter((x) => x !== s) : [...f.skills, s])} />
                  {on && <Check size={12} />} {s}
                </label>
              )
            })}
          </div>
        </Field>
        <Field label="Link one project you built yourself, and tell us what you did in it" required error={errors.project} hint="This is the main screening question. Include the project link.">
          <textarea rows={5} className={`${input} ${border('project')} resize-none`} value={f.project} onChange={(e) => set('project', e.target.value)} placeholder="https://… — what it does, and what you built yourself." />
          <span className={`block text-right text-[11px] mt-1 ${words(f.project) > MAX_WORDS ? 'text-red-500' : 'text-dark/40'}`}>{words(f.project)} / {MAX_WORDS} words</span>
        </Field>
      </Section>

      <Section title="Availability">
        <Field as="div" label="Can you work full-time (6–8 hours a day) for the full 2-month internship?" required error={errors.fullTime}>
          <div className="flex gap-2">
            {(['Yes', 'No'] as const).map((v) => (
              <label key={v} className={`inline-flex items-center justify-center h-10 px-6 rounded-full border text-[14px] cursor-pointer ${f.fullTime === v ? 'bg-dark text-white border-dark' : 'bg-white text-dark/70 border-dark/10'}`}>
                <input type="radio" name="fullTime" className="sr-only" checked={f.fullTime === v} onChange={() => set('fullTime', v)} /> {v}
              </label>
            ))}
          </div>
          {rejectNo && (
            <p role="alert" className="mt-3 rounded-xl bg-accent/10 text-accent text-[13px] px-4 py-3">
              This internship needs full-time availability for the full 2 months, so we can’t take your application this time. Keep an eye on this page for future openings.
            </p>
          )}
        </Field>
        <Field label="Do you have exams or other commitments during the internship?" error={errors.commitments}>
          <textarea rows={2} className={`${input} border-dark/[0.07] resize-none`} value={f.commitments} onChange={(e) => set('commitments', e.target.value)} />
        </Field>
        <Field label="How did you hear about this internship?" required error={errors.source}>
          <select className={`${input} ${border('source')} cursor-pointer`} value={f.source} onChange={(e) => set('source', e.target.value)}>
            <option value="" disabled>Choose one</option>
            {SOURCE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </Field>
        <label className="flex items-start gap-3 cursor-pointer">
          <input type="checkbox" checked={f.ack} onChange={(e) => set('ack', e.target.checked)} className="mt-1 w-4 h-4 accent-[#FF4D1F]" />
          <span className="text-[13.5px] text-dark/70 leading-relaxed">
            I understand that the first 2 months have a performance-based stipend and that 4ARKS charges no fee. <span className="text-accent">*</span>
          </span>
        </label>
        {errors.ack && <p role="alert" className="text-[12px] text-red-500 -mt-2">{errors.ack}</p>}
      </Section>

      {status === 'error' && (
        <p role="alert" className="text-[13px] text-red-600">
          Couldn’t send your application. Please try again, or email {SITE.email}.
        </p>
      )}
      <button type="submit" disabled={!mounted || status === 'sending' || rejectNo} className="fa-btn fa-btn-dark w-full !h-12 disabled:opacity-50">
        {status === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <>Submit application <ArrowRight size={15} /></>}
      </button>
    </form>
  )
}
