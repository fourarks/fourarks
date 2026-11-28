import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Loader2, ArrowRight } from 'lucide-react'
import { careerSchema, ROLE_OPTIONS, EXPERIENCE_OPTIONS, type CareerFormData } from '../../schemas/careerSchema'
import { SITE } from '../../data/site'
import { useMounted } from '../../lib/hydration'

interface ApplicationFormProps {
  selectedRole: string
  onClearSelectedRole: () => void
}

const field =
  'w-full bg-[#F7F7F6] text-dark border rounded-[14px] px-4 py-3.5 text-[15px] outline-none transition-all placeholder:text-dark/35 focus:bg-white focus:border-accent focus:ring-4 focus:ring-accent/10'

const Field: React.FC<{ label: string; required?: boolean; error?: string; hint?: string; children: React.ReactNode }> = ({ label, required, error, hint, children }) => (
  <label className="block">
    <span className="block text-[13px] font-medium text-dark/70 mb-1.5">
      {label} {required && <span className="text-accent">*</span>}
    </span>
    {children}
    {hint && !error && <span className="block text-[12px] text-dark/45 mt-1">{hint}</span>}
    {error && <span role="alert" className="block text-[12px] text-red-500 mt-1">{error}</span>}
  </label>
)

/**
 * Short careers application (website plan). Sends the same field names the
 * Google Apps Script already stores; fields no longer asked are sent as "Not collected".
 */
export function ApplicationForm({ selectedRole, onClearSelectedRole }: ApplicationFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CareerFormData>({
    resolver: zodResolver(careerSchema),
    mode: 'onBlur',
    defaultValues: { fullName: '', email: '', phone: '', city: '', role: selectedRole || '', experience: '', link: '', note: '' } as Partial<CareerFormData>,
  })

  useEffect(() => {
    if (selectedRole) setValue('role', selectedRole, { shouldValidate: false })
  }, [selectedRole, setValue])

  const mounted = useMounted()
  const note = watch('note') || ''
  const border = (k: keyof CareerFormData) => (errors[k] ? 'border-red-400' : 'border-dark/[0.07]')

  const onSubmit = async (data: CareerFormData) => {
    try {
      const res = await fetch(import.meta.env.VITE_CONTACT_WEBHOOK || '', {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          formType: 'careers',
          fullName: data.fullName,
          email: data.email,
          countryCode: '',
          phone: data.phone,
          dob: 'Not collected',
          gender: 'Not collected',
          country: 'Not collected',
          state: 'Not collected',
          city: data.city,
          linkedin: data.link || 'Not provided',
          role: data.role,
          experience: data.experience,
          currentRole: 'Not collected',
          portfolio: data.link || 'Not provided',
          coverLetter: data.note,
          source: 'Website',
        }),
      })
      const json = await res.json()
      if (res.ok && json.result === 'success') {
        toast.success("Application sent! We'll get back to you within 48 hours.")
        reset()
        onClearSelectedRole()
        document.getElementById('application-form-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else {
        throw new Error('Submission failed')
      }
    } catch {
      toast.error(`Couldn’t send your application. Please try again or email ${SITE.email}.`, { duration: 6000 })
    }
  }

  return (
    <form method="post" onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Full name" required error={errors.fullName?.message}>
          <input {...register('fullName')} autoComplete="name" placeholder="Your full name" className={`${field} ${border('fullName')}`} />
        </Field>
        <Field label="Email" required error={errors.email?.message}>
          <input {...register('email')} type="email" autoComplete="email" placeholder="you@example.com" className={`${field} ${border('email')}`} />
        </Field>
        <Field label="WhatsApp number" required error={errors.phone?.message}>
          <input {...register('phone')} inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" className={`${field} ${border('phone')}`} />
        </Field>
        <Field label="City" required error={errors.city?.message}>
          <input {...register('city')} autoComplete="address-level2" placeholder="e.g. Bhopal" className={`${field} ${border('city')}`} />
        </Field>
        <Field label="Role" required error={errors.role?.message}>
          <select {...register('role')} className={`${field} ${border('role')} cursor-pointer`}>
            <option value="" disabled>Choose a role</option>
            {ROLE_OPTIONS.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
          </select>
        </Field>
        <Field label="Experience" required error={errors.experience?.message}>
          <select {...register('experience')} className={`${field} ${border('experience')} cursor-pointer`}>
            <option value="" disabled>Choose your experience</option>
            {EXPERIENCE_OPTIONS.map((e) => <option key={e.value} value={e.value}>{e.label}</option>)}
          </select>
        </Field>
      </div>

      <Field label="LinkedIn, portfolio or GitHub" error={errors.link?.message} hint="One link to work you’re proud of (optional).">
        <input {...register('link')} inputMode="url" placeholder="https://" className={`${field} ${border('link')}`} />
      </Field>

      <Field label="Why 4ARKS?" required error={errors.note?.message}>
        <textarea {...register('note')} rows={4} placeholder="A few lines about you and what you’d like to work on." className={`${field} ${border('note')} resize-none`} />
        <span className="block text-right text-[11px] text-dark/40 mt-1">{note.length} / 600</span>
      </Field>

      <label className="flex items-start gap-3 cursor-pointer">
        <input type="checkbox" {...register('terms')} className="mt-1 w-4 h-4 accent-[#FF4D1F]" />
        <span className="text-[13px] text-dark/65 leading-relaxed">
          I confirm these details are accurate and agree to 4ARKS processing them for this application.
        </span>
      </label>
      {errors.terms && <p role="alert" className="text-[12px] text-red-500 -mt-3">{errors.terms.message}</p>}

      <button type="submit" disabled={!mounted || isSubmitting} className="fa-btn fa-btn-dark w-full !h-12 disabled:opacity-60">
        {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : <>Submit application <ArrowRight size={15} /></>}
      </button>
    </form>
  )
}
