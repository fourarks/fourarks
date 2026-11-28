/**
 * Site-wide facts. Every page reads contact details from here, so a change
 * (domain email, office address, LinkedIn URL) is made once.
 *
 * TODO before launch (from the website plan): confirm the WhatsApp number,
 * switch to the domain email, add the Bhopal office address, LinkedIn company
 * page, Facebook, YouTube and Google Business Profile links.
 */
export const SITE = {
  name: '4ARKS',
  url: 'https://www.fourarks.live',
  brandLine: 'Creative. Technology. Growth.',
  descriptor: 'Less busywork. More business.',
  positioning: '4ARKS builds AI-native software that runs the daily work of Indian businesses, ready to use or built around you.',
  email: 'fourarksofficial@gmail.com', // plan: switch to hello@fourarks.live once the mailbox exists
  whatsappNumber: '919201799245', // digits only, used for wa.me links — confirm before launch
  whatsappDisplay: '+91 92017 99245',
  city: 'Bhopal',
  region: 'Madhya Pradesh',
  country: 'India',
  address: '', // plan: add the full Bhopal office address
  founded: '2026-01',
  social: {
    instagram: 'https://www.instagram.com/4arks__/',
    linkedin: '', // plan: link the real LinkedIn company page
    facebook: '',
    youtube: '',
  },
};

export const whatsappLink = (product?: string) => {
  const text = product ? `Hi 4ARKS, I want a demo of ${product}.` : 'Hi 4ARKS, I want a demo.';
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
};

/** Business types offered in every lead form (plan: name, WhatsApp, business type, one free-text line). */
export const BUSINESS_TYPES = [
  'Coaching / ed-tech',
  'Real estate',
  'Car or bike rental',
  'Restaurant, café or retail',
  'Clinic / healthcare',
  'Hotel, resort or venue',
  'Institution / government',
  'Agency / reseller',
  'Other',
];

/* Back-compat names used across components */
export const CONTACT_EMAIL = SITE.email;
export const WHATSAPP_URL = whatsappLink();
export const WHATSAPP_DISPLAY = SITE.whatsappDisplay;
export const INSTAGRAM_URL = SITE.social.instagram;
