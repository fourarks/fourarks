import React, { useCallback, useEffect, useState } from 'react'
import { Clock, Mail, ClipboardCheck, MessagesSquare, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { afterClose, applicationsOpen, closesAtMs, closesLabel, isApplicationsOpen } from '../../data/careers'
import { useMounted } from '../../lib/hydration'

/**
 * Open/closed state of the internship form. The prerendered page and the first
 * render use the build-time switch (so hydration matches); right after mount it
 * follows the visitor's clock and flips to closed at the deadline, even on an open page.
 */
export function useApplicationsOpen(): [boolean, () => void] {
  const [open, setOpen] = useState(applicationsOpen)
  useEffect(() => {
    const check = () => setOpen(isApplicationsOpen())
    check()
    if (!isApplicationsOpen()) return
    const id = window.setInterval(check, 1000)
    document.addEventListener('visibilitychange', check) // background tabs slow timers down
    return () => {
      clearInterval(id)
      document.removeEventListener('visibilitychange', check)
    }
  }, [])
  return [open, useCallback(() => setOpen(false), [])]
}

const pad = (n: number) => String(n).padStart(2, '0')

export const Countdown: React.FC<{ className?: string }> = ({ className = '' }) => {
  const mounted = useMounted()
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const left = Math.max(0, closesAtMs - now)
  const units = [
    ['Days', Math.floor(left / 86_400_000)],
    ['Hours', Math.floor(left / 3_600_000) % 24],
    ['Minutes', Math.floor(left / 60_000) % 60],
    ['Seconds', Math.floor(left / 1000) % 60],
  ] as const

  return (
    <div className={`rounded-[28px] bg-dark text-white p-6 sm:p-8 ${className}`}>
      <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
        <div className="md:flex-1">
          <p className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-white/55">
            <Clock size={13} className="text-accent" /> Applications close soon
          </p>
          <p className="mt-3 font-display text-[24px] sm:text-[28px] leading-tight tracking-[-0.03em]">
            Apply before {closesLabel}
          </p>
          <p className="mt-2 text-[13px] text-white/60 leading-relaxed">
            The form closes automatically at the deadline. After that, every applicant will get an email update about the next rounds.
          </p>
        </div>
        <div role="timer" aria-live="off" aria-label={`Time left to apply, until ${closesLabel}`} className="grid grid-cols-4 gap-2 sm:gap-3 shrink-0">
          {units.map(([label, value]) => (
            <div key={label} className="w-[68px] sm:w-[78px] rounded-[18px] bg-white/[0.06] border border-white/[0.08] py-3 text-center">
              <span className="block font-display text-[28px] sm:text-[32px] leading-none tracking-[-0.04em] tabular-nums">
                {mounted ? pad(value) : '--'}
              </span>
              <span className="mt-1.5 block text-[10px] uppercase tracking-[0.12em] text-white/50">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const stepIcons = [Mail, ClipboardCheck, MessagesSquare]

export const ApplicationsClosed: React.FC = () => (
  <div className="fa-card p-6 sm:p-10" role="status">
    <span className="fa-pill">Applications closed</span>
    <h2 className="mt-5 font-display text-[32px] sm:text-[40px] leading-[1.05] tracking-[-0.04em] text-dark">{afterClose.title}</h2>
    <p className="mt-3 text-[16px] leading-relaxed text-dark/70 max-w-[620px]">{afterClose.lead}</p>

    <p className="mt-8 text-[12px] uppercase tracking-[0.14em] text-dark/45">What happens next</p>
    <ol className="mt-4 grid sm:grid-cols-3 gap-3">
      {afterClose.steps.map((s, i) => {
        const Icon = stepIcons[i]
        return (
          <li key={s.title} className="rounded-[22px] bg-[#F7F7F6] border border-dark/[0.05] p-5">
            <span className={`fa-icon-tile !w-9 !h-9 !rounded-[10px] ${i === 0 ? 'fa-icon-tile-accent' : ''}`}><Icon size={15} /></span>
            <h3 className="mt-4 text-[15px] font-medium text-dark">{s.title}</h3>
            <p className="mt-1.5 text-[13px] text-dark/65 leading-relaxed">{s.body}</p>
          </li>
        )
      })}
    </ol>

    <p className="mt-8 text-[16px] text-dark font-medium">{afterClose.end}</p>
    <Link to="/" className="mt-5 inline-flex items-center gap-1.5 text-[14px] text-accent hover:underline">
      Explore what we build at 4ARKS <ArrowRight size={14} />
    </Link>
  </div>
)

/** "Apply Now" while open; once closed it points to the next-steps message instead. */
export const ApplyButton: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [open] = useApplicationsOpen()
  return (
    <a href="#apply" className={`fa-btn fa-btn-dark ${className}`}>
      {open ? 'Apply Now' : 'Applications closed: see next steps'} <ArrowRight size={15} />
    </a>
  )
}
