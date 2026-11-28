import React from 'react';
import { Check, Sparkles, Phone, Zap, Database, MessageCircle, FileText, Gauge, Search, Target } from 'lucide-react';
import type { ArtKey } from '../../data/solutions';
import type { ProductKey } from '../../data/products';

export type VisualKey = ArtKey | Exclude<ProductKey, 'applypilot'>;

/* ─────────────────────────────────────────────────────────────
   Code-drawn imagery. No photos: every visual is CSS/SVG so it
   loads instantly and matches the palette. Swap any of these for
   a real <img> later without touching the surrounding layout.
   ───────────────────────────────────────────────────────────── */

type Tone = 'ember' | 'mist' | 'night';

const backdrops: Record<Tone, string> = {
  ember:
    'radial-gradient(70% 90% at 85% 10%, #FF4D1F 0%, rgba(255,77,31,0.55) 30%, rgba(255,77,31,0) 65%), radial-gradient(60% 70% at 10% 100%, #D9D9D6 0%, rgba(217,217,214,0) 70%), linear-gradient(160deg, #F2F2F0 0%, #DCDCD9 100%)',
  mist:
    'radial-gradient(60% 80% at 15% 15%, #FFFFFF 0%, rgba(255,255,255,0) 70%), radial-gradient(50% 60% at 95% 95%, rgba(255,77,31,0.45) 0%, rgba(255,77,31,0) 70%), linear-gradient(160deg, #EDEDEB 0%, #D3D3D0 100%)',
  night:
    'radial-gradient(60% 80% at 80% 20%, rgba(255,77,31,0.55) 0%, rgba(255,77,31,0) 60%), radial-gradient(70% 70% at 0% 100%, #2A2A2A 0%, rgba(42,42,42,0) 70%), linear-gradient(160deg, #161616 0%, #070707 100%)',
};

export const ArtPanel: React.FC<{ tone?: Tone; className?: string; children?: React.ReactNode }> = ({
  tone = 'mist',
  className = '',
  children,
}) => (
  <div className={`relative overflow-hidden fa-grain ${className}`} style={{ background: backdrops[tone] }}>
    <div className="relative z-[2] w-full h-full">{children}</div>
  </div>
);

const Glass: React.FC<{ className?: string; children: React.ReactNode; dark?: boolean; style?: React.CSSProperties }> = ({
  className = '',
  children,
  dark,
  style,
}) => (
  <div
    style={style}
    className={`rounded-2xl border backdrop-blur-xl ${
      dark
        ? 'bg-black/55 border-white/10 text-white shadow-[0_20px_40px_-20px_rgba(0,0,0,0.8)]'
        : 'bg-white/85 border-white text-dark shadow-[0_24px_48px_-24px_rgba(14,14,14,0.35)]'
    } ${className}`}
  >
    {children}
  </div>
);

