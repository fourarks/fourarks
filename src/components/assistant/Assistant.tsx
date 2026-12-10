import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { BUSINESS_TYPES, whatsappLink } from '../../data/site';
import { closesLabel, isApplicationsOpen } from '../../data/careers';
import { isPhone, submitLead } from '../../lib/submitLead';
import { lastProblem, proveHuman } from './turnstile';

const POPUP_AFTER_MS = 10_000;
const MAX_CHARS = 500;
const STORE = 'fa-assistant';

interface PageLink { path: string; label: string }
interface Msg { id: number; me?: boolean; text: string; pages?: PageLink[]; enquire?: boolean; whatsapp?: boolean; private?: boolean }

/* Quick choices are answered here, without using the AI. */
const TOPICS: { label: string; reply: string; pages: PageLink[]; enquire?: boolean }[] = [
  {
    label: 'Ready-made apps',
    reply: 'We have ready software for coaching institutes, vehicle rentals and, coming soon, real estate. Which one is closest to your business?',
    pages: [{ path: '/apps/syncic', label: 'Coaching: Syncic' }, { path: '/apps/rentdesk', label: 'Rentals: RentDesk' }, { path: '/apps/dsync', label: 'Real estate: Dsync' }],
    enquire: true,
  },
  {
    label: 'Custom software',
    reply: 'We build software around the way your business works, and you own the code. Tell me what you want to automate, or start here.',
    pages: [{ path: '/custom', label: 'How it works' }, { path: '/custom/ai-agents', label: 'WhatsApp & voice agents' }, { path: '/custom/crm-erp', label: 'CRMs & ERPs' }],
    enquire: true,
  },
  {
    label: 'More customers',
    reply: 'Our growth team helps people find you through Google, social media and ads.',
    pages: [{ path: '/growth/seo-geo', label: 'Google & AI search' }, { path: '/growth/social-media', label: 'Social media' }, { path: '/growth/ads', label: 'Ads' }],
    enquire: true,
  },
  {
    label: 'Internships',
    get reply() {
      return isApplicationsOpen()
        ? `Our internships are 100% remote and open to students and fresh graduates across India. Applications close on ${closesLabel}. 4ARKS never charges a fee.`
        : 'Applications for this batch are closed. Every applicant will get an email update. Round 2 is a task submission and Round 3 is an online or offline interview.';
    },
    pages: [{ path: '/careers', label: 'See internships' }],
  },
];

/* Enquiry steps. Scripted, so these details go to our sheet and never to the AI. */
type Step = 'name' | 'phone' | 'business' | 'need' | 'confirm' | 'sending';
interface Enquiry { step: Step; name: string; phone: string; business: string; need: string }
const ASK: Record<'name' | 'phone' | 'business' | 'need', string> = {
  name: 'Happy to help. What’s your name?',
  phone: 'What’s your WhatsApp number? Our team will reply there.',
  business: 'What type of business is it?',
  need: 'What do you need help with? One line is enough.',
};

interface Saved { msgs?: Msg[]; token?: string; since?: number; seen?: boolean }
const read = (): Saved => {
  try {
    return JSON.parse(sessionStorage.getItem(STORE) || '{}') || {};
  } catch {
    return {};
  }
};
const save = (patch: Saved) => {
  try {
    sessionStorage.setItem(STORE, JSON.stringify({ ...read(), ...patch }));
  } catch {
    /* storage blocked: the chat still works, it just isn't remembered */
  }
};

const isTyping = () => !!document.activeElement?.matches('input, textarea, select, [contenteditable="true"]');
const chip =
  'inline-flex items-center gap-1.5 min-h-10 px-4 py-2 rounded-full bg-white border border-dark/10 text-[13px] text-left text-dark hover:bg-dark hover:text-white transition-colors cursor-pointer';
const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

