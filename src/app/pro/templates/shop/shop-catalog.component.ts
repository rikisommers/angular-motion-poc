import {
  ChangeDetectionStrategy, Component, ElementRef, Injector, afterNextRender, computed, inject, signal, viewChild, viewChildren,
} from '@angular/core';
import { MotionAnimationService } from 'ngx-motion';
import { prefersReducedMotion } from '../../shared/pro-page';
import { ProChoiceChipsComponent, ProEyebrowComponent, ProSegmentedComponent, ProSegment } from '../../ui';
import { ProSplitTextComponent } from '../../components/split-text.component';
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
  selector: 'pro-shop-catalog',
  imports: [ShopCardComponent, ProChoiceChipsComponent, ProSegmentedComponent, ProEyebrowComponent, ProSplitTextComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .wrap { max-width: 1320px; margin: 0 auto; padding: 72px 32px 120px; }
    .intro { display: grid; gap: 16px; max-width: 760px; }
    h1 { font-size: clamp(44px, 7vw, 88px); line-height: .98; letter-spacing: -0.045em; font-weight: 600; }
    .intro p { font-size: 18px; line-height: 1.6; color: var(--pro-muted); max-width: 520px; }
    .tools { margin: 56px 0 32px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; }
    .found { font-size: 14px; color: var(--pro-subtle); margin-bottom: 16px; }
    .grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 40px 24px; }
    @media (max-width: 1080px) { .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    @media (max-width: 760px) {
      .wrap { padding: 48px 16px 96px; }
      .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px 12px; }
      .tools pro-choice-chips { flex-wrap: nowrap; overflow-x: auto; max-width: 100%; }
    }
  `],
  template: `
    <div class="wrap">
      <section class="intro">
        <pro-eyebrow>Spring firing · {{ total }} pieces</pro-eyebrow>
        <h1><pro-split-text text="Everyday pieces, made slowly." [stagger]="0.06" /></h1>
        <p>Stoneware thrown, trimmed and glazed by hand in a two-person studio. Small batches; every piece a little different.</p>
      </section>

      <div class="tools">
        <pro-choice-chips label="Category" [options]="categories" [value]="store.filter()" (valueChange)="setFilter($event)" />
        <pro-segmented label="Sort" [options]="sorts" [value]="sort()" (valueChange)="setSort($event)" />
      </div>

      <p class="found" aria-live="polite">{{ list().length }} {{ list().length === 1 ? 'piece' : 'pieces' }}</p>
      <div class="grid" #grid>
        @for (p of list(); track p.slug) {
          <shop-card [product]="p" [initialGlaze]="returning?.slug === p.slug ? returning!.glaze : null"
            (open)="open($event)" (quickAdd)="store.addWithFlight($event.art, $event.product.slug, $event.glaze)" />
        }
      </div>
    </div>
  `,
})
export class ShopCatalogComponent {
  readonly store = inject(ShopStore);
  readonly total = PRODUCTS.length;
  readonly categories = CATEGORIES as string[];
  readonly sorts: ProSegment<Sort>[] = [
    { value: 'featured', label: 'Featured' }, { value: 'low', label: 'Price ↑' }, { value: 'high', label: 'Price ↓' },
  ];
  readonly sort = signal<Sort>('featured');
  readonly list = computed(() => listFor(this.store.filter(), this.sort()));

  /** Set when arriving back from a product page. */
  readonly returning = this.store.takeFlight();

  private readonly motion = inject(MotionAnimationService);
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
   * FLIP the grid through a change: fade out the cards that are leaving,
   * apply the change, then move every remaining card from its old place to
   * its new one and grow the new ones in.
   */
  private async reflow(apply: () => void, next: Product[]) {
    if (this.reduced || this.busy) { apply(); return; }
    this.busy = true;
    const keep = new Set(next.map(p => p.slug));
    const before = new Map(this.cardEls().map(el => [el.dataset['slug']!, el.getBoundingClientRect()]));
    const leaving = this.cardEls().filter(el => !keep.has(el.dataset['slug']!));
    if (leaving.length) await this.motion.animate(leaving, { opacity: 0, scale: 0.92 }, { duration: 0.18, ease: 'easeIn' });
    apply();
    afterNextRender(() => {
      for (const el of this.cardEls()) {
        const was = before.get(el.dataset['slug']!);
        if (was) {
          const now = el.getBoundingClientRect();
          const dx = was.left - now.left, dy = was.top - now.top;
          if (dx || dy) this.motion.animate(el, { x: [dx, 0], y: [dy, 0] }, SPRING);
        } else {
          this.motion.animate(el, { opacity: [0, 1], scale: [0.92, 1] }, { duration: 0.4, ease: EASE, delay: 0.1 });
        }
      }
      this.busy = false;
    }, { injector: this.injector });
  }

  private cardEls() {
    return Array.from(this.grid().nativeElement.querySelectorAll<HTMLElement>('shop-card'));
  }
}
