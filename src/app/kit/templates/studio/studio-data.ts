/**
 * Content for the "Studio" template: a fictional design studio, Fieldwork.
 * Kept free of ngx-motion imports: the server route config imports it to list
 * the case-study pages to prerender.
 */

export interface StudioProject {
  slug: string;
  title: string;
  client: string;
  year: number;
  discipline: string;
  summary: string;
  /** Art direction for the generated cover. */
  art: { bg: string; fg: string; accent: string; kind: 'orbits' | 'stripes' | 'grid' | 'arches' };
  challenge: string;
  approach: string[];
  outcome: string;
  stats: { value: number; suffix: string; label: string; decimals?: number }[];
}

export const STUDIO_NAME = 'Fieldwork';

export const STUDIO_PROJECTS: StudioProject[] = [
  {
    slug: 'tidewater', title: 'Tidewater', client: 'Tidewater Energy', year: 2026, discipline: 'Product design',
    summary: 'A home battery app that explains the grid in plain language.',
    art: { bg: '#1d3a34', fg: '#d9efe4', accent: '#fff312', kind: 'orbits' },
    challenge: 'Owners of home batteries were opening the app twice a month and calling support the rest of the time. The data was all there; nobody could read it.',
    approach: [
      'We spent two weeks with installers and owners and found that every question came back to one thing: is my house running on the sun, the battery or the grid right now?',
      'The new home screen answers exactly that, with a single animated flow diagram. Everything else moved one tap down.',
      'Alerts were rewritten from fault codes into sentences, and each one ends with what the owner should do next.',
    ],
    outcome: 'Weekly active owners tripled in the first quarter after launch, and support calls about the app fell by half.',
    stats: [{ value: 3.1, suffix: '×', label: 'weekly active owners', decimals: 1 }, { value: 52, suffix: '%', label: 'fewer support calls' }, { value: 4.8, suffix: '', label: 'App Store rating', decimals: 1 }],
  },
  {
    slug: 'ledger-lane', title: 'Ledger Lane', client: 'Ledger Lane Bank', year: 2025, discipline: 'Brand and web',
    summary: 'A challenger bank that sounds like a person, not a policy.',
    art: { bg: '#f1e6d3', fg: '#20201c', accent: '#e4572e', kind: 'stripes' },
    challenge: 'A new bank for freelancers needed to stand out in a category where every brand is navy, every headline promises "freedom" and every site looks the same.',
    approach: [
      'We wrote the voice before we drew anything: short sentences, numbers up front, no jargon. The visual identity followed the voice.',
      'The wordmark is set in a typeface drawn from ledger books, with a single ruled line that turns into every chart on the site.',
      'The site explains each product in the time it takes to read a receipt.',
    ],
    outcome: 'The waitlist filled in nine days. The brand has since carried into the app, cards and a print campaign.',
    stats: [{ value: 40, suffix: 'k', label: 'waitlist sign-ups' }, { value: 9, suffix: ' days', label: 'to fill the waitlist' }, { value: 28, suffix: '%', label: 'referral share' }],
  },
  {
    slug: 'atlas-field', title: 'Atlas Field', client: 'Atlas Field Labs', year: 2025, discipline: 'Data visualisation',
    summary: 'Soil and crop data turned into one map that agronomists trust.',
    art: { bg: '#10141f', fg: '#9db4ff', accent: '#fff312', kind: 'grid' },
    challenge: 'Agronomists were juggling five tools to answer one question about a single field. Each tool used its own colours, scales and units.',
    approach: [
      'We built one map layer system with a shared colour scale, so moisture, nitrogen and yield could be compared at a glance.',
      'Every number on screen can be traced back to its sample in two clicks.',
      'The interface works offline in the field and syncs when the truck gets signal.',
    ],
    outcome: 'Field reports that took an afternoon now take twenty minutes.',
    stats: [{ value: 5, suffix: '→1', label: 'tools replaced' }, { value: 20, suffix: ' min', label: 'per field report' }, { value: 1200, suffix: '', label: 'farms onboarded' }],
  },
  {
    slug: 'halden-house', title: 'Halden House', client: 'Halden House Hotels', year: 2024, discipline: 'Booking experience',
    summary: 'Booking a room that feels like arriving at one.',
    art: { bg: '#e9e4f5', fg: '#2a2340', accent: '#2a2340', kind: 'arches' },
    challenge: 'A group of small hotels had beautiful rooms and a booking flow with eleven steps.',
    approach: [
      'We cut the flow to three steps and moved every upsell after payment, where guests are happy to browse.',
      'Room pages lead with light, view and noise level, the three things guests asked about most.',
      'Motion is used for one thing only: showing guests where they are in the booking.',
    ],
    outcome: 'Direct bookings overtook third-party sites for the first time.',
    stats: [{ value: 11, suffix: '→3', label: 'booking steps' }, { value: 34, suffix: '%', label: 'more direct bookings' }, { value: 18, suffix: '%', label: 'upsell take rate' }],
  },
];

export const STUDIO_SERVICES = [
  { n: '01', title: 'Product design', text: 'Research, flows and interfaces for apps people open on purpose.' },
  { n: '02', title: 'Brand and web', text: 'Names, identities and sites with a voice you can hear.' },
  { n: '03', title: 'Data visualisation', text: 'Dashboards and maps that answer one question well.' },
  { n: '04', title: 'Motion', text: 'Animation systems that explain state instead of decorating it.' },
];

export const STUDIO_TEAM = [
  { name: 'Ines Duarte', role: 'Founder, design' },
  { name: 'Kai Whitmore', role: 'Founder, engineering' },
  { name: 'Mere Tapsell', role: 'Design director' },
  { name: 'Jonah Brandt', role: 'Motion lead' },
  { name: 'Saoirse Kelly', role: 'Research' },
  { name: 'Ravi Menon', role: 'Data visualisation' },
];
