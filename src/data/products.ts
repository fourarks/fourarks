/**
 * 4ARKS Apps — ready-made software on a setup fee + monthly plan.
 * Content follows the "Product pages" table in the 4ARKS Website Plan.
 *
 * IMPORTANT (plan rule): every feature must match what the product does today.
 * The product owner checks each page before it goes live.
 */
export type ProductKey = 'syncic' | 'dsync' | 'rentdesk' | 'applypilot';
export type ProductStatus = 'Live' | 'Beta' | 'Coming soon';

export interface Product {
  key: ProductKey;
  name: string;
  route: string | null; // null = no page yet
  industry: string;
  category: string; // e.g. "CRM for Coaching"
  productLine: string; // e.g. "Admissions & Follow-ups"
  status: ProductStatus;
  benefit: string; // one line
  whoFor: string;
  seoTitle: string;
  seoDescription: string;
  headline: [string, string]; // [line 1, faded line 2]
  sub: string;
  whatIs: string; // GEO: plain-language "What is X?" paragraph
  audiences: string[];
  problems: { title: string; quote: string }[];
  features: { title: string; body: string }[];
  steps: { title: string; body: string }[];
  pricing: string;
  faqs: { q: string; a: string }[];
}

const included = 'Hosted by us, WhatsApp-ready, setup help, team training and support are included with every plan.';

