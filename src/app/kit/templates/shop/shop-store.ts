import { Injectable, PLATFORM_ID, afterNextRender, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MotionAnimationService } from '@hilux/ngx-motion';
import { prefersReducedMotion } from '../../shared/kit-page';
import { Category, FREE_SHIPPING, PRODUCTS, Product } from './shop-data';

export interface CartLine { slug: string; glaze: string; qty: number; }
export interface CartRow extends CartLine { key: string; product: Product; color: string; total: number; }

/** A shared-element hand-off between routes: where the image was, and which one it was. */
export interface Flight { slug: string; glaze: string; rect: DOMRect; }

const STORAGE_KEY = 'kiln-cart';

/**
 * State for the Shop template, shared by every page:
 * the cart (kept in localStorage), the drawer, the catalog filter and scroll
 * position, and the image hand-off used for grid ↔ product transitions.
 */
@Injectable({ providedIn: 'root' })
export class ShopStore {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly motion = inject(MotionAnimationService);

  readonly lines = signal<CartLine[]>([]);
  readonly drawer = signal(false);
  readonly filter = signal<'All' | Category>('All');

  readonly rows = computed<CartRow[]>(() => this.lines().flatMap(l => {
    const product = PRODUCTS.find(p => p.slug === l.slug);
    if (!product) return [];
    const color = product.glazes.find(g => g.name === l.glaze)?.color ?? product.glazes[0].color;
    return [{ ...l, key: key(l), product, color, total: l.qty * product.price }];
  }));
  readonly count = computed(() => this.lines().reduce((n, l) => n + l.qty, 0));
  readonly subtotal = computed(() => this.rows().reduce((n, r) => n + r.total, 0));
  readonly toFreeShipping = computed(() => Math.max(0, FREE_SHIPPING - this.subtotal()));

  /** Bumped on every add, so the header can animate its cart badge. */
  readonly added = signal(0);

  /** Set by the page that is leaving, read once by the page that arrives. */
  flight: Flight | null = null;
  /** The catalog's scroll position, restored when coming back from a product. */
  catalogScroll = 0;
  /** The header's cart button: where "add to cart" flies to. */
  cartButton: HTMLElement | null = null;
  /** The shell's scrolling element (the template scrolls inside it, not the window). */
  scroller: HTMLElement | null = null;

  constructor() {
    // Restored after hydration, so the server and first client render agree (an empty cart)
    if (this.isBrowser) afterNextRender(() => this.lines.set(this.read()));
  }

  add(slug: string, glaze: string, qty = 1) {
    this.update(ls => {
      const found = ls.find(l => l.slug === slug && l.glaze === glaze);
      return found ? ls.map(l => (l === found ? { ...l, qty: l.qty + qty } : l)) : [...ls, { slug, glaze, qty }];
    });
    this.added.update(n => n + 1);
  }

  setQty(k: string, qty: number) {
    if (qty < 1) return this.remove(k);
    this.update(ls => ls.map(l => (key(l) === k ? { ...l, qty: Math.min(qty, 9) } : l)));
  }

  remove(k: string) {
    this.update(ls => ls.filter(l => key(l) !== k));
  }

  /**
   * Add to cart with a flourish: a copy of `source` (the product image) arcs
   * into the header's cart button and shrinks away, then the line is added
   * (which pops the badge).
   */
  async addWithFlight(source: HTMLElement | null | undefined, slug: string, glaze: string, qty = 1) {
    const target = this.cartButton;
    if (source && target && this.scroller && !prefersReducedMotion()) {
      const from = source.getBoundingClientRect();
      const to = target.getBoundingClientRect();
      const ghost = source.cloneNode(true) as HTMLElement;
      Object.assign(ghost.style, {
        position: 'fixed', left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px`,
        margin: '0', zIndex: '1500', pointerEvents: 'none', borderRadius: '12px', overflow: 'hidden', boxShadow: 'var(--kit-shadow)',
      });
      // Inside the shell, so the theme tokens still apply to the copy
      this.scroller.appendChild(ghost);
      const dx = to.left + to.width / 2 - (from.left + from.width / 2);
      const dy = to.top + to.height / 2 - (from.top + from.height / 2);
      const scale = 24 / Math.min(from.width, from.height);
      // x eases out and y eases in, so the path curves instead of cutting straight across
      await this.motion.animate(ghost, { x: [0, dx], y: [0, dy], scale: [1, scale], borderRadius: ['12px', '50%'], opacity: [1, 1, 0.4] }, {
        duration: 0.75, ease: [0.55, 0, 0.75, 0.3],
        x: { duration: 0.75, ease: [0.2, 0.7, 0.4, 1] },
        scale: { duration: 0.75, ease: [0.3, 0.6, 0.35, 1] },
      });
      ghost.remove();
    }
    this.add(slug, glaze, qty);
  }

  /** The pending hand-off, if any; it is used once. */
  takeFlight() {
    const f = this.flight;
    this.flight = null;
    return f;
  }

  /** Change the cart and save it. */
  private update(fn: (ls: CartLine[]) => CartLine[]) {
    this.lines.update(fn);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.lines())); } catch { /* private mode, or server */ }
  }

  private read(): CartLine[] {
    try {
      const v = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      return Array.isArray(v) ? v.filter(l => l && typeof l.slug === 'string' && typeof l.glaze === 'string' && l.qty > 0) : [];
    } catch { return []; }
  }
}

function key(l: CartLine) {
  return `${l.slug}/${l.glaze}`;
}
