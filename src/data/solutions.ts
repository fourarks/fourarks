import type { LucideIcon } from 'lucide-react';
import { Bot, MessageCircle, Workflow, Globe2, Landmark, Palette, Search, Megaphone, Target } from 'lucide-react';

/** Visual used on cards — maps to a drawn mockup in components/site/visuals. */
export type ArtKey = 'crm' | 'whatsapp' | 'workflow' | 'web' | 'brand' | 'institutions' | 'seo' | 'social' | 'ads';

export interface Solution {
  key: string;
  kind: 'custom' | 'growth';
  route: string;
  name: string;
  short: string;
  icon: LucideIcon;
  art: ArtKey;
  card: string; // one-line description for hub cards
  seoTitle: string;
  seoDescription: string;
  pill: string;
  headline: [string, string];
  sub: string;
  problem: { title: string; fade: string; items: { title: string; body: string }[] };
  build: { title: string; fade: string; items: { title: string; body: string; note?: string }[] };
  faqs: { q: string; a: string }[];
  promise?: string; // Growth: one-line promise from the plan
  included?: string[]; // Growth: what is included
  process?: { title: string; body: string }[]; // overrides the default process for this page
}

/** The plan's 5-step Custom process (shared by the Custom hub and every solution page). */
export const customProcess = [
  { title: 'Workflow study', body: 'We sit with your team and map how work really happens today.' },
  { title: 'Blueprint', body: 'Screens, data and AI tasks — approved by you before we build.' },
  { title: 'Build', body: 'Weekly demos on a test version, so you see progress as it happens.' },
  { title: 'Launch & training', body: 'Live rollout and hands-on training for your team.' },
  { title: 'Care plan', body: 'Maintenance, hosting support and new features on a yearly plan.' },
];

/** What every Custom client gets at handover (from the plan). */
export const handover = ['Full codebase', 'Admin access', 'Documentation', 'Team training', '30–60 days of free fixes'];

