import {
  ChangeDetectionStrategy, Component, ElementRef, Injector, afterNextRender, computed, inject, signal, viewChild, viewChildren,
} from '@angular/core';
import { MotionAnimationService, MotionLayoutDirective } from '@hilux/ngx-motion';
import { prefersReducedMotion } from '../../shared/kit-page';
import { KitChoiceChipsComponent, KitEyebrowComponent, KitSegmentedComponent, KitSegment } from '../../ui';
import { KitSplitTextComponent } from '../../components/split-text.component';
import { ShopCardComponent, ShopCardOpen } from './shop-card.component';
import { CATEGORIES, Category, PRODUCTS, Product } from './shop-data';
import { ShopStore } from './shop-store';

type Sort = 'featured' | 'low' | 'high';
const SPRING = { type: 'spring', stiffness: 260, damping: 30 };
const EASE: number[] = [0.22, 1, 0.36, 1];

function listFor(filter: 'All' | Category, sort: Sort): Product[] {
  const list = PRODUCTS.filter(p => filter === 'All' || p.category === filter);
  return sort === 'featured' ? list : [...list].sort((a, b) => (sort === 'low' ? a.price - b.price : b.price - a.price));
}

/**
 * Catalog: filter and sort re-flow the grid (cards that leave fade out, the
 * rest glide to their new places, new ones grow in). Opening a product hands
 * its image to the product page; coming back, the image lands on its card
 * again at the same scroll position.
 */
@Component({
  selector: 'kit-shop-catalog',
  imports: [ShopCardComponent, MotionLayoutDirective, KitChoiceChipsComponent, KitSegmentedComponent, KitEyebrowComponent, KitSplitTextComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './shop-catalog.component.scss',
  templateUrl: './shop-catalog.component.html',
})
export class ShopCatalogComponent {
  readonly store = inject(ShopStore);
  readonly total = PRODUCTS.length;
  readonly categories = CATEGORIES as string[];
  readonly sorts: KitSegment<Sort>[] = [
    { value: 'featured', label: 'Featured' }, { value: 'low', label: 'Price ↑' }, { value: 'high', label: 'Price ↓' },
  ];
  readonly sort = signal<Sort>('featured');
  readonly list = computed(() => listFor(this.store.filter(), this.sort()));

  /** Set when arriving back from a product page. */
  readonly returning = this.store.takeFlight();

  private readonly motion = inject(MotionAnimationService);
  protected readonly spring = SPRING;
  private readonly injector = inject(Injector);
  private readonly reduced = prefersReducedMotion();
  private readonly grid = viewChild.required<ElementRef<HTMLElement>>('grid');
  private readonly cards = viewChildren(ShopCardComponent);
  private busy = false;

  constructor() {
    afterNextRender(() => (this.returning ? this.land() : this.enter()));
  }

  setFilter(v: string) {
    this.reflow(() => this.store.filter.set(v as 'All' | Category), listFor(v as 'All' | Category, this.sort()));
  }

  setSort(v: Sort) {
    this.reflow(() => this.sort.set(v), listFor(this.store.filter(), v));
  }

  open(e: ShopCardOpen) {
    this.store.flight = { slug: e.product.slug, glaze: e.glaze, rect: e.art.getBoundingClientRect() };
    this.store.catalogScroll = this.store.scroller?.scrollTop ?? 0;
  }

  /** First visit: cards rise in, one after another. */
  private enter() {
    if (this.reduced) return;
    const els = this.cardEls();
    this.motion.animate(els, { opacity: [0, 1], y: [24, 0] }, { duration: 0.7, ease: EASE, delay: this.motion.stagger(0.05, { startDelay: 0.3 }) });
  }

  /** Back from a product: same scroll position, and the image flies home to its card. */
  private land() {
    const f = this.returning!;
    if (this.store.scroller) this.store.scroller.scrollTop = this.store.catalogScroll;
    const card = this.cards().find(c => c.product().slug === f.slug);
    if (!card || this.reduced) return;
    const el = card.artElement();
    const own = el.getBoundingClientRect();
    Object.assign(el.style, { zIndex: '5', transformOrigin: '0 0' });
    this.motion.animate(el, {
      x: [f.rect.left - own.left, 0], y: [f.rect.top - own.top, 0],
      scaleX: [f.rect.width / own.width, 1], scaleY: [f.rect.height / own.height, 1],
    }, SPRING).then(() => Object.assign(el.style, { zIndex: '', transformOrigin: '' }));
  }

  /**
   * Re-flow the grid through a change: fade out the cards that are leaving,
   * apply the change and grow the new ones in. The cards that stay glide to
   * their new places by themselves (motionLayout).
   */
  private async reflow(apply: () => void, next: Product[]) {
    if (this.reduced || this.busy) { apply(); return; }
    this.busy = true;
    const keep = new Set(next.map(p => p.slug));
    const had = new Set(this.cardEls().map(el => el.dataset['slug']!));
    const leaving = this.cardEls().filter(el => !keep.has(el.dataset['slug']!));
    if (leaving.length) await this.motion.animate(leaving, { opacity: 0, scale: 0.92 }, { duration: 0.18, ease: 'easeIn' });
    afterNextRender(() => {
      const fresh = this.cardEls().filter(el => !had.has(el.dataset['slug']!));
      if (fresh.length) this.motion.animate(fresh, { opacity: [0, 1], scale: [0.92, 1] }, { duration: 0.4, ease: EASE, delay: 0.1 });
      this.busy = false;
    }, { injector: this.injector });
    apply();
  }

  private cardEls() {
    return Array.from(this.grid().nativeElement.querySelectorAll<HTMLElement>('shop-card'));
  }
}
