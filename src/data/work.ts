/**
 * Case studies for the Work page (website plan, "Work").
 *
 * RULE: add an entry only after the client has approved it in writing.
 * Results must be numbers the client confirms. Until the first entry exists,
 * /work shows an honest "coming soon" state, is hidden from search engines and
 * stays out of the main menu.
 *
 * First candidates from the plan: the first Syncic and RentDesk clients, the
 * Virasat Palace growth work, and the college asset-tracking system.
 *
 * Example entry:
 * {
 *   slug: 'client-name',
 *   client: 'Client Name',
 *   industry: 'Coaching & ed-tech',
 *   city: 'Bhopal',
 *   segment: 'Apps',                // 'Apps' | 'Custom' | 'Growth'
 *   delivered: 'Syncic set up for 3 branches',
 *   problem: 'In the owner’s words…',
 *   built: ['What we built, point 1', 'Point 2'],
 *   screenshots: ['/work/client-name-1.webp'], // files in public/work/
 *   results: [['120', 'enquiries tracked in month one']], // client-confirmed only
 *   quote: { text: '…', name: 'Owner Name', role: 'Founder', photo: '/work/owner.webp' },
 *   approved: '2026-12-01',        // date of the client's written OK
 * },
 */
export type Segment = 'Apps' | 'Custom' | 'Growth';

export interface CaseStudy {
  slug: string;
  client: string;
  industry: string;
  city: string;
  segment: Segment;
  delivered: string;
  problem: string;
  built: string[];
  screenshots: string[];
  results: [string, string][];
  quote?: { text: string; name: string; role: string; photo?: string };
  approved: string;
}

export const caseStudies: CaseStudy[] = [];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
