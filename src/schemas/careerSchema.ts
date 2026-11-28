import { z } from 'zod'

/** Short careers form (website plan: "short apply form"; no date of birth or gender). */
export const ROLE_OPTIONS = [
  { value: 'web-developer', label: 'Web Developer' },
  { value: 'aiml-engineer', label: 'AI / ML Engineer' },
  { value: 'ai-expert', label: 'AI Expert' },
  { value: 'marketing-sponsorship', label: 'Marketing & Sponsorship' },
  { value: 'video-editor', label: 'Video Editor' },
  { value: 'graphic-designer', label: 'Graphic Designer' },
  { value: 'social-media-manager', label: 'Social Media Manager' },
  { value: 'internship', label: 'Internship (with PPO)' },
  { value: 'other', label: 'Open application' },
] as const

export const EXPERIENCE_OPTIONS = [
  { value: '0-1', label: 'Fresher / under 1 year' },
  { value: '1-2', label: '1–2 years' },
  { value: '2-5', label: '2–5 years' },
  { value: '5+', label: '5+ years' },
] as const

export const careerSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name').max(80, 'Name too long'),
  email: z.string().trim().email('Please enter a valid email address'),
  phone: z.string().trim().regex(/^[+\d][\d\s-]{8,15}$/, 'Please enter a valid WhatsApp number'),
  city: z.string().trim().min(2, 'Please enter your city'),
  role: z.enum(ROLE_OPTIONS.map((r) => r.value) as [string, ...string[]], { message: 'Please choose a role' }),
  experience: z.enum(EXPERIENCE_OPTIONS.map((e) => e.value) as [string, ...string[]], { message: 'Please choose your experience' }),
  link: z
    .string()
    .trim()
    .optional()
    .or(z.literal(''))
    .refine((v) => !v || /^https?:\/\/.+\..+/.test(v), { message: 'Please enter a full link starting with https://' }),
  note: z.string().trim().min(30, 'A couple of sentences, please (at least 30 characters)').max(600, 'Please keep it under 600 characters'),
  terms: z.literal(true, { message: 'Please confirm to continue' }),
})

export type CareerFormData = z.infer<typeof careerSchema>
