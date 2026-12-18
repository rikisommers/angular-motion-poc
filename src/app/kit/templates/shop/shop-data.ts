/** "Kiln", a fictional ceramics shop. All products and copy are made up. */
export const SHOP_NAME = 'Kiln';

export type Shape = 'vase' | 'bottle' | 'mug' | 'cup' | 'bowl' | 'plate' | 'pitcher' | 'jar';
export type Category = 'Vases' | 'Cups' | 'Bowls' | 'Plates';

export interface Glaze { name: string; color: string; }

export interface Product {
  slug: string;
  name: string;
  shape: Shape;
  category: Category;
  price: number;
  glazes: Glaze[];
  blurb: string;
  size: string;
  isNew?: boolean;
}

const G = {
  chalk: { name: 'Chalk', color: '#ece7dc' },
  ash: { name: 'Ash', color: '#a9a49a' },
  iron: { name: 'Iron', color: '#4a3b33' },
  moss: { name: 'Moss', color: '#7d8a5a' },
  sea: { name: 'Celadon', color: '#9fbcb0' },
  rust: { name: 'Rust', color: '#b0583a' },
  ink: { name: 'Ink', color: '#27303d' },
  honey: { name: 'Honey', color: '#d39b3f' },
};

export const PRODUCTS: Product[] = [
  { slug: 'tall-vase', name: 'Tall Vase', shape: 'vase', category: 'Vases', price: 148, glazes: [G.chalk, G.iron, G.sea], size: '32 cm', isNew: true,
    blurb: 'Thrown in one pull and left with its throwing lines. Holds a single branch or a loose armful.' },
  { slug: 'bud-bottle', name: 'Bud Bottle', shape: 'bottle', category: 'Vases', price: 58, glazes: [G.moss, G.rust, G.chalk], size: '16 cm',
    blurb: 'A narrow neck for one stem. Sold alone, happier in threes along a sill.' },
  { slug: 'storage-jar', name: 'Storage Jar', shape: 'jar', category: 'Vases', price: 124, glazes: [G.honey, G.ash], size: '22 cm',
    blurb: 'Wide shoulders and a lid that seats with a soft click. For rice, flour or nothing at all.' },
  { slug: 'morning-mug', name: 'Morning Mug', shape: 'mug', category: 'Cups', price: 42, glazes: [G.sea, G.iron, G.honey], size: '350 ml', isNew: true,
    blurb: 'A thumb rest on the handle and a lip that does not drip. The one you reach for first.' },
  { slug: 'tea-cup', name: 'Tea Cup', shape: 'cup', category: 'Cups', price: 34, glazes: [G.chalk, G.ink], size: '180 ml',
    blurb: 'No handle, a thick wall: warm in the hands, never too hot to hold.' },
  { slug: 'pouring-jug', name: 'Pouring Jug', shape: 'pitcher', category: 'Cups', price: 96, glazes: [G.ash, G.rust, G.moss], size: '1 l',
    blurb: 'Pulled spout, clean cut-off. For milk, water, or flowers once it retires.' },
  { slug: 'deep-bowl', name: 'Deep Bowl', shape: 'bowl', category: 'Bowls', price: 64, glazes: [G.iron, G.sea, G.chalk], size: '18 cm',
    blurb: 'Noodles, soup, cereal at midnight. Glazed inside, raw clay foot outside.' },
  { slug: 'serving-bowl', name: 'Serving Bowl', shape: 'bowl', category: 'Bowls', price: 118, glazes: [G.honey, G.ink], size: '28 cm', isNew: true,
    blurb: 'Big enough for a table of six. Heavy in the best way.' },
  { slug: 'dinner-plate', name: 'Dinner Plate', shape: 'plate', category: 'Plates', price: 52, glazes: [G.chalk, G.ash, G.moss], size: '27 cm',
    blurb: 'A low rim that catches sauce, a broad flat well for everything else.' },
  { slug: 'side-plate', name: 'Side Plate', shape: 'plate', category: 'Plates', price: 36, glazes: [G.rust, G.sea], size: '20 cm',
    blurb: 'Toast, cake, a pile of keys by the door.' },
  { slug: 'oval-vase', name: 'Oval Vase', shape: 'vase', category: 'Vases', price: 132, glazes: [G.ink, G.honey], size: '26 cm',
    blurb: 'Pushed oval while still soft, so it reads differently from every side.' },
  { slug: 'espresso-cup', name: 'Espresso Cup', shape: 'cup', category: 'Cups', price: 28, glazes: [G.rust, G.iron, G.chalk], size: '90 ml',
    blurb: 'Small, dense and dark inside so the crema shows.' },
];

export const CATEGORIES: ('All' | Category)[] = ['All', 'Vases', 'Cups', 'Bowls', 'Plates'];

export const FREE_SHIPPING = 150;

export function productBySlug(slug: string | null | undefined) {
  return PRODUCTS.find(p => p.slug === slug);
}