export const solutions: Solution[] = [
  {
    key: 'crm-erp',
    kind: 'custom',
    route: '/custom/crm-erp',
    name: 'AI CRMs & ERPs',
    short: 'CRMs & ERPs',
    icon: Bot,
    art: 'crm',
    card: 'A CRM or ERP built around your own stages, roles and reports.',
    seoTitle: 'Custom AI CRM & ERP Development',
    seoDescription: 'A custom AI CRM or ERP built around your own sales stages, roles and reports — AI lead scoring, call summaries and a unified inbox. You own the code. 4ARKS, Bhopal.',
    pill: 'AI CRMs & ERPs',
    headline: ['A CRM That Follows Your Sales Process,', 'Not Someone Else’s.'],
    sub: 'One system for leads, teams and reports — built around how you actually sell, with AI doing the follow-ups and summaries.',
    problem: {
      title: 'Off-the-shelf CRMs',
      fade: 'were built for everyone.',
      items: [
        { title: 'The Pipeline Mismatch', body: 'Your deal stages are unique to how you sell. Generic tools give you their stages, so your team builds workarounds and keeps notes outside the system.' },
        { title: 'The Seat Tax', body: 'Every extra person who needs access costs more each month — so the people who could use the data never see it.' },
        { title: 'The Feature Wall', body: 'Lead scoring, custom workflows and AI features sit behind the highest plans, whether you need the rest or not.' },
      ],
    },
    build: {
      title: 'What we build',
      fade: 'around your sales process.',
      items: [
        { title: 'AI lead scoring', body: 'A scoring model trained on your own deal history, so your team always calls the hottest lead first.' },
        { title: 'Automated follow-ups', body: 'Follow-ups on WhatsApp, email and SMS, triggered by the rules you set.' },
        { title: 'Your pipeline, your rules', body: 'Your exact stages, required fields and conditions — enforced by the system.' },
        { title: 'AI call summaries', body: 'Calls transcribed and summarised — key points, objections, next steps — and logged to the deal.' },
        { title: 'Unified inbox', body: 'WhatsApp, email and calls attached to one lead record, in order.' },
        { title: 'Reports and roles', body: 'Forecasts and team reports, with role-based access for sales, ops and management.' },
      ],
    },
    faqs: [
      { q: 'Can it integrate with WhatsApp?', a: 'Yes. Every WhatsApp conversation can be logged to the lead record automatically, whether you use our WhatsApp agent or a third-party tool with an API.' },
      { q: 'Can we move our existing CRM data?', a: 'Yes. Data migration is part of the build — contacts, deals, notes and history come with you.' },
      { q: 'What if our sales process changes later?', a: 'You own the code, so any developer can change it. Changes are also covered under a care plan or scoped as a small project.' },
      { q: 'Does it work on mobile?', a: 'Yes. It is a responsive web app, and we can add an installable app version if your team works mostly on phones.' },
      { q: 'What if we don’t have much historical data?', a: 'We start with rule-based scoring you define, and move to AI scoring once enough data has built up.' },
    ],
  },
  {
    key: 'ai-agents',
    kind: 'custom',
    route: '/custom/ai-agents',
    name: 'WhatsApp & voice agents',
    short: 'WhatsApp & AI agents',
    icon: MessageCircle,
    art: 'whatsapp',
    card: 'AI agents that answer, qualify and book on WhatsApp and phone.',
    seoTitle: 'WhatsApp Automation & AI Voice Agents for Business',
    seoDescription: 'AI agents that answer customers, qualify leads and book appointments on WhatsApp and phone — trained on your business, running on your accounts. 4ARKS, Bhopal.',
    pill: 'WhatsApp & Voice Agents',
    headline: ['Answer Every Customer in Minutes,', 'Even at 2 a.m.'],
    sub: 'AI agents on WhatsApp and phone that reply, qualify leads and book appointments — trained on your products, running on your own accounts.',
    problem: {
      title: 'Customers message at all hours.',
      fade: 'Your team can’t.',
      items: [
        { title: 'Late replies lose leads', body: 'A buyer messages at night, hears nothing until morning, and has already moved on.' },
        { title: 'The same questions, all day', body: 'Your staff answer price, timing and location questions again and again instead of selling.' },
        { title: 'Generic chatbots frustrate', body: 'Button-only bots can’t follow your qualification or booking flow, so customers give up.' },
      ],
    },
    build: {
      title: 'What we build',
      fade: 'for your customer conversations.',
      items: [
        { title: 'WhatsApp AI agent', body: 'Built on your WhatsApp Business API account and trained on your products, pricing, FAQs and tone.' },
        { title: 'AI voice agents', body: 'Inbound agents that answer and route calls; outbound agents that follow up and book callbacks.' },
        { title: 'Lead qualification', body: 'Asks the right questions in the right order and scores each lead on your criteria.' },
        { title: 'Appointment booking', body: 'Checks your calendar and confirms bookings inside the chat.' },
        { title: 'Smart human handoff', body: 'Spots complex or high-value conversations and hands them to your team with the full history.' },
        { title: 'Multi-language replies', body: 'Replies in English, Hindi and more, switching from the customer’s first message.' },
      ],
    },
    faqs: [
      { q: 'Do we need a new WhatsApp number?', a: 'No. We can use your existing business number on the WhatsApp Business API, or help you register it.' },
      { q: 'What happens when the AI can’t answer?', a: 'It hands the conversation to a person on your team, with the full chat attached. You set when that happens.' },
      { q: 'How do we update what the AI knows?', a: 'We build an admin panel so your team can update FAQs, products and prices without code.' },
      { q: 'Is it compliant with WhatsApp’s Business Policy?', a: 'Yes. We follow Meta’s policy: approved templates for outbound messages and opt-in/opt-out handling.' },
      { q: 'What does WhatsApp itself charge?', a: 'Meta charges for WhatsApp Business messages at its published rates. Those fees are billed by Meta to your account, separately from our work.' },
    ],
  },
  {
    key: 'automation',
    kind: 'custom',
    route: '/custom/automation',
    name: 'Workflow automation',
    short: 'Workflow automation',
    icon: Workflow,
    art: 'workflow',
    card: 'Connects your tools and removes repetitive tasks: data entry, invoices, reports, alerts.',
    seoTitle: 'Workflow Automation Services for Business',
    seoDescription: 'Workflow automation that connects your tools and removes repetitive work — data entry, invoices, reports and alerts — with error handling built in. 4ARKS, Bhopal.',
    pill: 'Workflow Automation',
    headline: ['Stop Doing', 'the Same Task Twice.'],
    sub: 'We connect the tools you already use and automate the repetitive work between them — data entry, invoices, reports and alerts.',
    problem: {
      title: 'Your team is copying',
      fade: 'data between tools.',
      items: [
        { title: 'Typed twice, wrong once', body: 'The same details go into a form, a sheet and a CRM by hand — and mistakes creep in.' },
        { title: 'Tasks slip through', body: 'Invoices, reminders and reports depend on someone remembering to do them.' },
        { title: 'Silent breakages', body: 'When a patchwork of tools fails, nobody notices until something important is missing.' },
      ],
    },
    build: {
      title: 'What we build',
      fade: 'to remove the busywork.',
      items: [
        { title: 'Connected tools', body: 'Google Workspace, Sheets, Slack, Razorpay, Shopify, WhatsApp and anything with an API, talking to each other.' },
        { title: 'Business logic', body: 'Conditions, branches, loops and AI routing — built for how your process really works.' },
        { title: 'Error handling', body: 'Retries and instant alerts on WhatsApp or Slack, so nothing breaks silently.' },
        { title: 'Automated reports', body: 'Data pulled, formatted and sent to the right people on a schedule.' },
        { title: 'Real-time triggers', body: 'A payment, form or booking kicks off the next steps automatically.' },
        { title: 'Data kept in sync', body: 'Records stay the same across tools without manual export and import.' },
      ],
    },
    faqs: [
      { q: 'Can you automate the tools we already use?', a: 'Usually, yes. If a tool has an API or webhook, we can connect it. We confirm this in the workflow study.' },
      { q: 'Can you move our existing automations?', a: 'Yes. We rebuild existing automations with proper error handling and test them before switching over.' },
      { q: 'How technical does our team need to be?', a: 'Not very. Workflows are documented and visual, and anything complex is handled by us or any developer.' },
      { q: 'What happens if something fails?', a: 'Your team gets an alert straight away, and failed runs can be retried so nothing is lost.' },
      { q: 'Where does it run?', a: 'On hosting set up for you. Running costs depend on volume, and we explain them before we build.' },
    ],
  },
  {
    key: 'web-apps',
    kind: 'custom',
    route: '/custom/web-apps',
    name: 'Web & mobile apps',
    short: 'Web & mobile apps',
    icon: Globe2,
    art: 'web',
    card: 'Fast websites, portals and apps on React and Next.js.',
    seoTitle: 'Website & Web App Development in Bhopal',
    seoDescription: 'Fast websites, customer portals and web apps built on React and Next.js — designed to bring in business, with full code ownership. 4ARKS, Bhopal.',
    pill: 'Web & Mobile Apps',
    headline: ['Websites and Apps', 'Built to Bring In Business.'],
    sub: 'Fast websites, portals and apps on React and Next.js — designed around one goal per page, and handed over with the code.',
    problem: {
      title: 'Template sites look like',
      fade: 'everyone else’s.',
      items: [
        { title: 'Locked to a platform', body: 'Builder sites are hard to move, and their themes and plugins tie you to one vendor.' },
        { title: 'Template compromise', body: 'Templates are made for a generic business, so you hit limits as soon as you need something specific.' },
        { title: 'Slow pages lose visitors', body: 'Heavy sites load slowly on phones, and visitors leave before they see your offer.' },
      ],
    },
    build: {
      title: 'What we build',
      fade: 'for speed and conversions.',
      items: [
        { title: 'React / Next.js', body: 'A clean, documented codebase with fast loading and search-friendly pages.' },
        { title: 'Conversion-first design', body: 'Every page built around one action — a form, a call, a WhatsApp message.' },
        { title: 'Portals and dashboards', body: 'Customer and staff portals with login, data and admin built in.' },
        { title: 'Content you can edit', body: 'An admin panel for blogs, pages and listings — no developer needed for updates.' },
        { title: 'SEO foundation', body: 'Proper titles, structured data, sitemap and fast mobile performance from day one.' },
        { title: 'Every screen size', body: 'Designed for phones first, then tablets and desktops.' },
      ],
    },
    faqs: [
      { q: 'Can you redesign our existing website?', a: 'Yes. We can keep your content and branding and rebuild it, or design from scratch.' },
      { q: 'Can you build an online store?', a: 'Yes. We build stores with Razorpay or Stripe payments, or a custom front end on Shopify.' },
      { q: 'How do we update content after launch?', a: 'Through an admin panel we build for you. Bigger changes can be made by us or any React developer.' },
      { q: 'Where is the website hosted?', a: 'Usually on Vercel, or any host you prefer. Hosting is billed to your account.' },
      { q: 'Can you build mobile apps too?', a: 'Yes. We build installable web apps and, where needed, mobile apps — scoped in the strategy call.' },
    ],
  },
  {
    key: 'institutions',
    kind: 'custom',
    route: '/custom/institutions',
    name: 'Institutions & government',
    short: 'Institutions',
    icon: Landmark,
    art: 'institutions',
    card: 'Asset tracking, data systems and dashboards for colleges, departments and public bodies.',
    seoTitle: 'Digital Systems for Institutions & Government',
    seoDescription: 'Asset tracking, record systems and live dashboards for colleges, departments and public bodies — replacing paper registers with software. 4ARKS, Bhopal.',
    pill: 'Institutions & Government',
    headline: ['Paper Registers', 'to Live Dashboards.'],
    sub: 'Digital systems for colleges, departments and public bodies — every asset, record and request tracked in one place.',
    problem: {
      title: 'Important records still',
      fade: 'live on paper.',
      items: [
        { title: 'Registers go missing', body: 'Assets and records are written in registers that are slow to search and easy to lose.' },
        { title: 'No live picture', body: 'Heads of department wait days for a report that should take seconds.' },
        { title: 'Requests get stuck', body: 'Approvals move by hand from desk to desk, with no way to see where they are.' },
      ],
    },
    build: {
      title: 'What we build',
      fade: 'for institutions.',
      items: [
        { title: 'Asset tracking', body: 'Every asset tagged, located and tracked through its life, with a full history.' },
        { title: 'Record systems', body: 'Searchable digital records in place of paper registers.' },
        { title: 'Live dashboards', body: 'Up-to-date numbers for leadership, without waiting for manual reports.' },
        { title: 'Request workflows', body: 'Approvals that move automatically, with status visible to everyone involved.' },
        { title: 'Role-based access', body: 'Each department and role sees only what it should.' },
        { title: 'Training and support', body: 'Rollout, staff training and a yearly care plan.' },
      ],
    },
    faqs: [
      { q: 'Can the system run on our own servers?', a: 'Yes. We can deploy to your infrastructure or a cloud provider you approve.' },
      { q: 'Can you digitise our existing registers?', a: 'Yes. Moving existing records into the new system is planned during the workflow study.' },
      { q: 'Who can see the data?', a: 'Access is role-based, so each department and person sees only what they need.' },
      { q: 'Do you provide training?', a: 'Yes. Rollout includes hands-on training, and a care plan covers ongoing support.' },
    ],
  },
  {
    key: 'branding',
    kind: 'growth',
    route: '/growth/branding',
    name: 'Branding & design',
    short: 'Branding & design',
    icon: Palette,
    art: 'brand',
    card: 'Logo, brand guide, brochures and social templates — all files handed over.',
    promise: 'A brand that looks as serious as the business.',
    included: ['Logo', 'Brand guide', 'Brochures', 'Social templates', 'All files handed over'],
    process: [
      { title: 'Discovery', body: 'Your values, audience, competitors and the look you want.' },
      { title: 'Direction', body: 'Moodboards and first concepts for you to choose from.' },
      { title: 'Design & refine', body: 'The chosen direction developed, with three rounds of refinement.' },
      { title: 'Handover', body: 'Every source file and export, plus a brand guide your team can use.' },
    ],
    seoTitle: 'Branding & Design Services in Bhopal',
    seoDescription: 'A brand that looks as serious as your business: logo, brand guide, brochures and social templates, with every source file handed over. 4ARKS, Bhopal.',
    pill: 'Branding & Design',
    headline: ['A Brand That Looks as Serious', 'as Your Business.'],
    sub: 'Logo, brand guide, brochures and social templates — designed as one system, with every source file handed over.',
    problem: {
      title: 'A logo alone',
      fade: 'isn’t a brand.',
      items: [
        { title: 'Scattered files', body: 'Your logo, deck and templates were made by different people and live in different accounts.' },
        { title: 'Inconsistent look', body: 'Without colour and type rules, every new design looks slightly different.' },
        { title: 'No source files', body: 'Without editable files, every small change means going back to whoever made it.' },
      ],
    },
    build: {
      title: 'What we design',
      fade: 'and hand over.',
      items: [
        { title: 'Logo design', body: 'Primary, secondary and small-size versions in SVG, PDF and PNG.' },
        { title: 'Brand guide', body: 'Colours, type, spacing and logo rules any designer can follow.' },
        { title: 'Brochures and decks', body: 'Print and presentation designs that match the brand.' },
        { title: 'Social templates', body: 'Editable templates for posts and reels covers.' },
        { title: 'Design system', body: 'A Figma library your web and app designers can build from.' },
        { title: 'All source files', body: 'Editable Figma files and every export, handed over.' },
      ],
    },
    faqs: [
      { q: 'Do we get the source files?', a: 'Yes. You receive the editable Figma files and every export.' },
      { q: 'Can we use the files in Canva?', a: 'Yes. We export PNG and SVG files that work in Canva or any editor.' },
      { q: 'How many revisions are included?', a: 'Three rounds of refinement during the concept stage.' },
      { q: 'Can you design our website too?', a: 'Yes. Our web team builds on the same brand guide and Figma library.' },
    ],
  },

  {
    key: 'seo-geo',
    kind: 'growth',
    route: '/growth/seo-geo',
    name: 'SEO & GEO',
    short: 'SEO & GEO',
    icon: Search,
    art: 'seo',
    card: 'Get found on Google and in AI answers — ChatGPT, Perplexity and Gemini.',
    promise: 'Get found on Google and in AI answers (ChatGPT, Perplexity, Gemini).',
    included: ['Google Business Profile', 'Local SEO', 'Content', 'AI-search visibility', 'Monthly ranking report'],
    seoTitle: 'SEO & GEO Services in Bhopal',
    seoDescription: 'Get found on Google and in AI answers like ChatGPT, Perplexity and Gemini — Google Business Profile, local SEO, content and a monthly ranking report. 4ARKS, Bhopal.',
    pill: 'SEO & GEO',
    headline: ['Get Found on Google', 'and in AI Answers.'],
    sub: 'When a customer searches for what you sell — on Google, Maps or an AI assistant — your business should be the answer.',
    problem: {
      title: 'Customers search first.',
      fade: 'Are you there?',
      items: [
        { title: 'Invisible on Maps', body: 'An incomplete Google Business Profile means nearby customers find your competitor first.' },
        { title: 'Missing from AI answers', body: 'More people ask ChatGPT, Perplexity and Gemini for recommendations — and AI tools only mention businesses they can read about.' },
        { title: 'No idea what works', body: 'Without a report, you can’t tell whether your website and listings are bringing in anything at all.' },
      ],
    },
    build: {
      title: 'What we do',
      fade: 'every month.',
      items: [
        { title: 'Google Business Profile', body: 'A complete, active profile with the right categories, photos, posts and review replies.' },
        { title: 'Local SEO', body: 'Your business listed consistently and optimised for searches in your city and area.' },
        { title: 'Content', body: 'Pages and posts that answer what your customers actually search for.' },
        { title: 'AI-search visibility (GEO)', body: 'Clear, structured information about your business that AI assistants can find and quote.' },
        { title: 'Technical fixes', body: 'Speed, titles, structured data and indexing issues on your website, fixed.' },
        { title: 'Monthly ranking report', body: 'Where you rank, what changed and what we will do next — in plain words.' },
      ],
    },
    faqs: [
      { q: 'What is GEO?', a: 'Generative engine optimisation: making your business easy for AI assistants like ChatGPT, Perplexity and Gemini to find, understand and recommend.' },
      { q: 'How long until we see results?', a: 'Search results build over months, not days. You get a monthly report so you can see what is changing.' },
      { q: 'Do you guarantee a #1 ranking?', a: 'No. Nobody can honestly guarantee rankings. We guarantee the work, and we report on it every month.' },
      { q: 'Do I need a new website?', a: 'Not always. We start with an audit and only recommend a rebuild if your current site holds you back.' },
    ],
  },
  {
    key: 'social-media',
    kind: 'growth',
    route: '/growth/social-media',
    name: 'Social media',
    short: 'Social media',
    icon: Megaphone,
    art: 'social',
    card: 'A consistent brand on Instagram, Facebook and LinkedIn.',
    promise: 'A consistent brand on Instagram, Facebook and LinkedIn.',
    included: ['Content calendar', 'Posts and reels', 'Captions', 'Community replies'],
    seoTitle: 'Social Media Management in Bhopal',
    seoDescription: 'A consistent brand on Instagram, Facebook and LinkedIn — content calendar, posts and reels, captions and community replies. 4ARKS, Bhopal.',
    pill: 'Social Media',
    headline: ['A Consistent Brand,', 'Every Week.'],
    sub: 'A monthly content calendar, posts and reels, captions and replies — so your business shows up on Instagram, Facebook and LinkedIn without you chasing it.',
    problem: {
      title: 'Posting stops',
      fade: 'when the business gets busy.',
      items: [
        { title: 'On and off', body: 'A burst of posts, then weeks of silence — and followers forget you.' },
        { title: 'Nothing looks the same', body: 'Every post is made in a hurry, so the brand looks different each time.' },
        { title: 'Messages go unanswered', body: 'Comments and DMs sit for days, and interested people move on.' },
      ],
    },
    build: {
      title: 'What we do',
      fade: 'every month.',
      items: [
        { title: 'Content calendar', body: 'A month of posts planned around your offers, seasons and launches.' },
        { title: 'Posts and reels', body: 'Designed and edited to match your brand.' },
        { title: 'Captions', body: 'Clear captions with the right hashtags and calls to action.' },
        { title: 'Community replies', body: 'Comments and messages answered or routed to your team.' },
        { title: 'Monthly report', body: 'What was posted, what worked and what we will try next.' },
      ],
    },
    faqs: [
      { q: 'Which platforms do you manage?', a: 'Instagram, Facebook and LinkedIn. We pick the right mix for your business.' },
      { q: 'Do we approve posts before they go out?', a: 'Yes. You see the content calendar and can approve or change posts before publishing.' },
      { q: 'Do you shoot photos and videos?', a: 'We work with your existing photos and footage and tell you what to capture. On-site shoots can be scoped separately.' },
      { q: 'Can we start with just one platform?', a: 'Yes. Many businesses start with Instagram and add others later.' },
    ],
  },
  {
    key: 'ads',
    kind: 'growth',
    route: '/growth/ads',
    name: 'Performance ads',
    short: 'Performance ads',
    icon: Target,
    art: 'ads',
    card: 'Google and Meta ads with leads you can track.',
    promise: 'Leads at a cost you can track.',
    included: ['Google and Meta ads', 'Landing pages', 'Lead tracking into your CRM'],
    seoTitle: 'Google & Meta Ads Management in Bhopal',
    seoDescription: 'Google and Meta ads with landing pages and lead tracking into your CRM — so you know what each lead costs. 4ARKS, Bhopal.',
    pill: 'Performance Ads',
    headline: ['Leads at a Cost', 'You Can Track.'],
    sub: 'Google and Meta ads, landing pages built to convert, and every lead tracked into your CRM — so you know exactly what you are paying for.',
    problem: {
      title: 'Ad money goes out.',
      fade: 'Where do the leads go?',
      items: [
        { title: 'Boosted posts, no plan', body: 'Boosting posts spends money, but rarely brings leads you can follow up.' },
        { title: 'Leads get lost', body: 'Leads from ad forms sit in a spreadsheet or inbox, and nobody calls them in time.' },
        { title: 'No idea of the cost per lead', body: 'Without tracking, you can’t tell which ad or campaign is worth paying for.' },
      ],
    },
    build: {
      title: 'What we do',
      fade: 'every month.',
      items: [
        { title: 'Google ads', body: 'Search and local campaigns for people already looking for what you sell.' },
        { title: 'Meta ads', body: 'Facebook and Instagram campaigns and lead forms for launches and offers.' },
        { title: 'Landing pages', body: 'Fast pages built around one action — a form, a call or a WhatsApp message.' },
        { title: 'Lead tracking', body: 'Every lead sent into your CRM — including Syncic, Dsync or RentDesk — with its source.' },
        { title: 'Monthly report', body: 'Spend, leads and cost per lead, and what we will change next month.' },
      ],
    },
    faqs: [
      { q: 'Is the ad budget included?', a: 'No. Your ad spend is paid directly to Google and Meta. Our retainer covers managing the campaigns.' },
      { q: 'Can leads go straight into our CRM?', a: 'Yes. We connect ad lead forms and landing pages to your CRM, including our own apps.' },
      { q: 'Do you guarantee a number of leads?', a: 'No. Results depend on your offer, market and budget. We report spend, leads and cost per lead every month.' },
      { q: 'What budget should we start with?', a: 'It depends on your city and industry. We suggest a starting budget after the free growth audit.' },
    ],
  },
];

export const customSolutions = solutions.filter((s) => s.kind === 'custom');
export const getSolution = (key: string) => solutions.find((s) => s.key === key)!;

/** Growth services in menu order (website plan). */
export const growthServices = ['seo-geo', 'social-media', 'ads', 'branding'].map((k) => solutions.find((s) => s.key === k)!);

/** How a growth retainer works (website plan). */
export const growthProcess = [
  { title: 'Audit', body: 'We check your Google profile, reviews, website speed and social presence.' },
  { title: 'Plan', body: 'A clear plan for the next three months, agreed with you.' },
  { title: 'Monthly execution', body: 'We do the work every month — content, listings, posts or ads.' },
  { title: 'Monthly report', body: 'What changed, what worked and what comes next, in plain words.' },
];