/* ── AI CRM: pipeline board with scored leads ─────────────── */
const CrmArt = () => {
  const cols = [
    { t: 'New', leads: [['Mehta Realty', 92], ['Arora Clinic', 61]] },
    { t: 'Qualified', leads: [['Nova Retail', 88], ['Kiran Edu', 74]] },
    { t: 'Proposal', leads: [['Urban Stays', 95]] },
  ] as const;
  return (
    <ArtPanel tone="ember" className="w-full h-full">
      <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-10">
        <Glass className="w-full max-w-[560px] p-4 sm:p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-[12px] font-medium">
              <span className="w-2 h-2 rounded-full bg-accent" /> Pipeline · AI scored
            </div>
            <span className="text-[11px] text-dark/50">Sample pipeline</span>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {cols.map((c) => (
              <div key={c.t} className="rounded-xl bg-[#F4F4F2] p-2 sm:p-2.5 space-y-2">
                <div className="text-[10px] uppercase tracking-wider text-dark/45 font-semibold px-1">{c.t}</div>
                {c.leads.map(([n, s]) => (
                  <div key={n} className="rounded-lg bg-white p-2 shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
                    <div className="text-[11px] font-medium truncate">{n}</div>
                    <div className="mt-1.5 flex items-center gap-1.5">
                      <div className="h-1 flex-1 rounded-full bg-dark/5 overflow-hidden">
                        <div className="h-full rounded-full bg-accent" style={{ width: `${s}%` }} />
                      </div>
                      <span className="text-[10px] font-semibold text-accent">{s}</span>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Glass>
      </div>
      <Glass className="absolute right-4 sm:right-10 bottom-4 sm:bottom-8 px-3 py-2 hidden sm:flex items-center gap-2 text-[11px] fa-float">
        <Sparkles size={13} className="text-accent" /> Follow-up sent on WhatsApp
      </Glass>
    </ArtPanel>
  );
};

/* ── WhatsApp & Call: phone with an AI conversation ───────── */
const WhatsAppArt = () => (
  <ArtPanel tone="night" className="w-full h-full">
    <div className="absolute inset-0 flex items-center justify-center p-6">
      <div className="relative w-[230px] sm:w-[250px] rounded-[34px] bg-[#111] p-2.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] border border-white/10">
        <div className="rounded-[26px] bg-[#F4F4F2] overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 bg-white border-b border-dark/5">
            <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center text-white">
              <MessageCircle size={14} />
            </div>
            <div>
              <div className="text-[12px] font-semibold text-dark leading-tight">Your Business</div>
              <div className="text-[10px] text-emerald-600 leading-tight">AI agent · online</div>
            </div>
          </div>
          <div className="p-3 space-y-2 text-[11px] leading-snug">
            <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-white px-3 py-2 text-dark shadow-sm">Hi! Is the 2BHK still available?</div>
            <div className="max-w-[85%] ml-auto rounded-2xl rounded-tr-sm bg-dark text-white px-3 py-2">
              Yes 🙂 What's your budget and move-in date?
            </div>
            <div className="max-w-[70%] rounded-2xl rounded-tl-sm bg-white px-3 py-2 text-dark shadow-sm">₹35k, next month</div>
            <div className="max-w-[90%] ml-auto rounded-2xl rounded-tr-sm bg-dark text-white px-3 py-2">
              Perfect match. Visit Sat 11am?
              <div className="mt-2 flex gap-1.5">
                <span className="rounded-full bg-accent px-2 py-0.5 text-[10px]">Book</span>
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px]">Other time</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <Glass dark className="absolute left-4 sm:left-10 top-6 sm:top-10 px-3 py-2 flex items-center gap-2 text-[11px] fa-float">
      <Phone size={13} className="text-accent" /> Inbound call answered · 0:42
    </Glass>
    <Glass dark className="absolute right-4 sm:right-10 bottom-6 sm:bottom-10 px-3 py-2 hidden sm:flex items-center gap-2 text-[11px] fa-float" style={{ animationDelay: '1.5s' }}>
      <Check size={13} className="text-emerald-400" /> Lead qualified · CRM updated
    </Glass>
  </ArtPanel>
);

/* ── Workflow: node graph ─────────────────────────────────── */
const WorkflowArt = () => {
  const nodes = [
    { x: 12, y: 30, label: 'Form submit', icon: FileText },
    { x: 40, y: 58, label: 'AI enrich', icon: Sparkles, accent: true },
    { x: 68, y: 26, label: 'CRM deal', icon: Database },
    { x: 84, y: 66, label: 'WhatsApp', icon: MessageCircle },
  ];
  const path = 'M 18 34 C 30 34, 30 60, 40 60 M 46 60 C 56 60, 56 30, 68 30 M 72 32 C 80 34, 78 64, 84 66';
  return (
    <ArtPanel tone="mist" className="w-full h-full">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
        <path d={path} fill="none" stroke="#0E0E0E" strokeOpacity="0.25" strokeWidth="0.35" strokeDasharray="1.2 1" vectorEffect="non-scaling-stroke" />
      </svg>
      {nodes.map((n) => (
        <div key={n.label} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
          <Glass className={`flex items-center gap-2 px-3 py-2 ${n.accent ? '!bg-dark !text-white !border-dark' : ''}`}>
            <span className={`w-6 h-6 rounded-lg flex items-center justify-center ${n.accent ? 'bg-accent text-white' : 'bg-dark text-white'}`}>
              <n.icon size={12} />
            </span>
            <span className="text-[11px] font-medium whitespace-nowrap">{n.label}</span>
          </Glass>
        </div>
      ))}
      <Glass className="absolute left-4 sm:left-8 bottom-4 sm:bottom-6 px-3 py-2 flex items-center gap-2 text-[11px]">
        <Zap size={13} className="text-accent" /> Runs automatically · alerts on failure
      </Glass>
    </ArtPanel>
  );
};

/* ── Website: browser with a performance score ────────────── */
const WebArt = () => (
  <ArtPanel tone="ember" className="w-full h-full">
    <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-10">
      <Glass className="w-full max-w-[560px] overflow-hidden !p-0">
        <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-dark/5 bg-white/70">
          <span className="w-2.5 h-2.5 rounded-full bg-dark/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-dark/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-dark/15" />
          <div className="ml-3 flex-1 h-5 rounded-md bg-dark/5 flex items-center px-2 gap-1.5 text-[10px] text-dark/45">
            <Search size={10} /> yourbusiness.com
          </div>
        </div>
        <div className="p-5 sm:p-6 grid grid-cols-[1.4fr_1fr] gap-4 items-center">
          <div>
            <div className="h-2 w-16 rounded-full bg-accent/80" />
            <div className="mt-3 h-4 w-[90%] rounded bg-dark/85" />
            <div className="mt-2 h-4 w-[70%] rounded bg-dark/85" />
            <div className="mt-3 h-2 w-full rounded bg-dark/10" />
            <div className="mt-1.5 h-2 w-[80%] rounded bg-dark/10" />
            <div className="mt-4 flex gap-2">
              <div className="h-6 w-20 rounded-full bg-dark" />
              <div className="h-6 w-16 rounded-full border border-dark/15" />
            </div>
          </div>
          <div className="aspect-square rounded-2xl bg-gradient-to-br from-[#FF7A52] to-[#FF4D1F]" />
        </div>
      </Glass>
    </div>
    <Glass className="absolute right-4 sm:right-10 top-4 sm:top-8 p-3 flex items-center gap-3 fa-float">
      <div className="relative w-11 h-11">
        <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
          <circle cx="18" cy="18" r="15.5" fill="none" stroke="#0E0E0E" strokeOpacity="0.08" strokeWidth="3" />
          <circle cx="18" cy="18" r="15.5" fill="none" stroke="#16a34a" strokeWidth="3" strokeDasharray="93 100" strokeLinecap="round" />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center"><Check size={14} className="text-emerald-600" /></span>
      </div>
      <div className="text-[11px] leading-tight">
        <div className="font-medium">Performance</div>
        <div className="text-dark/50 flex items-center gap-1"><Gauge size={10} /> Fast on mobile</div>
      </div>
    </Glass>
  </ArtPanel>
);

/* ── Branding: mark, swatches and type ────────────────────── */
const BrandArt = () => (
  <ArtPanel tone="night" className="w-full h-full">
    <div className="absolute inset-0 grid grid-cols-2 gap-3 sm:gap-4 p-6 sm:p-10 content-center max-w-[560px] mx-auto">
      <div className="aspect-square rounded-3xl bg-accent flex items-center justify-center shadow-[0_30px_60px_-30px_rgba(255,77,31,0.9)]">
        <img src="/logo-light.png" alt="" className="w-[80%] opacity-95" />
      </div>
      <div className="grid grid-rows-[1fr_auto] gap-3 sm:gap-4">
        <div className="rounded-3xl bg-white/[0.06] border border-white/10 p-4 flex flex-col justify-between">
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">Typeface</span>
          <span className="font-display text-white text-5xl sm:text-6xl tracking-[-0.05em] leading-none">Aa</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {['#FF4D1F', '#FFFFFF', '#0E0E0E'].map((c) => (
            <div key={c} className="rounded-xl border border-white/10 overflow-hidden">
              <div className="h-8 sm:h-10" style={{ background: c }} />
              <div className="px-1.5 py-1 text-[9px] text-white/50 font-mono">{c}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </ArtPanel>
);


/* ── Syncic: enquiry list with follow-up reminders ────────── */
const SyncicArt = () => {
  const rows = [
    ['Riya Sharma', 'JEE · Batch A', 'Call today', true],
    ['Aman Verma', 'NEET · Weekend', 'Demo class', false],
    ['Sneha Patel', 'Foundation', 'Fee pending', false],
    ['Karan Mehta', 'JEE · Batch B', 'Call today', true],
  ] as const;
  return (
    <ArtPanel tone="ember" className="w-full h-full">
      <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-10">
        <Glass className="w-full max-w-[540px] p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-[12px] font-medium"><span className="w-2 h-2 rounded-full bg-accent" /> Enquiries</div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-dark text-white">Syncic</span>
          </div>
          <div className="space-y-2">
            {rows.map(([n, c, t, hot]) => (
              <div key={n} className="flex items-center gap-3 rounded-xl bg-[#F4F4F2] px-3 py-2.5">
                <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[10px] font-semibold text-dark/70 shrink-0">{n.split(' ').map((p) => p[0]).join('')}</span>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-medium truncate">{n}</div>
                  <div className="text-[10px] text-dark/45 truncate">{c}</div>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full shrink-0 ${hot ? 'bg-accent text-white' : 'bg-white text-dark/60'}`}>{t}</span>
              </div>
            ))}
          </div>
        </Glass>
      </div>
      <Glass className="absolute right-4 sm:right-10 bottom-4 sm:bottom-8 px-3 py-2 hidden sm:flex items-center gap-2 text-[11px] fa-float">
        <MessageCircle size={13} className="text-accent" /> Reminder sent on WhatsApp
      </Glass>
    </ArtPanel>
  );
};

/* ── Dsync: property leads and site visits ────────────────── */
const DsyncArt = () => (
  <ArtPanel tone="mist" className="w-full h-full">
    <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-10">
      <div className="w-full max-w-[560px] grid grid-cols-[1.2fr_1fr] gap-3">
        <Glass className="p-4">
          <div className="text-[12px] font-medium mb-3 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-accent" /> New leads</div>
          {[['Portal', '3 BHK · Tower B'], ['Meta ad', '2 BHK · Phase 2'], ['Call', 'Plot · 1,200 sq ft']].map(([s, u]) => (
            <div key={u} className="flex items-center justify-between rounded-lg bg-[#F4F4F2] px-2.5 py-2 mb-2 last:mb-0">
              <span className="text-[11px] truncate">{u}</span>
              <span className="text-[9px] uppercase tracking-wide text-dark/45 shrink-0 ml-2">{s}</span>
            </div>
          ))}
        </Glass>
        <Glass dark className="p-4">
          <div className="text-[12px] font-medium mb-3">Site visits</div>
          {[['Sat', '11:00', true], ['Sat', '15:30', false], ['Sun', '10:00', false]].map(([d, t, next]) => (
            <div key={`${d}${t}`} className={`flex items-center justify-between rounded-lg px-2.5 py-2 mb-2 last:mb-0 ${next ? 'bg-accent' : 'bg-white/10'}`}>
              <span className="text-[11px]">{d}</span>
              <span className="text-[11px] font-medium">{t}</span>
            </div>
          ))}
        </Glass>
      </div>
    </div>
    <Glass className="absolute left-4 sm:left-10 bottom-4 sm:bottom-8 px-3 py-2 flex items-center gap-2 text-[11px] fa-float">
      <Check size={13} className="text-emerald-600" /> Follow-up due before the lead goes cold
    </Glass>
  </ArtPanel>
);

/* ── RentDesk: booking calendar by vehicle ────────────────── */
const RentDeskArt = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const fleet = [
    { v: 'Swift · MP04', b: [0, 1, 2] },
    { v: 'Creta · MP04', b: [3, 4] },
    { v: 'Activa · MP04', b: [1, 2, 3, 4, 5] },
    { v: 'Classic 350', b: [5] },
  ];
  return (
    <ArtPanel tone="night" className="w-full h-full">
      <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-10">
        <Glass className="w-full max-w-[560px] p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-[12px] font-medium"><span className="w-2 h-2 rounded-full bg-accent" /> Bookings this week</div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-dark text-white">RentDesk</span>
          </div>
          <div className="grid grid-cols-[88px_repeat(6,1fr)] gap-1 text-[9px] text-dark/45 mb-1">
            <span />
            {days.map((d) => <span key={d} className="text-center">{d}</span>)}
          </div>
          {fleet.map((f) => (
            <div key={f.v} className="grid grid-cols-[88px_repeat(6,1fr)] gap-1 mb-1 items-center">
              <span className="text-[10px] font-medium truncate">{f.v}</span>
              {days.map((d, i) => (
                <span key={d} className={`h-5 rounded ${f.b.includes(i) ? 'bg-accent' : 'bg-[#F0F0EE]'}`} />
              ))}
            </div>
          ))}
        </Glass>
      </div>
      <Glass dark className="absolute right-4 sm:right-10 top-4 sm:top-8 px-3 py-2 hidden sm:flex items-center gap-2 text-[11px] fa-float">
        <Check size={13} className="text-emerald-400" /> Return reminder · Swift due today
      </Glass>
    </ArtPanel>
  );
};

/* ── Institutions: asset register dashboard ───────────────── */
const InstitutionsArt = () => (
  <ArtPanel tone="mist" className="w-full h-full">
    <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-10">
      <Glass className="w-full max-w-[560px] p-4 sm:p-5">
        <div className="text-[12px] font-medium mb-3 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-accent" /> Asset register</div>
        <div className="grid grid-cols-3 gap-2 mb-3">
          {['In use', 'In repair', 'Unassigned'].map((l, i) => (
            <div key={l} className={`rounded-xl p-2.5 ${i === 0 ? 'bg-dark text-white' : 'bg-[#F4F4F2]'}`}>
              <div className={`h-1.5 rounded-full mb-2 ${i === 0 ? 'bg-accent w-3/4' : 'bg-dark/20 w-1/2'}`} />
              <div className="text-[10px] opacity-70">{l}</div>
            </div>
          ))}
        </div>
        {[['Projector · Room 204', 'Physics dept'], ['Lab PC · 17', 'CS lab'], ['Microscope · 6', 'Biology lab']].map(([a, d]) => (
          <div key={a} className="flex items-center justify-between border-t border-dark/[0.06] py-2 text-[11px]">
            <span className="truncate">{a}</span>
            <span className="text-dark/45 shrink-0 ml-2">{d}</span>
          </div>
        ))}
      </Glass>
    </div>
  </ArtPanel>
);


/* ── SEO & GEO: local search result + AI answer ───────────── */
const SeoArt = () => (
  <ArtPanel tone="mist" className="w-full h-full">
    <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-10">
      <div className="w-full max-w-[560px] grid gap-3">
        <Glass className="p-4">
          <div className="flex items-center gap-2 rounded-full bg-[#F4F4F2] px-3 py-2 text-[11px] text-dark/60">
            <Search size={12} /> coaching institute near me
          </div>
          <div className="mt-3 rounded-xl border border-dark/[0.06] p-3 flex items-start gap-3">
            <span className="w-9 h-9 rounded-lg bg-accent text-white flex items-center justify-center text-[11px] font-semibold shrink-0">YB</span>
            <div className="min-w-0">
              <div className="text-[12px] font-medium">Your Business</div>
              <div className="text-[10px] text-dark/50">Open now · Directions · Call · Website</div>
              <div className="mt-1 flex gap-0.5 text-accent text-[10px]">★★★★★</div>
            </div>
          </div>
        </Glass>
        <Glass dark className="p-4">
          <div className="flex items-center gap-2 text-[11px] text-white/60"><Sparkles size={12} className="text-accent" /> AI answer</div>
          <p className="mt-2 text-[12px] leading-snug text-white/85">“A well-reviewed option nearby is <span className="text-accent">Your Business</span>, open today with…”</p>
        </Glass>
      </div>
    </div>
  </ArtPanel>
);

/* ── Social media: monthly content calendar ───────────────── */
const SocialArt = () => {
  const cells = Array.from({ length: 14 }, (_, i) => i);
  const posts: Record<number, string> = { 1: 'Reel', 3: 'Post', 5: 'Offer', 8: 'Reel', 10: 'Post', 12: 'Story' };
  return (
    <ArtPanel tone="ember" className="w-full h-full">
      <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-10">
        <Glass className="w-full max-w-[540px] p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-[12px] font-medium"><span className="w-2 h-2 rounded-full bg-accent" /> Content calendar</div>
            <div className="flex gap-1.5 text-[10px]">
              {['Instagram', 'Facebook', 'LinkedIn'].map((n) => <span key={n} className="px-2 py-0.5 rounded-full bg-[#F4F4F2] text-dark/60">{n}</span>)}
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {cells.map((c) => (
              <div key={c} className={`aspect-square rounded-lg p-1 flex flex-col justify-between ${posts[c] ? (posts[c] === 'Reel' ? 'bg-dark text-white' : 'bg-accent/15 text-accent') : 'bg-[#F4F4F2] text-dark/30'}`}>
                <span className="text-[8px]">{c + 1}</span>
                {posts[c] && <span className="text-[8px] font-semibold leading-none">{posts[c]}</span>}
              </div>
            ))}
          </div>
        </Glass>
      </div>
      <Glass className="absolute left-4 sm:left-10 bottom-4 sm:bottom-8 px-3 py-2 hidden sm:flex items-center gap-2 text-[11px] fa-float">
        <Check size={13} className="text-emerald-600" /> Approved for this week
      </Glass>
    </ArtPanel>
  );
};

/* ── Performance ads: ad → landing page → CRM ─────────────── */
const AdsArt = () => (
  <ArtPanel tone="night" className="w-full h-full">
    <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-10">
      <div className="w-full max-w-[580px] grid grid-cols-3 gap-2 sm:gap-3 items-center">
        {[
          { t: 'Google & Meta ad', s: 'Admissions open', icon: Target },
          { t: 'Landing page', s: 'Book a visit', icon: Search },
          { t: 'Lead in CRM', s: 'Source: Meta ad', icon: Database },
        ].map((b, i) => (
          <div key={b.t} className="relative">
            <Glass dark={i !== 1} className="p-3 sm:p-4">
              <span className={`w-7 h-7 rounded-lg flex items-center justify-center ${i === 2 ? 'bg-accent text-white' : i === 1 ? 'bg-dark text-white' : 'bg-white/10 text-white'}`}><b.icon size={13} /></span>
              <div className="mt-3 text-[11px] font-medium">{b.t}</div>
              <div className={`text-[10px] ${i === 1 ? 'text-dark/50' : 'text-white/50'}`}>{b.s}</div>
            </Glass>
            {i < 2 && <span className="absolute -right-2.5 sm:-right-3 top-1/2 -translate-y-1/2 z-10 w-5 h-5 rounded-full bg-accent text-white flex items-center justify-center text-[10px]">→</span>}
          </div>
        ))}
      </div>
    </div>
    <Glass dark className="absolute right-4 sm:right-10 top-4 sm:top-8 px-3 py-2 hidden sm:flex items-center gap-2 text-[11px] fa-float">
      <Check size={13} className="text-emerald-400" /> Every lead tracked to its ad
    </Glass>
  </ArtPanel>
);

export const ServiceArt: React.FC<{ kind: VisualKey; className?: string }> = ({ kind, className = '' }) => {
  const map: Record<VisualKey, React.FC> = { crm: CrmArt, whatsapp: WhatsAppArt, workflow: WorkflowArt, web: WebArt, brand: BrandArt, institutions: InstitutionsArt, seo: SeoArt, social: SocialArt, ads: AdsArt, syncic: SyncicArt, dsync: DsyncArt, rentdesk: RentDeskArt };
  const Comp = map[kind];
  return (
    <div className={`relative ${className}`}>
      <Comp />
    </div>
  );
};

/* ── Dotted globe for the "Based in" card ─────────────────── */
export const Globe: React.FC<{ className?: string }> = ({ className = '' }) => {
  // Dots are grouped into 4 depth bands, each drawn as one path of zero-length
  // round-capped strokes — same look as individual circles, a fraction of the HTML.
  const bands = ['', '', '', ''];
  for (let lat = -84; lat <= 84; lat += 6) {
    const r = Math.cos((lat * Math.PI) / 180);
    const count = Math.max(6, Math.round(64 * r));
    const y = Math.sin((lat * Math.PI) / 180);
    for (let i = 0; i < count; i++) {
      const lon = (i / count) * Math.PI * 2;
      const z = Math.cos(lon) * r;
      if (z < -0.05) continue;
      const band = Math.min(3, Math.max(0, Math.floor((z + 0.05) * 4)));
      bands[band] += `M${(50 + Math.sin(lon) * r * 46).toFixed(1)} ${(50 - y * 46).toFixed(1)}h0`;
    }
  }
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <defs>
        <radialGradient id="globe-glow" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="47" fill="url(#globe-glow)" stroke="#fff" strokeOpacity="0.08" strokeWidth="0.3" />
      <g fill="none" stroke="#fff" strokeLinecap="round">
        {bands.map((d, i) => (
          <path key={i} d={d} strokeWidth={0.5 + i * 0.13} strokeOpacity={0.14 + i * 0.15} />
        ))}
      </g>
      {/* India marker */}
      <circle cx="68" cy="40" r="1.6" fill="#FF4D1F" />
      <circle cx="68" cy="40" r="4" fill="#FF4D1F" opacity="0.25">
        <animate attributeName="r" values="2;6;2" dur="2.4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.4;0;0.4" dur="2.4s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
};
