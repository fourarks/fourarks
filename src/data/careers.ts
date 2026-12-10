/**
 * Careers content — from "4arks Careers Page: Tech Internships (Website Copy + Form)", 29 Nov 2026.
 *
 * The form closes by itself at CLOSES_AT (a countdown is shown until then).
 * To extend the deadline, move CLOSES_AT. To close early, set `applicationsOpen` to false.
 * The Apps Script has the same date (CAREERS_CLOSE) so late submissions are refused there too.
 */
export const applicationsOpen = false;

/** 11 December 2026, 12:00 AM India time (the start of 11 December). */
export const CLOSES_AT = '2026-12-11T00:00:00+05:30';
export const closesAtMs = Date.parse(CLOSES_AT);
export const closesLabel = '11 December 2026, 12:00 AM (IST)';

/** Open right now? Uses the visitor's clock, so the form closes at the deadline without a redeploy. */
export const isApplicationsOpen = (now = Date.now()) => applicationsOpen && now < closesAtMs;

export const internship = {
  validThrough: CLOSES_AT, // JobPosting markup: Google stops listing the jobs after this
  datePosted: '2026-11-30',
};

/** Shown in place of the form once applications close. */
export const afterClose = {
  title: 'Applications are now closed',
  lead: 'Thank you to everyone who applied. Our team is now reviewing every application carefully.',
  steps: [
    { title: 'Email update', body: 'Every applicant will get an email from us about their application. Please check your inbox, and your spam folder too.' },
    { title: 'Round 2: Task submission', body: 'Shortlisted applicants will receive a task by email, with clear instructions and a date to submit it.' },
    { title: 'Round 3: Interview', body: 'Applicants who clear the task will be invited to an interview, online or offline.' },
  ],
  end: 'Thank you for your interest in 4ARKS. Keep building, and all the best for the next rounds!',
};

export const aboutCompany =
  '4ARKS is a Bhopal-based technology company. We build custom software, AI automation and digital growth systems that help businesses across industries, from education and real estate to retail and hospitality, work smarter and grow faster.';

export const landing = {
  seoTitle: 'Careers at 4ARKS | Remote Tech Internships in India',
  seoDescription: 'Join 4ARKS, a Bhopal-based tech company. Apply for remote full stack, AI/ML and UI/UX internships and build software used by real clients.',
  h1: 'Remote Tech Internships at 4ARKS',
  lead: 'Build real software, not practice projects.',
  intro: `${aboutCompany} Our remote tech internships are open to students and fresh graduates from anywhere in India. You will ship work that real clients use, and the founders will mentor you directly. We hire only skilled candidates who can show real projects they have built.`,
  why: [
    { title: 'Work on live products', body: 'Your code and designs go into software that real businesses use every day.' },
    { title: 'Learn from the founders', body: 'A senior full-stack developer reviews your work every week.' },
    { title: 'Grow into a full-time role', body: 'Top performers get a Pre-Placement Offer (PPO).' },
    { title: 'Work from anywhere in India', body: 'The internship is 100% remote.' },
    { title: 'Get proof of your work', body: 'You receive an internship certificate, a letter of recommendation and real projects for your portfolio.' },
  ],
  hiring: [
    { title: 'Round 1: Apply online', body: 'Apply with your resume and GitHub or portfolio link before the deadline.' },
    { title: 'Round 2: Task submission', body: 'Shortlisted applicants get a task by email and submit it by the given date.' },
    { title: 'Round 3: Interview', body: 'Applicants who clear the task are interviewed, online or offline.' },
    { title: 'Offer and joining', body: 'Successful candidates receive a formal offer and joining details.' },
  ],
  faqs: [
    { q: 'Is the internship paid?', a: 'The first 2 months are a training phase with a performance-based stipend. Interns who meet their role targets move to a paid role, with salary based on performance.' },
    { q: 'Do I need to pay any fee?', a: 'No. 4ARKS never charges any fee for applying, training or joining.' },
    { q: 'Can I apply if I am still in college?', a: 'Yes, if you can work full-time for the full 2-month internship. Final-year students and fresh graduates are preferred.' },
    { q: 'Is it work from home?', a: 'Yes. The internship is 100% remote, and you can work from anywhere in India.' },
    { q: 'Do I need prior experience?', a: 'You do not need a previous job, but you must be skilled. Show at least one real project you built yourself; applications without one are not considered.' },
    { q: 'What are the working hours?', a: 'About 6–8 hours a day, Monday to Saturday, with flexible timings.' },
  ],
};

