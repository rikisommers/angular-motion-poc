/**
 * Content for the "Album" template: a fictional photo library of 24 generated
 * landscape "photos". Deterministic (no Math.random), so the server render
 * and the browser agree.
 */

export type Place = 'Mountains' | 'Coast' | 'City' | 'Forest';
export type Light = 'dawn' | 'day' | 'dusk' | 'night';

export interface Photo {
  id: string;
  title: string;
  place: Place;
  where: string;
  date: string;
  light: Light;
  seed: number;
  camera: string;
}

export const PLACES: Place[] = ['Mountains', 'Coast', 'City', 'Forest'];

/** Sky top, sky bottom, far land, near land, sun/moon, water. */
export const SKIES: Record<Light, [string, string, string, string, string, string]> = {
  dawn: ['#f6c6b0', '#fde8cf', '#b48a99', '#6f5a73', '#fff4d6', '#e9b8a8'],
  day: ['#7fb6e8', '#cfe6f6', '#6f9a8b', '#3f6b5b', '#fffbe6', '#5f9ccc'],
  dusk: ['#3b3466', '#f08a5d', '#5b3f63', '#2e2240', '#ffd27a', '#c46a5a'],
  night: ['#0b1026', '#24305e', '#1b2347', '#0f1530', '#f1f1e6', '#1e2b56'],
};

const WHERE: Record<Place, string[]> = {
  Mountains: ['Aoraki, Mackenzie', 'The Remarkables', 'Arthur\'s Pass', 'Mt Ruapehu', 'Lake Tekapo', 'Fox Glacier'],
  Coast: ['Piha', 'Kaikōura', 'Cathedral Cove', 'Wharariki', 'Raglan', 'Tolaga Bay'],
  City: ['Wellington waterfront', 'Auckland, Ponsonby', 'Dunedin, Octagon', 'Christchurch, New Regent St', 'Napier, Art Deco', 'Nelson'],
  Forest: ['Waipoua', 'Whirinaki', 'Abel Tasman', 'Hamurana Springs', 'Catlins', 'Redwoods, Rotorua'],
};
const TITLES: Record<Place, string[]> = {
  Mountains: ['First light on the ridge', 'Snowline', 'Above the cloud', 'Long valley', 'Still lake', 'Blue ice'],
  Coast: ['Black sand', 'Whale road', 'Arch at low tide', 'Dunes and wind', 'Left-hand break', 'The long wharf'],
  City: ['Harbour lights', 'Corner shop', 'Quiet square', 'Pastel street', 'Old cinema', 'Rooftops'],
  Forest: ['The old kauri', 'Fern light', 'Golden bay track', 'Clear spring', 'Falls', 'Tall trees'],
};
const LIGHTS: Light[] = ['dawn', 'day', 'dusk', 'night', 'day', 'dusk'];
const CAMERAS = ['Fujifilm X100V · 23mm f/2', 'Ricoh GR III · 18mm f/2.8', 'Sony A7 IV · 35mm f/1.8', 'iPhone 16 Pro · 24mm f/1.8'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const PHOTOS: Photo[] = Array.from({ length: 24 }, (_, i) => {
  const place = PLACES[i % 4];
  const k = Math.floor(i / 4);
  return {
    id: `p${i + 1}`,
    title: TITLES[place][k],
    place,
    where: WHERE[place][k],
    date: `${(i * 7) % 27 + 1} ${MONTHS[(i * 5) % 12]} 2026`,
    light: LIGHTS[(i + k) % LIGHTS.length],
    seed: 1009 * (i + 3),
    camera: CAMERAS[i % CAMERAS.length],
  };
});

/** A small seeded random generator (mulberry32). */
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