export const products: Product[] = [
  {
    key: 'syncic',
    name: 'Syncic',
    route: '/apps/syncic',
    industry: 'Education',
    category: 'CRM for Coaching',
    productLine: 'Admissions & Follow-ups',
    status: 'Live',
    benefit: 'No enquiry lost, from first call to admission.',
    whoFor: 'Coaching institutes and ed-tech teams',
    seoTitle: 'Syncic – CRM for Coaching Institutes',
    seoDescription: 'Syncic is a CRM for coaching institutes: capture every enquiry, get follow-up reminders, track counsellors and send WhatsApp messages. Made in Bhopal by 4ARKS.',
    headline: ['Every Enquiry, Followed Up', 'Until Admission.'],
    sub: 'Syncic keeps every student enquiry in one place and reminds your counsellors to follow up — so more enquiries turn into admissions.',
    whatIs: 'Syncic is a CRM (customer relationship management) app built for coaching institutes and ed-tech teams. It captures every student enquiry, reminds counsellors when to follow up, shows fees and batches in one view, and sends updates on WhatsApp — so no enquiry is forgotten between the first call and admission.',
    audiences: ['Coaching institutes', 'Test-prep centres', 'Tuition classes', 'Ed-tech teams'],
    problems: [
      { title: 'Enquiries get lost', quote: '“Enquiries come from calls, walk-ins and ads — half of them end up in a notebook nobody checks.”' },
      { title: 'Follow-ups are forgotten', quote: '“My counsellors mean to call back, but by the time they do, the student has joined somewhere else.”' },
      { title: 'No clear picture', quote: '“I can’t see which counsellor is converting and which batches still have seats.”' },
    ],
    features: [
      { title: 'Enquiry capture', body: 'Every enquiry — call, walk-in or online — lands in one list, so nothing lives in a notebook.' },
      { title: 'Follow-up reminders', body: 'Counsellors get reminded when to call back, so no student is left waiting.' },
      { title: 'Counsellor tracking', body: 'See who is following up and who is converting enquiries into admissions.' },
      { title: 'Fee and batch view', body: 'Fees and batch seats in one view, so you always know what is filled and what is due.' },
      { title: 'WhatsApp messages', body: 'Reach students and parents on the app they already use every day.' },
      { title: 'Set up for you', body: included },
    ],
    steps: [
      { title: 'Free demo', body: 'We show Syncic working on a coaching institute like yours.' },
      { title: 'Setup with your data', body: 'We add your courses, batches and team, and import your current enquiries.' },
      { title: 'Team training', body: 'Your counsellors learn the app in a short session.' },
      { title: 'Daily use', body: 'Enquiries, reminders and follow-ups run every day on a monthly plan.' },
    ],
    pricing: 'Price shared in demo',
    faqs: [
      { q: 'Do my counsellors need technical knowledge?', a: 'No. If your team can use WhatsApp, they can use Syncic. We set it up and train your staff.' },
      { q: 'Can I import the enquiries I already have?', a: 'Yes. We help you bring in your existing enquiry list during setup.' },
      { q: 'Does Syncic send WhatsApp messages?', a: 'Yes. Syncic is WhatsApp-ready, so you can reach students and parents where they already reply.' },
      { q: 'Where is my data stored?', a: 'Syncic is hosted by 4ARKS on secure cloud servers. Your institute’s data stays yours.' },
      { q: 'What if we outgrow Syncic?', a: 'We can build a custom system around your exact process — student portal, fee ERP and more — through 4ARKS Custom.' },
    ],
  },
  {
    key: 'dsync',
    name: 'Dsync',
    route: '/apps/dsync',
    industry: 'Real Estate',
    category: 'CRM for Real Estate',
    productLine: 'Leads & Site Visits',
    status: 'Coming soon',
    benefit: 'No site-visit lead goes cold.',
    whoFor: 'Builders, developers and brokers',
    seoTitle: 'Dsync – Real Estate CRM for Builders & Brokers',
    seoDescription: 'Dsync is a real estate CRM: capture leads from portals and ads, schedule site visits, get follow-up reminders and track your team. By 4ARKS, Bhopal.',
    headline: ['Every Property Lead,', 'Followed Up on Time.'],
    sub: 'Dsync takes every property lead from enquiry to site visit to booking, and reminds your team before a lead goes cold.',
    whatIs: 'Dsync is a CRM app for builders, developers and brokers. It collects leads from property portals and ads, schedules site visits, reminds the team to follow up, shows available inventory and tracks each salesperson — from enquiry to site visit to booking, in one place.',
    audiences: ['Builders', 'Developers', 'Channel partners', 'Brokers'],
    problems: [
      { title: 'Leads from everywhere', quote: '“Leads come from portals, ads and calls — and they sit in five different places.”' },
      { title: 'Site visits slip', quote: '“A buyer asks for a site visit and nobody confirms it in time.”' },
      { title: 'Follow-ups go cold', quote: '“By the time my team calls back, the buyer has booked somewhere else.”' },
    ],
    features: [
      { title: 'Lead capture', body: 'Leads from property portals and ads arrive in one list, ready to call.' },
      { title: 'Site-visit scheduling', body: 'Plan and confirm site visits without a back-and-forth on calls.' },
      { title: 'Follow-up reminders', body: 'Your team is reminded before a lead goes cold.' },
      { title: 'Inventory view', body: 'See which units are available while you talk to a buyer.' },
      { title: 'Team tracking', body: 'Know who is following up and which leads are moving to booking.' },
      { title: 'Set up for you', body: included },
    ],
    steps: [
      { title: 'Free demo', body: 'We show Dsync on a project like yours.' },
      { title: 'Setup with your data', body: 'We add your projects, inventory, team and lead sources.' },
      { title: 'Team training', body: 'Your sales team learns the app in a short session.' },
      { title: 'Daily use', body: 'Leads, visits and follow-ups run every day on a monthly plan.' },
    ],
    pricing: 'Price shared in demo',
    faqs: [
      { q: 'Which lead sources can Dsync bring in?', a: 'Dsync is built to collect leads from property portals and ads into one list. We confirm your exact sources in the demo.' },
      { q: 'Can my sales team use it on their phones?', a: 'Yes. Dsync works in the browser on phone and laptop.' },
      { q: 'Do I need technical knowledge?', a: 'No. We set it up with your projects and train your team.' },
      { q: 'When is Dsync available?', a: 'Dsync is launching soon. Book a demo and we will show you the product and the launch timeline.' },
      { q: 'We run many projects and channel partners — is Dsync enough?', a: 'For a multi-project CRM or a channel-partner portal, 4ARKS Custom can build it around your process.' },
    ],
  },
  {
    key: 'rentdesk',
    name: 'RentDesk',
    route: '/apps/rentdesk',
    industry: 'Mobility',
    category: 'Rental Management',
    productLine: 'Bookings & Fleet',
    status: 'Live',
    benefit: 'Bookings, vehicles and payments — without the register.',
    whoFor: 'Car and bike rental agencies',
    seoTitle: 'RentDesk – Car & Bike Rental Software',
    seoDescription: 'RentDesk is rental software for car and bike rental agencies: booking calendar, vehicle availability, customer documents, deposits and return reminders. By 4ARKS.',
    headline: ['Run Your Rental Agency', 'From One Screen.'],
    sub: 'RentDesk tracks every booking, vehicle and payment — so you can stop writing registers and stop missing returns.',
    whatIs: 'RentDesk is rental management software for car and bike rental agencies. It shows a booking calendar and live vehicle availability, stores customer documents, records payments and deposits, and sends return reminders — replacing the paper register with one screen.',
    audiences: ['Car rental agencies', 'Bike rental agencies', 'Self-drive fleets', 'Multi-vehicle owners'],
    problems: [
      { title: 'The register', quote: '“Every booking is in a register — finding one takes ten minutes.”' },
      { title: 'Double bookings', quote: '“Two customers turn up for the same car because nobody updated the book.”' },
      { title: 'Missed returns and deposits', quote: '“I lose track of who has paid the deposit and when a vehicle is due back.”' },
    ],
    features: [
      { title: 'Booking calendar', body: 'See every booking on one calendar, so a vehicle is never promised twice.' },
      { title: 'Vehicle availability', body: 'Know which car or bike is free right now, before you say yes.' },
      { title: 'Customer documents', body: 'ID and licence details stored with each booking, not in a drawer.' },
      { title: 'Payments and deposits', body: 'Record what is paid, what is due and which deposits to return.' },
      { title: 'Return reminders', body: 'Get reminded when a vehicle is due back, so no return is missed.' },
      { title: 'Set up for you', body: included },
    ],
    steps: [
      { title: 'Free demo', body: 'We show RentDesk on an agency like yours.' },
      { title: 'Setup with your fleet', body: 'We add your vehicles, rates and staff.' },
      { title: 'Team training', body: 'Your staff learns the app in a short session.' },
      { title: 'Daily use', body: 'Bookings, payments and returns run every day on a monthly plan.' },
    ],
    pricing: 'Price shared in demo',
    faqs: [
      { q: 'Does RentDesk work for both cars and bikes?', a: 'Yes. RentDesk is built for car and bike rental agencies.' },
      { q: 'Can I see which vehicles are free today?', a: 'Yes. Vehicle availability shows what is free before you confirm a booking.' },
      { q: 'Do I need a computer?', a: 'No. RentDesk works in the browser on phone and laptop.' },
      { q: 'How long does setup take?', a: 'We add your vehicles and team during setup and train your staff. We confirm the timeline in your demo.' },
      { q: 'We have many branches — will it fit?', a: 'For a multi-branch fleet system, 4ARKS Custom can build it around how your branches work.' },
    ],
  },
  {
    key: 'applypilot',
    name: 'Apply Pilot',
    route: '/apps/apply-pilot', // student tone, own page (not the business template)
    industry: 'Students',
    category: 'Job Applications',
    productLine: 'For students & freshers',
    status: 'Beta',
    benefit: 'Apply to more right-fit jobs in less time.',
    whoFor: 'College students and freshers',
    seoTitle: '', seoDescription: '', headline: ['', ''], sub: '', whatIs: '', audiences: [], problems: [], features: [], steps: [], pricing: '', faqs: [],
  },
];

export const businessProducts = products.filter((p) => p.key !== 'applypilot');
export const getProduct = (key: ProductKey) => products.find((p) => p.key === key)!;
