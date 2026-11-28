/**
 * Blog / Resources (website plan: guides by industry, product updates, free tools;
 * built for SEO and GEO; start with 2 posts a month).
 *
 * The two starter guides below are drafts for the team to review and edit
 * before launch. Add a post by appending to `posts` — its page, the blog list,
 * the sitemap entry and structured data are generated from it.
 */
export type Block = { h2: string } | { p: string } | { list: string[] } | { cta: { text: string; to: string; label: string } };

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  tag: string;
  readMinutes: number;
  blocks: Block[];
}

export const posts: Post[] = [
  {
    slug: 'how-coaching-institutes-lose-enquiries',
    title: 'How Coaching Institutes Lose Enquiries — and How to Stop It',
    description: 'Where student enquiries slip away between the first call and admission, and five simple fixes any coaching institute can make this month.',
    date: '2026-11-28',
    tag: 'Coaching & ed-tech',
    readMinutes: 5,
    blocks: [
      { p: 'Most coaching institutes don’t have an enquiry problem. They have a follow-up problem. Students call, walk in, fill ad forms and message on WhatsApp — and a surprising number of them never hear back at the right time. By then, they have joined somewhere else.' },
      { p: 'Here is where enquiries usually go missing, and what to do about each one.' },
      { h2: '1. Enquiries live in too many places' },
      { p: 'A walk-in goes into the front-desk register. A call goes into a counsellor’s phone. An ad lead lands in an email inbox. A WhatsApp message sits in someone’s chat list. Nobody can see all of them together, so some are simply forgotten.' },
      { p: 'Fix: put every enquiry in one list, whatever its source — even if that list is a single shared sheet to start with. Record the source, so you know which channels actually bring students.' },
      { h2: '2. Nobody owns the follow-up' },
      { p: 'When every counsellor can call any enquiry, often nobody does. Each assumes someone else has it.' },
      { p: 'Fix: assign every enquiry to one counsellor as soon as it arrives, and make that visible to the whole team.' },
      { h2: '3. Follow-ups depend on memory' },
      { p: 'The first call happens. The promised call-back after the demo class does not. Parents and students decide quickly during admission season — a day’s delay can lose a seat.' },
      { p: 'Fix: every enquiry should have a next follow-up date. If a follow-up date passes without a call, someone should be reminded automatically.' },
      { h2: '4. Messages go where parents don’t look' },
      { p: 'Email and SMS are easy to ignore. Most parents and students reply on WhatsApp.' },
      { p: 'Fix: send batch details, fee reminders and demo-class confirmations on WhatsApp, using approved WhatsApp Business templates.' },
      { h2: '5. Owners can’t see what is working' },
      { p: 'Without a clear view, it’s hard to know which counsellor converts best, which batches still have seats, or which ads bring real admissions.' },
      { p: 'Fix: review a simple weekly view — new enquiries, follow-ups due, admissions by counsellor and seats left per batch.' },
      { h2: 'A simple checklist' },
      { list: ['One list for every enquiry, with its source', 'One owner per enquiry', 'A next follow-up date on every enquiry', 'Automatic reminders when a follow-up is missed', 'WhatsApp for updates and reminders', 'A weekly view of enquiries, admissions and seats'] },
      { cta: { text: 'Syncic, our CRM for coaching institutes, does all of this in one place — set up with your courses and batches.', to: '/apps/syncic', label: 'See Syncic' } },
    ],
  },
  {
    slug: 'what-is-geo',
    title: 'What Is GEO? How to Get Your Business Into AI Answers',
    description: 'GEO (generative engine optimisation) explained in plain words: how ChatGPT, Perplexity and Gemini choose which businesses to mention, and what a local business can do about it.',
    date: '2026-11-28',
    tag: 'Growth',
    readMinutes: 4,
    blocks: [
      { p: 'More customers now ask an AI assistant — ChatGPT, Perplexity, Gemini — the same questions they used to type into Google: “best coaching institute near me”, “car rental in Bhopal”, “clinic open on Sunday”. GEO, or generative engine optimisation, is the work of making your business easy for these tools to find, understand and recommend.' },
      { h2: 'How AI assistants pick businesses' },
      { p: 'AI assistants build their answers from information they can read on the web: your website, your Google Business Profile, directories, reviews and articles that mention you. If that information is missing, unclear or inconsistent, they are less likely to mention you.' },
      { h2: 'SEO and GEO work together' },
      { p: 'Good SEO — a fast website, clear page titles, a complete Google profile — is still the foundation. GEO adds a focus on clear, direct answers that an AI tool can quote with confidence.' },
      { h2: 'What a local business can do' },
      { list: [
        'Complete your Google Business Profile: categories, hours, photos, services and area served.',
        'Keep your name, address and phone number exactly the same everywhere online.',
        'Add a plain-language “What we do” paragraph near the top of your website.',
        'Answer common customer questions in an FAQ, with the answer in the first sentence.',
        'Ask happy customers for reviews, and reply to every review.',
        'Make sure your website’s text is real text, not text inside images.',
      ] },
      { h2: 'How to know if it is working' },
      { p: 'Ask the AI assistants your customers would ask, and see whether you appear. Track your Google profile views and calls month by month. GEO builds over time; it is not a one-day fix.' },
      { cta: { text: 'Want us to check how visible your business is on Google and in AI answers?', to: '/contact?type=growth', label: 'Get a free growth audit' } },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
