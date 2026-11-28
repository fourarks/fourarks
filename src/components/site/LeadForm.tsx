import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { BUSINESS_TYPES, SITE } from '../../data/site';
import { useMounted } from '../../lib/hydration';

/**
 * The one lead form used across the site. Per the website plan it asks for
 * at most: name, WhatsApp number, business type and one free-text line.
 *
 * Payload keys reuse the names the existing Google Apps Script webhook already
 * receives (formType 'getstarted' → contactName, whatsappNumber, industry, challenge;
 * formType 'contact' → firstName, whatsappNumber, subject, message).
 */
export type LeadKind = 'demo' | 'strategy' | 'growth' | 'contact';

const LeadForm: React.FC<{
  kind: LeadKind;
  product?: string; // preselected product or interest
  interests?: string[]; // optional "what do you need" select
  cta: string;
  messageLabel?: string;
  messagePlaceholder?: string;
  goToThankYou?: boolean;
  compact?: boolean;
}> = ({ kind, product = '', interests, cta, messageLabel = 'About your business', messagePlaceholder = 'What do you want to automate?', goToThankYou, compact }) => {
  const navigate = useNavigate();
  const mounted = useMounted();
  const [f, setF] = useState({ name: '', whatsapp: '', business: '', interest: product, message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (f.name.trim().length < 2) errs.name = 'Please enter your name.';
    if (!/^[+\d][\d\s-]{8,15}$/.test(f.whatsapp.trim())) errs.whatsapp = 'Please enter a valid WhatsApp number.';
    if (!f.business) errs.business = 'Please choose your business type.';
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus('loading');
    const payload =
      kind === 'contact'
        ? { formType: 'contact', firstName: f.name, whatsappNumber: f.whatsapp, subject: f.business, businessType: f.business, message: f.message }
        : {
            formType: 'getstarted',
            leadType: kind,
            contactName: f.name,
            whatsappNumber: f.whatsapp,
            industry: f.business,
            services: f.interest ? [f.interest] : [],
            challenge: f.message,
            preferredContact: 'WhatsApp',
          };
    try {
      const res = await fetch(import.meta.env.VITE_CONTACT_WEBHOOK || '', {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok && data.result === 'success') {
        if (goToThankYou) {
          navigate('/thank-you', { state: { formData: { contactName: f.name, preferredContact: 'WhatsApp', kind } } });
        } else {
          setStatus('success');
          setF({ name: '', whatsapp: '', business: '', interest: product, message: '' });
        }
      } else setStatus('error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div role="status" className="rounded-2xl bg-[#F4F4F2] p-6 text-center">
        <div className="mx-auto w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center"><Check size={18} /></div>
        <p className="mt-3 font-medium text-dark">Thank you — we’ll message you on WhatsApp shortly.</p>
        <button onClick={() => setStatus('idle')} className="mt-3 text-[13px] text-accent cursor-pointer">Send another</button>
      </div>
    );
  }

  const input =
    'w-full bg-transparent border-0 border-b px-0 py-3 text-[15px] text-dark placeholder:text-dark/35 outline-none focus:border-accent transition-colors';
  const err = (k: string) => (errors[k] ? 'border-red-400' : 'border-dark/10');

  return (
    <form method="post" onSubmit={submit} noValidate className={compact ? 'space-y-1' : 'space-y-2'}>
      <label className="block">
        <span className="text-[12px] text-dark/55">Your name *</span>
        <input value={f.name} onChange={set('name')} placeholder="Enter your full name" autoComplete="name" className={`${input} ${err('name')}`} />
        {errors.name && <span className="text-[12px] text-red-500">{errors.name}</span>}
      </label>
      <label className="block pt-2">
        <span className="text-[12px] text-dark/55">Your WhatsApp *</span>
        <input value={f.whatsapp} onChange={set('whatsapp')} placeholder="Enter your number" inputMode="tel" autoComplete="tel" className={`${input} ${err('whatsapp')}`} />
        {errors.whatsapp && <span className="text-[12px] text-red-500">{errors.whatsapp}</span>}
      </label>
      <label className="block pt-2">
        <span className="text-[12px] text-dark/55">Business type *</span>
        <select value={f.business} onChange={set('business')} className={`${input} ${err('business')} cursor-pointer ${f.business ? '' : 'text-dark/35'}`}>
          <option value="" disabled>Choose your business type</option>
          {BUSINESS_TYPES.map((b) => <option key={b} value={b} className="text-dark">{b}</option>)}
        </select>
        {errors.business && <span className="text-[12px] text-red-500">{errors.business}</span>}
      </label>
      {interests && (
        <label className="block pt-2">
          <span className="text-[12px] text-dark/55">Interested in</span>
          <select value={f.interest} onChange={set('interest')} className={`${input} border-dark/10 cursor-pointer`}>
            {interests.map((i) => <option key={i} value={i}>{i}</option>)}
          </select>
        </label>
      )}
      <label className="block pt-2">
        <span className="text-[12px] text-dark/55">{messageLabel}</span>
        <textarea rows={2} value={f.message} onChange={set('message')} placeholder={messagePlaceholder} className={`${input} border-dark/10 resize-none`} />
      </label>
      {status === 'error' && (
        <p role="alert" className="text-[13px] text-red-600 pt-2">
          Couldn’t send — please try again, or message us on WhatsApp at {SITE.whatsappDisplay}.
        </p>
      )}
      <button type="submit" disabled={!mounted || status === 'loading'} className="fa-btn fa-btn-dark w-full !mt-6 disabled:opacity-60">
        {status === 'loading' ? <Loader2 size={16} className="animate-spin" /> : <>{cta} <ArrowRight size={15} /></>}
      </button>
    </form>
  );
};

export default LeadForm;