const Assistant: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [first] = useState(read);
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>(first.msgs || []);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [checkbox, setCheckbox] = useState(false);
  const [enquiry, setEnquiry] = useState<Enquiry | null>(null);
  const token = useRef(first.token || '');
  const topic = useRef('');
  const nextId = useRef(Math.max(0, ...(first.msgs || []).map((m) => m.id)) + 1);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const humanRef = useRef<HTMLDivElement>(null);

  const say = useCallback((m: Omit<Msg, 'id'>) => setMsgs((all) => [...all, { ...m, id: nextId.current++ }]), []);

  useEffect(() => save({ msgs: msgs.filter((m) => !m.private).slice(-30) }), [msgs]);

  /* Popup: 10 seconds on the site, once per visit, never while someone is filling in a form. */
  useEffect(() => {
    const s = read();
    if (s.seen) return;
    const since = s.since || Date.now();
    if (!s.since) save({ since });
    let timer = 0;
    const tick = () => {
      if (read().seen) return;
      if (document.hidden || isTyping()) {
        timer = window.setTimeout(tick, 2000);
        return;
      }
      setTeaser(true);
      save({ seen: true });
    };
    timer = window.setTimeout(tick, Math.max(500, POPUP_AFTER_MS - (Date.now() - since)));
    return () => clearTimeout(timer);
  }, []);

  const openChat = () => {
    setTeaser(false);
    setOpen(true);
    save({ seen: true });
  };
  const closeChat = () => {
    setOpen(false);
    setTimeout(() => launcherRef.current?.focus(), 0);
  };

  useEffect(() => {
    if (open) inputRef.current?.focus({ preventScroll: true });
  }, [open]);
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, open, busy, checkbox, enquiry?.step]);

  const go = (path: string) => {
    if (window.matchMedia('(max-width: 639px)').matches) setOpen(false); // the chat covers the page on phones
    navigate(path);
  };

  const pickTopic = (t: (typeof TOPICS)[number]) => {
    topic.current = t.label;
    openChat();
    say({ me: true, text: t.label });
    say({ text: t.reply, pages: t.pages, enquire: t.enquire });
  };

  /* ── Enquiry ── */
  const startEnquiry = () => {
    setEnquiry({ step: 'name', name: '', phone: '', business: '', need: '' });
    say({ text: ASK.name, private: true });
    inputRef.current?.focus({ preventScroll: true });
  };

  const answerStep = (value: string) => {
    if (!enquiry) return;
    const v = value.trim();
    const step = enquiry.step;
    if (step === 'confirm' || step === 'sending') return;
    say({ me: true, text: v, private: true });
    if (step === 'name' && (v.length < 2 || v.length > 60 || /[?\d@]/.test(v))) return say({ text: 'Please type just your name, or cancel the enquiry to ask a question.', private: true });
    if (step === 'phone' && !isPhone(v)) return say({ text: 'That number doesn’t look right. Please type it with digits only, for example 98765 43210.', private: true });
    if (step === 'business' && !BUSINESS_TYPES.includes(v)) return say({ text: 'Please choose one of the business types below.', private: true });
    const next: Step = step === 'name' ? 'phone' : step === 'phone' ? 'business' : step === 'business' ? 'need' : 'confirm';
    const key = step as 'name' | 'phone' | 'business' | 'need';
    setEnquiry({ ...enquiry, [key]: v, step: next });
    if (next !== 'confirm') say({ text: ASK[next as keyof typeof ASK], private: true });
  };

  const sendEnquiry = async () => {
    if (!enquiry) return;
    setEnquiry({ ...enquiry, step: 'sending' });
    const saved = await submitLead({
      formType: 'getstarted',
      leadType: 'assistant',
      contactName: enquiry.name,
      whatsappNumber: enquiry.phone,
      industry: enquiry.business,
      services: topic.current ? [topic.current] : [],
      challenge: enquiry.need,
      preferredContact: 'WhatsApp',
    });
    if (saved) {
      setEnquiry(null);
      say({ text: 'Your enquiry is registered. Our team will message you on WhatsApp shortly.' });
    } else {
      setEnquiry({ ...enquiry, step: 'confirm' });
      say({ text: 'That didn’t go through, so nothing has been registered yet. Please try again, or message us on WhatsApp.', whatsapp: true, private: true });
    }
  };

  const cancelEnquiry = () => {
    setEnquiry(null);
    say({ text: 'Enquiry cancelled. Nothing was sent. What else can I help with?' });
  };

  /* ── Questions ── */
  const ask = async (message: string) => {
    say({ me: true, text: message });
    setBusy(true);
    const post = async (human: string) =>
      fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, page: pathname, state: token.current || undefined, human: human || undefined }),
        signal: AbortSignal.timeout(40_000),
      });
    try {
      let res = await post(token.current ? '' : await proveHuman(humanRef.current, setCheckbox));
      if (res.status === 401 && token.current) {
        token.current = ''; // the chat expired: start a new one
        res = await post(await proveHuman(humanRef.current, setCheckbox));
      }
      if (res.status === 401) {
        const why = await res.json().then((d) => String(d?.code || ''), () => '');
        const code = [why === 'missing' ? lastProblem : '', why].filter(Boolean).join(', ').replace(/[^\w ,-]/g, '').slice(0, 40);
        say({ text: `I couldn’t confirm you’re a person, so I didn’t answer that. Please ask again and tick the box if it appears, or send an enquiry instead.${code ? ` (Code: ${code})` : ''}`, enquire: true, whatsapp: true });
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      if (typeof data.state === 'string') {
        token.current = data.state;
        save({ token: data.state });
      }
      say({ text: String(data.reply), pages: data.pages, enquire: !!data.offerEnquiry });
    } catch {
      say({ text: 'I can’t answer typed questions right now. Send an enquiry or message us on WhatsApp, and our team will help.', enquire: true, whatsapp: true });
    } finally {
      setBusy(false);
    }
  };

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const v = text.trim();
    if (!v || busy || enquiry?.step === 'confirm' || enquiry?.step === 'sending') return;
    setText('');
    if (enquiry) answerStep(v);
    else void ask(v);
  };

  const last = msgs[msgs.length - 1];
  const reviewing = enquiry?.step === 'confirm' || enquiry?.step === 'sending';
  const placeholder = enquiry
    ? { name: 'Your name', phone: 'WhatsApp number', business: 'Choose a business type', need: 'What do you need?', confirm: 'Check your details above', sending: 'Sending…' }[enquiry.step]
    : 'Ask about 4ARKS…';

  return (
    <>
      {teaser && !open && (
        <section
          aria-label="4ARKS assistant"
          className="fa-asst-in fixed z-40 right-4 bottom-[152px] md:right-6 md:bottom-[160px] w-[min(320px,calc(100vw-32px))] rounded-[24px] bg-white border border-dark/[0.06] p-5 shadow-[0_24px_60px_-20px_rgba(14,14,14,0.35)]"
        >
          <button onClick={() => setTeaser(false)} aria-label="Close" className={`absolute right-2 top-2 w-10 h-10 rounded-full flex items-center justify-center text-dark/50 hover:text-dark cursor-pointer ${focusRing}`}>
            <X size={16} />
          </button>
          <p role="status" className="pr-8 font-display text-[20px] leading-tight tracking-[-0.03em] text-dark">What are you looking for?</p>
          <p className="mt-1 text-[13px] text-dark/60">I can answer questions or take you to the right page.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {TOPICS.map((t) => <button key={t.label} onClick={() => pickTopic(t)} className={`${chip} ${focusRing}`}>{t.label}</button>)}
            <button onClick={openChat} className={`${chip} ${focusRing}`}>Ask a question</button>
          </div>
        </section>
      )}

      {!open && (
        <button
          ref={launcherRef}
          onClick={openChat}
          aria-label="Open the 4ARKS assistant"
          aria-haspopup="dialog"
          data-track="assistant-open"
          className={`fixed z-40 right-4 bottom-[84px] md:right-6 md:bottom-[92px] w-14 h-14 rounded-full overflow-hidden border border-dark/[0.08] bg-white shadow-[0_14px_30px_-10px_rgba(14,14,14,0.7)] hover:scale-105 transition-transform cursor-pointer ${focusRing}`}
        >
          <img src="/assistant.webp" alt="" width={56} height={56} className="w-full h-full object-contain p-1.5" />
        </button>
      )}

      {open && (
        <section
          role="dialog"
          aria-label="4ARKS assistant"
          onKeyDown={(e) => e.key === 'Escape' && closeChat()}
          className="fa-asst-in fixed z-[60] inset-x-0 bottom-0 h-[88dvh] rounded-t-[28px] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[390px] sm:h-[min(640px,calc(100dvh-48px))] sm:rounded-[28px] flex flex-col overflow-hidden bg-[#F3F3F1] border border-dark/[0.08] shadow-[0_30px_80px_-20px_rgba(14,14,14,0.45)]"
        >
          <header className="flex items-center gap-3 px-4 py-3 bg-dark text-white">
            <img src="/assistant.webp" alt="" width={40} height={40} className="w-10 h-10 shrink-0 rounded-full bg-white object-contain p-1" />
            <div className="grow min-w-0">
              <p className="text-[15px] font-medium leading-tight">4ARKS assistant</p>
              <p className="text-[12px] text-white/60">AI answers can be wrong. Our team confirms details.</p>
            </div>
            <button onClick={closeChat} aria-label="Close the assistant" className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center hover:bg-white/10 cursor-pointer ${focusRing}`}><X size={18} /></button>
          </header>

          <div ref={logRef} role="log" aria-live="polite" className="grow overflow-y-auto overscroll-contain px-4 py-5 space-y-4">
            <div className="max-w-[88%] rounded-[20px] rounded-tl-md bg-white px-4 py-3 text-[14px] leading-relaxed text-dark">Hi! What are you looking for today?</div>
            {msgs.length === 0 && (
              <div className="flex flex-wrap gap-2">
                {TOPICS.map((t) => <button key={t.label} onClick={() => pickTopic(t)} className={`${chip} ${focusRing}`}>{t.label}</button>)}
                <button onClick={startEnquiry} className={`${chip} ${focusRing}`}>Send an enquiry</button>
              </div>
            )}
            {msgs.map((m) => (
              <div key={m.id} className={m.me ? 'flex justify-end' : ''}>
                <div className={`max-w-[88%] w-fit px-4 py-3 rounded-[20px] text-[14px] leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere] ${m.me ? 'bg-dark text-white rounded-tr-md' : 'bg-white text-dark rounded-tl-md'}`}>{m.text}</div>
                {!m.me && (!!m.pages?.length || m.whatsapp || (m.enquire && m === last && !enquiry)) && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {m.pages?.map((p) => <button key={p.path} onClick={() => go(p.path)} className={`${chip} ${focusRing}`}>{p.label} <ArrowUpRight size={13} className="shrink-0" /></button>)}
                    {m.enquire && m === last && !enquiry && <button onClick={startEnquiry} className={`${chip} !bg-accent !text-white !border-accent ${focusRing}`}>Send an enquiry</button>}
                    {m.whatsapp && <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${chip} ${focusRing}`}><MessageCircle size={14} /> WhatsApp</a>}
                  </div>
                )}
              </div>
            ))}
            {enquiry?.step === 'business' && (
              <div className="flex flex-wrap gap-2">
                {BUSINESS_TYPES.map((b) => <button key={b} onClick={() => answerStep(b)} className={`${chip} ${focusRing}`}>{b}</button>)}
              </div>
            )}
            {enquiry && reviewing && (
              <div className="rounded-[20px] bg-white p-4 text-[14px] text-dark">
                <p className="font-medium">Is this right?</p>
                <dl className="mt-3 space-y-2 [overflow-wrap:anywhere]">
                  {[['Name', enquiry.name], ['WhatsApp', enquiry.phone], ['Business', enquiry.business], ['Need', enquiry.need]].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[84px_1fr] gap-2"><dt className="text-dark/55">{k}</dt><dd>{v}</dd></div>
                  ))}
                </dl>
                <div className="mt-4 flex gap-2">
                  <button onClick={sendEnquiry} disabled={enquiry.step === 'sending'} className={`fa-btn fa-btn-dark fa-btn-sm cursor-pointer disabled:opacity-60 ${focusRing}`}>{enquiry.step === 'sending' ? 'Sending…' : 'Send'}</button>
                  <button onClick={startEnquiry} disabled={enquiry.step === 'sending'} className={`fa-btn fa-btn-light fa-btn-sm cursor-pointer disabled:opacity-60 ${focusRing}`}>Start again</button>
                </div>
              </div>
            )}
            {busy && <div className="w-fit rounded-[20px] rounded-tl-md bg-white px-4 py-3 text-[14px] text-dark/55">{checkbox ? 'Please tick the box below so I can answer.' : 'Finding an answer…'}</div>}
            <div ref={humanRef} />
          </div>

          <form method="post" onSubmit={submit} className="px-3 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] bg-white border-t border-dark/[0.06]">
            {enquiry && enquiry.step !== 'sending' && (
              <button type="button" onClick={cancelEnquiry} className={`mb-2 ml-2 min-h-6 text-[12px] text-dark/60 underline hover:text-dark cursor-pointer ${focusRing}`}>Cancel enquiry</button>
            )}
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                rows={1}
                value={text}
                maxLength={MAX_CHARS}
                disabled={reviewing || enquiry?.step === 'business'}
                inputMode={enquiry?.step === 'phone' ? 'tel' : 'text'}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) submit(e);
                }}
                aria-label={placeholder}
                placeholder={placeholder}
                className="grow min-w-0 resize-none rounded-[22px] bg-[#F3F3F1] px-4 py-[11px] text-[16px] sm:text-[14px] leading-[22px] text-dark placeholder:text-dark/50 outline-none focus:ring-2 focus:ring-accent/50 disabled:opacity-60"
              />
              <button type="submit" aria-label="Send" disabled={!text.trim() || busy || reviewing} className={`w-11 h-11 shrink-0 rounded-full bg-accent text-white flex items-center justify-center disabled:opacity-40 cursor-pointer ${focusRing}`}><ArrowUp size={18} /></button>
            </div>
            {!enquiry && <p className="mt-2 px-2 text-[11px] text-dark/55">Please don’t share passwords or payment details here.</p>}
          </form>
        </section>
      )}
    </>
  );
};

export default Assistant;
