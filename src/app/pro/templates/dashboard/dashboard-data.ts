/**
 * Demo data for the Pulse dashboard. Seeded, so the same project and range
 * always give the same numbers (and prerendered HTML matches the browser).
 * Swap `report()` for your API.
 */

export type Range = '7d' | '30d' | '90d';
export type Metric = 'visitors' | 'signups' | 'revenue' | 'conversion';

export interface Project { id: string; name: string; colour: string; scale: number }
export interface Kpi { metric: Metric; label: string; value: number; delta: number }
export interface Channel { name: string; share: number }
export interface PageRow { path: string; views: number; change: number }
export interface Report {
  kpis: Kpi[];
  series: Record<Metric, number[]>;
  /** One label per point, e.g. "Tue 14:00" or "Nov 12". */
  labels: string[];
  channels: Channel[];
  pages: PageRow[];
  /** Revenue this period against its goal, 0 to 1. */
  goal: number;
}

export const PROJECTS: Project[] = [
  { id: 'beacon', name: 'Beacon', colour: '#7c9cff', scale: 1 },
  { id: 'atlas', name: 'Atlas', colour: '#3ddc84', scale: 2.6 },
  { id: 'ledger', name: 'Ledger', colour: '#fbbf24', scale: 0.45 },
];

export const RANGES: { value: Range; label: string }[] = [
  { value: '7d', label: '7 days' },
  { value: '30d', label: '30 days' },
  { value: '90d', label: '90 days' },
];

export const METRICS: { metric: Metric; label: string }[] = [
  { metric: 'visitors', label: 'Visitors' },
  { metric: 'signups', label: 'Signups' },
  { metric: 'revenue', label: 'Revenue' },
  { metric: 'conversion', label: 'Conversion' },
];

/** Points on the chart, whatever the range: the chart morphs point to point. */
export const POINTS = 24;

const DAYS: Record<Range, number> = { '7d': 7, '30d': 30, '90d': 90 };
/** "Today" for the demo, fixed so the labels don't change between visits. */
const END = Date.UTC(2026, 11, 8, 12);
const CHANNELS = ['Direct', 'Search', 'Social', 'Referral', 'Email'];
const PAGES = ['/', '/pricing', '/docs/getting-started', '/blog/launch-week', '/changelog', '/integrations'];

/** Small, fast, seedable PRNG (mulberry32). */
function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Visitors per point: a trend, a weekly wave and some noise. */
function traffic(project: Project, range: Range, salt: string): number[] {
  const r = rng(hash(project.id + range + salt));
  const perPoint = 900 * project.scale * (DAYS[range] / POINTS);
  const trend = 0.25 + r() * 0.35;
  const phase = r() * Math.PI * 2;
  const waves = range === '7d' ? 7 : range === '30d' ? 4 : 3;
  return Array.from({ length: POINTS }, (_, i) => {
    const t = i / (POINTS - 1);
    const wave = Math.sin(phase + t * Math.PI * 2 * waves) * 0.14;
    return Math.round(perPoint * (0.75 + trend * t + wave + (r() - 0.5) * 0.18));
  });
}

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const change = (now: number, before: number) => (before ? ((now - before) / before) * 100 : 0);

export function report(projectId: string, range: Range): Report {
  const project = PROJECTS.find(p => p.id === projectId) ?? PROJECTS[0];
  const r = rng(hash(project.id + range));
  const rate = 0.028 + r() * 0.02;
  const arpu = 18 + Math.round(r() * 30);

  const visitors = traffic(project, range, 'now');
  const signups = visitors.map((v, i) => Math.round(v * rate * (0.8 + ((i * 7919) % 13) / 30)));
  const revenue = signups.map(s => s * arpu);
  const conversion = visitors.map((v, i) => (v ? (signups[i] / v) * 100 : 0));

  // The period before, for the deltas
  const before = traffic(project, range, 'before');
  const beforeRate = rate * (0.85 + r() * 0.25);
  const beforeSignups = sum(before) * beforeRate;

  const kpis: Kpi[] = [
    { metric: 'visitors', label: 'Visitors', value: sum(visitors), delta: change(sum(visitors), sum(before)) },
    { metric: 'signups', label: 'Signups', value: sum(signups), delta: change(sum(signups), beforeSignups) },
    { metric: 'revenue', label: 'Revenue', value: sum(revenue), delta: change(sum(revenue), beforeSignups * arpu) },
    {
      metric: 'conversion', label: 'Conversion', value: (sum(signups) / sum(visitors)) * 100,
      delta: change(sum(signups) / sum(visitors), beforeRate),
    },
  ];

  const weights = CHANNELS.map(() => 0.3 + r());
  const total = sum(weights);
  const channels = CHANNELS.map((name, i) => ({ name, share: Math.round((weights[i] / total) * 1000) / 10 }));

  const pages = PAGES.map(path => ({
    path,
    views: Math.round(sum(visitors) * (0.04 + r() * 0.3)),
    change: Math.round((r() - 0.35) * 600) / 10,
  }));

  const hours = (DAYS[range] * 24) / POINTS;
  const labels = Array.from({ length: POINTS }, (_, i) => {
    const at = new Date(END - (POINTS - 1 - i) * hours * 3600_000);
    return range === '7d'
      ? at.toLocaleString('en-US', { weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'UTC' })
      : at.toLocaleString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  });

  const goalTarget = 52000 * project.scale * (DAYS[range] / 30);
  return {
    kpis, labels, channels, pages,
    series: { visitors, signups, revenue, conversion },
    goal: Math.min(1, sum(revenue) / goalTarget),
  };
}

/** How each metric is written. */
export function format(metric: Metric, value: number, short = false): string {
  if (metric === 'conversion') return `${value.toFixed(short ? 1 : 2)}%`;
  const v = Math.round(value);
  const text = short && v >= 10_000
    ? new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(v)
    : v.toLocaleString('en-US');
  return metric === 'revenue' ? `$${text}` : text;
}

const PEOPLE = ['Ana', 'Kenji', 'Moana', 'Lars', 'Priya', 'Tomás', 'Aroha', 'Mei', 'Jonas', 'Zainab'];
const CITIES = ['Lisbon', 'Osaka', 'Auckland', 'Oslo', 'Pune', 'Bogotá', 'Wellington', 'Taipei', 'Berlin', 'Lagos'];
export type EventKind = 'signup' | 'upgrade' | 'visit';
export interface LiveEvent { id: number; kind: EventKind; text: string; detail: string }

let nextEvent = 0;
/** A made-up event for the live feed. */
export function liveEvent(random = Math.random): LiveEvent {
  const who = PEOPLE[Math.floor(random() * PEOPLE.length)];
  const city = CITIES[Math.floor(random() * CITIES.length)];
  const roll = random();
  const id = ++nextEvent;
  if (roll < 0.35) return { id, kind: 'signup', text: `${who} signed up`, detail: city };
  if (roll < 0.55) return { id, kind: 'upgrade', text: `${who} upgraded to Pro`, detail: `$${[19, 49, 99][Math.floor(random() * 3)]}/mo` };
  return { id, kind: 'visit', text: `Visit to ${PAGES[Math.floor(random() * PAGES.length)]}`, detail: city };
}