export const internshipDetails = [
  ['Location', '100% remote, work from home, anywhere in India'],
  ['Duration', '2-month training phase, then a performance review'],
  ['Stipend', 'Performance-based during training; paid role with salary based on performance after that'],
  ['Hours', 'About 6–8 hours a day, Monday to Saturday'],
  ['Perks', 'Certificate, letter of recommendation, founder mentorship, Pre-Placement Offer (PPO)'],
  ['No fees', '4ARKS never charges any fee for applying, training or joining.'],
] as const;

export type RoleKey = 'full-stack' | 'ai-ml' | 'ui-ux';

export interface Role {
  key: RoleKey;
  slug: string;
  route: string;
  title: string;
  short: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  tasks: string[];
  skills: string[];
  outcomes: string[];
  howToApply: string;
  identifier: string;
  schemaDescription: string;
  needs: { github: boolean; portfolio: boolean };
}

export const roles: Role[] = [
  {
    key: 'full-stack',
    slug: 'full-stack-developer-intern',
    route: '/careers/full-stack-developer-intern',
    title: 'Full Stack Developer Intern',
    short: 'Full Stack',
    seoTitle: 'Full Stack Developer Intern (Remote)',
    seoDescription: 'Remote full stack developer internship at 4ARKS. Build business software with React, Node.js and SQL. PPO for top performers.',
    intro: '4ARKS is hiring a Full Stack Developer Intern for a remote internship. You will build web applications, APIs and dashboards for business software that our clients use across industries. This full stack developer internship is open to students and fresh graduates from anywhere in India who are skilled in React, Node.js and SQL and have built real projects with them.',
    tasks: [
      'Build REST APIs and database schemas for assets, users, departments, leads and payments.',
      'Connect React screens to the backend, with login and role-based access.',
      'Write scripts that import existing data from Excel sheets and registers.',
      'Integrate WhatsApp, payment gateways, email/SMS and Google APIs.',
      'Fix bugs, write basic tests, and help with deployment and backups.',
    ],
    skills: [
      'JavaScript or TypeScript, React, and Node.js/Express (MERN or a similar stack).',
      'SQL databases (PostgreSQL or MySQL) and REST APIs.',
      'Git and GitHub, and the ability to work in an existing codebase.',
      'Good to have: Next.js, Supabase, Docker, Linux basics, QR/barcode libraries.',
    ],
    outcomes: ['Ship at least one complete module, tested and live.', 'Ship at least 3 features or client customisations in our client projects.'],
    howToApply: 'Click Apply Now and share your resume and GitHub link. Every applicant gets an email update after applications close. Round 2 is a task submission and Round 3 is an online or offline interview.',
    identifier: '4ARKS-INT-FS-01',
    schemaDescription:
      '<p>4ARKS is hiring a Full Stack Developer Intern for a 100% remote internship, open to candidates anywhere in India. You will build web applications and business software for clients across industries using React, Node.js and SQL.</p><ul><li>Build REST APIs and database schemas</li><li>Connect React screens to the backend</li><li>Integrate WhatsApp, payment and Google APIs</li></ul><p>2-month training phase with a performance-based stipend, then a paid role based on performance.</p>',
    needs: { github: true, portfolio: false },
  },
  {
    key: 'ai-ml',
    slug: 'ai-ml-engineer-intern',
    route: '/careers/ai-ml-engineer-intern',
    title: 'AI/ML Engineer Intern',
    short: 'AI/ML',
    seoTitle: 'AI/ML Engineer Intern (Remote)',
    seoDescription: 'Remote AI/ML internship at 4ARKS. Build LLM features, RAG and ML models for live business software in Python. Apply now, PPO for top performers.',
    intro: '4ARKS is hiring an AI/ML Engineer Intern for a remote internship. You will build AI features for live business software: LLM-powered features, smart predictions on business data, and automations that save time for our clients. This AI/ML internship is open to students and fresh graduates from anywhere in India who are skilled in Python and have built real AI or ML projects.',
    tasks: [
      'Build generative AI features with LLM APIs (OpenAI, Claude, Gemini) or open-source models, including prompt design and testing.',
      'Train machine learning models on business data, such as lead scoring and enquiry classification.',
      'Build RAG (retrieval) features so our products can answer questions from a client’s own data.',
      'Build automation workflows for WhatsApp, email and CRM triggers.',
      'Check AI outputs for accuracy, safety and cost.',
    ],
    skills: [
      'Python (required); JavaScript is a plus.',
      'Hands-on use of at least one LLM API, plus prompt engineering.',
      'Machine learning basics with scikit-learn or similar: training, evaluation, avoiding overfitting.',
      'REST APIs, webhooks and JSON.',
      'Good to have: LangChain or LlamaIndex, vector databases (pgvector, Pinecone, Chroma), FastAPI, n8n.',
    ],
    outcomes: ['Ship 2–3 AI features or automations that run in a live product.', 'Document each one with its prompt, model, monthly cost and limits.'],
    howToApply: 'Click Apply Now and share your resume and your GitHub link or an AI project you built. Every applicant gets an email update after applications close. Round 2 is a task submission and Round 3 is an online or offline interview.',
    identifier: '4ARKS-INT-AI-01',
    schemaDescription:
      '<p>4ARKS is hiring an AI/ML Engineer Intern for a 100% remote internship, open to candidates anywhere in India. You will build AI features for live business software in Python: LLM-powered features, machine learning models on business data and automations.</p><ul><li>Build generative AI features with LLM APIs</li><li>Train ML models such as lead scoring</li><li>Build RAG features and automation workflows</li></ul><p>2-month training phase with a performance-based stipend, then a paid role based on performance.</p>',
    needs: { github: true, portfolio: false },
  },
  {
    key: 'ui-ux',
    slug: 'ui-ux-frontend-developer-intern',
    route: '/careers/ui-ux-frontend-developer-intern',
    title: 'UI/UX & Frontend Developer Intern',
    short: 'UI/UX & Frontend',
    seoTitle: 'UI/UX & Frontend Developer Intern (Remote)',
    seoDescription: 'Remote UI/UX and frontend internship at 4ARKS. Design in Figma and build in React for live client projects. Portfolio required. Apply now.',
    intro: '4ARKS is hiring a UI/UX & Frontend Developer Intern for a remote internship. You will design screens in Figma and then build them in React for live business software used by our clients. This UI/UX and frontend developer internship is open to students and fresh graduates from anywhere in India who are skilled at both design and code, with a portfolio to prove it.',
    tasks: [
      'Design user flows, wireframes and high-fidelity screens in Figma.',
      'Build those screens as responsive, mobile-first React components connected to our APIs.',
      'Create and maintain a design system: colours, typography and reusable components.',
      'Test screens with real users and simplify where they get stuck.',
      'Work with the full stack developer so the design and the code match.',
    ],
    skills: [
      'Figma (required): auto layout, components and prototypes.',
      'HTML, CSS, JavaScript and React (required).',
      'Tailwind CSS or a similar styling approach.',
      'Strong basics of layout, typography, colour and visual hierarchy.',
      'Good to have: Next.js, TypeScript, accessibility basics, simple animations.',
      'Portfolio required: at least one app or website that you designed and built.',
    ],
    outcomes: ['Redesign and build the key screens of at least 2 products.', 'Create a shared component library that the whole team uses.'],
    howToApply: 'Click Apply Now and share your resume, portfolio link and GitHub link. Every applicant gets an email update after applications close. Round 2 is a task submission and Round 3 is an online or offline interview.',
    identifier: '4ARKS-INT-UX-01',
    schemaDescription:
      '<p>4ARKS is hiring a UI/UX & Frontend Developer Intern for a 100% remote internship, open to candidates anywhere in India. You will design screens in Figma and build them in React for live business software.</p><ul><li>Design user flows and high-fidelity screens in Figma</li><li>Build responsive React components connected to APIs</li><li>Create and maintain a design system</li></ul><p>2-month training phase with a performance-based stipend, then a paid role based on performance.</p>',
    needs: { github: false, portfolio: true },
  },
];

export const getRole = (key: RoleKey) => roles.find((r) => r.key === key)!;

/* Form options (spec, "Application form fields") */
export const STATUS_OPTIONS = ['Final-year student', 'Pre-final-year student', 'Graduated in 2025 or 2026', 'Other'];
export const GRAD_YEARS = ['2025', '2026', '2027', '2028', 'Other'];
export const SKILL_OPTIONS = ['React', 'Node.js', 'Express', 'Next.js', 'PostgreSQL/MySQL', 'MongoDB', 'Python', 'LLM APIs', 'scikit-learn', 'Figma', 'Tailwind CSS', 'Git'];
export const SOURCE_OPTIONS = ['4ARKS website', 'Internshala', 'Unstop', 'LinkedIn', 'Instagram', 'Friend or college', 'Other'];
export const THANK_YOU =
  'Thanks for applying to 4ARKS. After applications close, every applicant will get an email update. Shortlisted applicants will receive the Round 2 task by email.';
