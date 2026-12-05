/**
 * Content for the "Canvas" template: Open Field, a fictional online exhibition
 * of 30 generated works. Everything is deterministic (no Math.random), so the
 * server render and the browser agree.
 */

export type ArtKind = 'horizon' | 'rings' | 'stripes' | 'dots' | 'arcs' | 'blocks' | 'waves' | 'orbit';

export interface Work {
  id: string;
  title: string;
  artist: string;
  year: number;
  medium: string;
  note: string;
  kind: ArtKind;
  palette: [bg: string, fg: string, accent: string];
  seed: number;
}

export const EXHIBITION = 'Open Field';

const PALETTES: [string, string, string][] = [
  ['#f1e6d3', '#20201c', '#e4572e'], ['#1d3a34', '#d9efe4', '#fff312'], ['#10141f', '#9db4ff', '#fff312'],
  ['#e9e4f5', '#2a2340', '#e4572e'], ['#fde9c9', '#1f3a5f', '#f28f3b'], ['#0f0f0f', '#f5f5f4', '#ff5c5c'],
  ['#dfe7e2', '#25433a', '#c8a24a'], ['#f4d4d4', '#4a1f2a', '#1f6f8b'], ['#1b1b3a', '#f2c14e', '#f78154'],
  ['#e8eef2', '#37474f', '#ff7043'],
];
const KINDS: ArtKind[] = ['horizon', 'rings', 'stripes', 'dots', 'arcs', 'blocks', 'waves', 'orbit'];
const TITLES = [
  'Low Tide', 'Field Study', 'Late Light', 'Salt Road', 'Second Sun', 'Quiet Grid', 'North Window', 'Paper Moon', 'Long Division',
  'Harbour', 'Small Hours', 'Weather Report', 'Orchard', 'Signal', 'Blue Hour', 'Threshold', 'After Rain', 'Common Ground', 'Drift',
  'Overture', 'Room Tone', 'Fold', 'Coastline', 'Halftone', 'Meridian', 'Slow Burn', 'Lantern', 'Undertow', 'Station', 'Open Field',
];
const ARTISTS = ['Ines Duarte', 'Kai Whitmore', 'Mere Tapsell', 'Jonah Brandt', 'Saoirse Kelly', 'Ravi Menon', 'Ana Kim', 'Tia Ngata', 'Rui Silva', 'Mo Jones'];
const MEDIA = ['Pigment print', 'Screenprint', 'Gouache on paper', 'Risograph', 'Acrylic on board', 'Generative, plotted ink'];
const NOTES = [
  'Made over one long afternoon, then left alone for a month before it was finished.',
  'A study in how little a picture needs: two colours, one shape and the space between them.',
  'Drawn from memory of a walk along the same stretch of coast, repeated every day for a winter.',
  'The grid was plotted first; everything else was decided by where it broke.',
  'Part of a series about the light just before a storm, when everything looks closer than it is.',
  'Printed in three passes, each slightly out of register, on purpose.',
];

export const WORKS: Work[] = TITLES.map((title, i) => ({
  id: title.toLowerCase().replace(/[^a-z]+/g, '-'),
  title,
  artist: ARTISTS[(i * 7) % ARTISTS.length],
  year: 2019 + ((i * 5) % 8),
  medium: MEDIA[(i * 5) % MEDIA.length],
  note: NOTES[(i * 3) % NOTES.length],
  kind: KINDS[(i * 3 + Math.floor(i / 8)) % KINDS.length],
  palette: PALETTES[(i * 7 + 3) % PALETTES.length],
  seed: i * 9301 + 49297,
}));

/** Small seeded random generator (mulberry32). */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
