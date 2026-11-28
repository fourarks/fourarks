import type { LucideIcon } from 'lucide-react';
import { Building2, GraduationCap, Car, Utensils, Stethoscope, Hotel } from 'lucide-react';
import type { ProductKey } from './products';
import type { VisualKey } from '../components/site/visuals';

/**
 * Industry pages (website plan, "Industries"): each bundles the right App,
 * Custom options and Growth services for one industry. They are the main
 * search entry point, so headlines use the words an owner would search.
 */
export interface Industry {
  key: string;
  route: string;
  name: string; // menu name
  icon: LucideIcon;
  art: VisualKey;
  seoTitle: string;
  seoDescription: string;
  headline: [string, string];
  sub: string;
  problems: { title: string; body: string }[];
  app: Exclude<ProductKey, 'applypilot'> | null;
  custom: { title: string; items: string[] };
  growth: { title: string; items: string[]; route: string };
  faqs: { q: string; a: string }[];
}

export const industries: Industry[] = [
  {
    key: 'real-estate',
    route: '/industries/real-estate',
    name: 'Real estate',
    icon: Building2,
    art: 'dsync',
    seoTitle: 'Real Estate CRM & Software for Builders and Brokers',
    seoDescription: 'Software for builders, developers and brokers: a real estate CRM for leads and site visits, custom multi-project systems, and lead ads for launches. 4ARKS, Bhopal.',
    headline: ['Every Property Lead,', 'Followed Up to the Booking.'],
    sub: 'For builders, developers and brokers who get leads from portals, ads and calls — and lose too many before the site visit.',
    problems: [
      { title: 'Leads in five places', body: 'Portal leads, ad leads and phone enquiries sit in different inboxes and sheets.' },
      { title: 'Site visits slip', body: 'Visits aren’t confirmed or reminded, so buyers don’t turn up — or go elsewhere.' },
      { title: 'Follow-ups go cold', body: 'By the time someone calls back, the buyer has already booked another project.' },
    ],
    app: 'dsync',
    custom: { title: 'When you need more than an app', items: ['Multi-project CRM across sites and teams', 'Channel-partner portal for brokers', 'Inventory and booking system', 'WhatsApp agent that answers project questions'] },
    growth: { title: 'Fill your next launch', items: ['Lead ads for project launches', 'Landing pages per project', 'Every lead tracked into your CRM'], route: '/growth/ads' },
    faqs: [
      { q: 'Do you have a ready-made real estate CRM?', a: 'Yes — Dsync, our real estate CRM for leads and site visits, is launching soon. Book a demo to see it.' },
      { q: 'Can you build a CRM for many projects?', a: 'Yes. A multi-project CRM or channel-partner portal is built through 4ARKS Custom, around how your sales team works.' },
      { q: 'Can ad leads go straight into the CRM?', a: 'Yes. Leads from Meta and Google ads can be sent straight into your CRM with their source.' },
    ],
  },
  {
    key: 'coaching',
    route: '/industries/coaching',
    name: 'Coaching & ed-tech',
    icon: GraduationCap,
    art: 'syncic',
    seoTitle: 'CRM & Software for Coaching Institutes',
    seoDescription: 'Software for coaching institutes and ed-tech: Syncic CRM for enquiries and admissions, custom student portals and fee ERPs, and admission-season ads. 4ARKS, Bhopal.',
    headline: ['Fill More Seats', 'Without More Calls.'],
    sub: 'For coaching institutes and ed-tech teams whose enquiries come from everywhere — and slip away before admission.',
    problems: [
      { title: 'Enquiries in notebooks', body: 'Calls, walk-ins and ad enquiries are written down in different places and forgotten.' },
      { title: 'Counsellors forget to call back', body: 'Without reminders, students join another institute before anyone follows up.' },
      { title: 'No view of seats and fees', body: 'It’s hard to see which batches still have seats and which fees are due.' },
    ],
    app: 'syncic',
    custom: { title: 'When you need more than an app', items: ['Student portal for notes, tests and attendance', 'Fee and batch ERP across branches', 'Parent updates on WhatsApp', 'Reports for owners and branch heads'] },
    growth: { title: 'Win admission season', items: ['Admission-season ads', 'Local SEO and Google Business Profile', 'Leads tracked into Syncic'], route: '/growth/ads' },
    faqs: [
      { q: 'What is the best CRM for a coaching institute?', a: 'One built for admissions. Syncic captures every enquiry, reminds counsellors to follow up, and shows fees and batches in one place.' },
      { q: 'Can you build a student portal?', a: 'Yes. Student portals and fee or batch ERPs are built through 4ARKS Custom.' },
      { q: 'Can you help us get more enquiries?', a: 'Yes. Admission-season ads and local SEO bring enquiries in — and they land straight in Syncic.' },
    ],
  },
  {
    key: 'rentals',
    route: '/industries/rentals',
    name: 'Car & bike rentals',
    icon: Car,
    art: 'rentdesk',
    seoTitle: 'Car & Bike Rental Software',
    seoDescription: 'Software for car and bike rental agencies: RentDesk for bookings, vehicles, documents and deposits, custom multi-branch fleet systems, and local SEO. 4ARKS, Bhopal.',
    headline: ['No More Registers.', 'No More Missed Returns.'],
    sub: 'For car and bike rental agencies still running bookings, documents and deposits from a register.',
    problems: [
      { title: 'Double bookings', body: 'Two customers are promised the same vehicle because the register wasn’t updated.' },
      { title: 'Documents everywhere', body: 'ID and licence copies are in drawers and phones, not with the booking.' },
      { title: 'Missed returns and deposits', body: 'It’s easy to lose track of who is due back and whose deposit to return.' },
    ],
    app: 'rentdesk',
    custom: { title: 'When you need more than an app', items: ['Multi-branch fleet system', 'Online booking for customers', 'Maintenance and service tracking', 'Owner dashboard across branches'] },
    growth: { title: 'Get found by renters nearby', items: ['Google Business Profile', 'Local SEO', 'Review requests after every rental'], route: '/growth/seo-geo' },
    faqs: [
      { q: 'Is there software for car and bike rental agencies?', a: 'Yes — RentDesk. It runs bookings, vehicle availability, customer documents, deposits and return reminders from one screen.' },
      { q: 'We have several branches. Will it work?', a: 'For a multi-branch fleet system, 4ARKS Custom builds it around how your branches work.' },
      { q: 'How do renters find us online?', a: 'A complete Google Business Profile and local SEO help people searching nearby find you first.' },
    ],
  },
  {
    key: 'restaurants-retail',
    route: '/industries/restaurants-retail',
    name: 'Restaurants & retail',
    icon: Utensils,
    art: 'web',
    seoTitle: 'Software & Marketing for Restaurants, Cafés and Retail',
    seoDescription: 'Custom ordering and loyalty tools for restaurants, cafés and retail shops, plus social media and local SEO to bring in more customers. 4ARKS, Bhopal.',
    headline: ['More Repeat Customers,', 'Less Manual Work.'],
    sub: 'For restaurants, cafés and retail shops that want customers to come back — without adding more work for the team.',
    problems: [
      { title: 'Orders on scattered channels', body: 'Orders come by phone, WhatsApp and walk-in, and some get missed.' },
      { title: 'No way to bring people back', body: 'Regular customers aren’t remembered, rewarded or reminded.' },
      { title: 'Hard to find online', body: 'An outdated listing and quiet social pages lose customers to nearby competitors.' },
    ],
    app: null,
    custom: { title: 'What we can build', items: ['Ordering on WhatsApp or the web', 'Loyalty and repeat-visit rewards', 'Customer list with visit history', 'Simple stock and daily sales view'] },
    growth: { title: 'Bring in more customers', items: ['Social media content', 'Local SEO and Google Business Profile', 'Offers for festivals and seasons'], route: '/growth/social-media' },
    faqs: [
      { q: 'Do you have a ready app for restaurants?', a: 'Not yet. We build ordering and loyalty tools through 4ARKS Custom, sized to your shop.' },
      { q: 'Can customers order on WhatsApp?', a: 'Yes. We can build WhatsApp ordering that sends each order to your team.' },
      { q: 'Can you manage our Instagram?', a: 'Yes. Our social media service covers a content calendar, posts, reels and replies.' },
    ],
  },
  {
    key: 'clinics',
    route: '/industries/clinics',
    name: 'Clinics & healthcare',
    icon: Stethoscope,
    art: 'whatsapp',
    seoTitle: 'Appointment & Patient Follow-up Software for Clinics',
    seoDescription: 'Custom appointment and patient follow-up systems for clinics, with WhatsApp reminders, plus local SEO and review management. 4ARKS, Bhopal.',
    headline: ['Fewer Missed Appointments,', 'Better Patient Follow-up.'],
    sub: 'For clinics and healthcare practices that book by phone and lose patients between visits.',
    problems: [
      { title: 'Phones ring all day', body: 'Staff spend hours booking and rescheduling appointments by phone.' },
      { title: 'No-shows', body: 'Without reminders, patients forget appointments and slots go empty.' },
      { title: 'Follow-ups forgotten', body: 'Review visits and repeat check-ups depend on someone remembering to call.' },
    ],
    app: null,
    custom: { title: 'What we can build', items: ['Appointment booking and calendar', 'WhatsApp reminders before each visit', 'Patient follow-up schedule', 'Front-desk dashboard'] },
    growth: { title: 'Be the clinic people find', items: ['Local SEO and Google Business Profile', 'Review requests and replies', 'Monthly ranking report'], route: '/growth/seo-geo' },
    faqs: [
      { q: 'Can patients get WhatsApp reminders?', a: 'Yes. Appointment and follow-up reminders can go out on WhatsApp automatically.' },
      { q: 'How is patient data protected?', a: 'Access is role-based, data is encrypted and backed up, and the system can run on infrastructure you control.' },
      { q: 'Can you help us get more reviews?', a: 'Yes. Our local SEO work includes review requests and replies on your Google profile.' },
    ],
  },
  {
    key: 'hospitality',
    route: '/industries/hospitality',
    name: 'Hotels, resorts & venues',
    icon: Hotel,
    art: 'crm',
    seoTitle: 'Booking & Enquiry Software for Hotels, Resorts and Venues',
    seoDescription: 'Custom booking and enquiry systems for hotels, resorts and event venues, plus social, ads and wedding-season campaigns. 4ARKS, Bhopal.',
    headline: ['Every Enquiry Answered,', 'Every Date Tracked.'],
    sub: 'For hotels, resorts and venues that juggle enquiries, quotes and dates across calls, WhatsApp and spreadsheets.',
    problems: [
      { title: 'Enquiries pile up', body: 'Wedding and event enquiries arrive at all hours and wait too long for a reply.' },
      { title: 'Dates in a spreadsheet', body: 'Availability lives in a sheet, so double bookings and missed holds happen.' },
      { title: 'Quotes go unanswered', body: 'Guests receive a quote, hear nothing more, and book elsewhere.' },
    ],
    app: null,
    custom: { title: 'What we can build', items: ['Booking and enquiry system', 'Availability calendar for rooms and halls', 'Quote follow-ups on WhatsApp', 'Owner view of bookings and payments'] },
    growth: { title: 'Fill the season', items: ['Social media for your property', 'Ads for wedding season', 'Wedding and event campaigns'], route: '/growth/ads' },
    faqs: [
      { q: 'Do you have a ready app for hotels?', a: 'Not yet. We build booking and enquiry systems for hotels, resorts and venues through 4ARKS Custom.' },
      { q: 'Can enquiries be answered at night?', a: 'Yes. A WhatsApp agent can answer common questions and capture enquiry details any time.' },
      { q: 'Can you run ads for wedding season?', a: 'Yes. Our ads service runs seasonal campaigns and tracks every enquiry.' },
    ],
  },
];

export const getIndustry = (key: string) => industries.find((i) => i.key === key)!;
