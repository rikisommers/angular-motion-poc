import {
  ChangeDetectionStrategy, Component, ElementRef, Injector, afterNextRender, computed, effect, inject, signal, untracked, viewChild,
} from '@angular/core';
import { toSignal, takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationStart, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
import { MotionAnimationService, MotionMagneticDirective, MotionOneDirective, MotionTiltDirective } from 'ngx-motion';
import { ProDragCarouselComponent } from '../../components/drag-carousel.component';
import { prefersReducedMotion } from '../../shared/pro-page';
import {
  ProAccordionComponent, ProAccordionItemComponent, ProButtonComponent, ProCheckListComponent, ProQuantityStepperComponent, ProSwatchesComponent,
} from '../../ui';
import { ShopArtComponent } from './shop-art.component';
import { ShopCardComponent, ShopCardOpen } from './shop-card.component';
import { PRODUCTS, productBySlug } from './shop-data';
import { ShopStore } from './shop-store';

const SPRING = { type: 'spring', stiffness: 260, damping: 32 };
const EASE: number[] = [0.22, 1, 0.36, 1];

/**
 * Product page. The image arrives from the card that was clicked (shared
 * element across routes) and goes back to it on the way out. Glaze, quantity
 * and add to cart, which flies a copy of the image into the header's cart.
 */
@Component({
  selector: 'pro-shop-product',
  imports: [
    RouterLink, MotionOneDirective, MotionMagneticDirective, MotionTiltDirective, ProDragCarouselComponent, ShopArtComponent, ShopCardComponent, ProButtonComponent, ProSwatchesComponent, ProQuantityStepperComponent,
    ProAccordionComponent, ProAccordionItemComponent, ProCheckListComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .wrap { max-width: 1320px; margin: 0 auto; padding: 40px 32px 0; display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 64px; align-items: start; }
    .media { position: sticky; top: 104px; }
    .tilt { border-radius: 16px; }
    .hero { aspect-ratio: 4 / 5; border-radius: 16px; overflow: hidden; transform-origin: 0 0; }
    .info { display: grid; gap: 20px; padding-top: 24px; max-width: 520px; }
    .crumbs { font-size: 14px; color: var(--pro-subtle); display: flex; gap: 8px; }
    .crumbs a:hover { color: var(--pro-fg); }
    h1 { font-size: clamp(40px, 5vw, 64px); line-height: 1; letter-spacing: -0.04em; font-weight: 600; }
    .price { font-size: 22px; font-variant-numeric: tabular-nums; }
    .blurb { font-size: 17px; line-height: 1.6; color: var(--pro-muted); }
    .opt { display: grid; gap: 6px; font-size: 14px; color: var(--pro-muted); }
    .opt b { color: var(--pro-fg); font-weight: 600; }
    .opt pro-swatches { margin-left: -6px; }
    .buy { display: flex; gap: 12px; flex-wrap: wrap; }
    .buy button { flex: 1; min-width: 220px; }
    .label { display: inline-grid; overflow: hidden; }
    .label > span { grid-area: 1 / 1; }
    .related { max-width: 1320px; margin: 120px auto 0; padding: 0 32px 120px; }
    .related h2 { font-size: 28px; letter-spacing: -0.03em; font-weight: 600; margin-bottom: 28px; }
    @media (max-width: 900px) {
      .wrap { grid-template-columns: 1fr; gap: 24px; padding: 16px 16px 0; }
      .media { position: static; }
      .info { padding-top: 0; }
      .related { padding: 0 16px 96px; margin-top: 80px; }
    }
  `],
  template: `
    @for (p of current(); track p.slug) {
      <div class="wrap">
        <div class="media">
          <!-- Tilt on a wrapper: the image itself carries the page-to-page flight -->
          <div class="tilt pro-glare" [motionTilt]="5" [tiltScale]="1">
            <div class="hero" #hero><shop-art [shape]="p.shape" [color]="color()" [label]="p.name + ' in ' + glaze()" /></div>
          </div>
        </div>
        <div class="info" #info>
          <nav class="crumbs" aria-label="Breadcrumb">
            <a routerLink="/templates/shop" (click)="store.filter.set('All')">Shop</a><span aria-hidden="true">/</span>
            <a routerLink="/templates/shop" (click)="store.filter.set(p.category)">{{ p.category }}</a>
          </nav>
          <h1>{{ p.name }}</h1>
          <p class="price">\${{ p.price }}</p>
          <p class="blurb">{{ p.blurb }}</p>
          <div class="opt">
            <span>Glaze: <b>{{ glaze() }}</b></span>
            <pro-swatches label="Glaze" [options]="p.glazes" [(value)]="glaze" />
          </div>
          <div class="buy">
            <pro-quantity-stepper label="Quantity" [(value)]="qty" />
            <button proButton="primary" size="lg" type="button" (click)="add()" [motionMagnetic]="0.15">
              <span class="label" aria-live="polite">
                @for (s of [added()]; track s) {
                  <span motionone [initial]="{ y: 18, opacity: 0 }" [animate]="{ y: 0, opacity: 1 }" [transition]="{ duration: 0.35, ease: ease }">
                    {{ s ? 'Added to cart' : 'Add to cart · $' + p.price * qty() }}
                  </span>
                }
              </span>
            </button>
          </div>
          <pro-check-list [items]="['Ships in 3–5 working days', 'Dishwasher and oven safe', 'Free returns for 30 days']" />
          <pro-accordion [initiallyOpen]="null">
            <pro-accordion-item title="Size and weight">{{ p.size }} · stoneware, fired to 1280 °C. Every piece varies a little in size and glaze.</pro-accordion-item>
            <pro-accordion-item title="Care">Dishwasher safe. Avoid sudden temperature changes: no freezer to oven.</pro-accordion-item>
            <pro-accordion-item title="Shipping and returns">Packed in recycled paper pulp. Free shipping over $150; free returns within 30 days.</pro-accordion-item>
          </pro-accordion>
        </div>
      </div>

      <section class="related" aria-labelledby="shop-related">
        <h2 id="shop-related">Pairs well with</h2>
        <pro-drag-carousel [items]="related()" label="Pairs well with" [itemWidth]="280" [gap]="24">
          <ng-template let-r>
            <shop-card [product]="r" (open)="openRelated($event)" (quickAdd)="store.addWithFlight($event.art, $event.product.slug, $event.glaze)" />
          </ng-template>
        </pro-drag-carousel>
      </section>
    }
  `,
})
export class ShopProductComponent {
  readonly store = inject(ShopStore);
  readonly ease = EASE;

  private readonly route = inject(ActivatedRoute);
  private readonly motion = inject(MotionAnimationService);
  private readonly injector = inject(Injector);
  private readonly reduced = prefersReducedMotion();
  private readonly hero = viewChild<ElementRef<HTMLElement>>('hero');
  private readonly info = viewChild<ElementRef<HTMLElement>>('info');

  private readonly slug = toSignal(this.route.paramMap.pipe(map(p => p.get('slug'))), { initialValue: null });
  private readonly glazeParam = toSignal(this.route.queryParamMap.pipe(map(p => p.get('glaze'))), { initialValue: null });

  readonly product = computed(() => productBySlug(this.slug()) ?? PRODUCTS[0]);
  /** One-item list keyed by slug: another product re-creates the view and replays the entrance. */
  readonly current = computed(() => [this.product()]);
  readonly glaze = signal('');
  readonly color = computed(() => this.product().glazes.find(g => g.name === this.glaze())?.color ?? this.product().glazes[0].color);
  readonly qty = signal(1);
  readonly added = signal(false);
  readonly adding = signal(false);

  readonly related = computed(() => {
    const p = this.product();
    const others = PRODUCTS.filter(o => o.slug !== p.slug);
    return [...others.filter(o => o.category === p.category), ...others.filter(o => o.category !== p.category)].slice(0, 8);
  });

  constructor() {
    // Each product (first load, or a related one) enters once its view exists
    // (Plain signals reset here rather than linkedSignal, which would add to the app's main bundle)
    effect(() => {
      const p = this.product();
      const want = this.glazeParam();
      untracked(() => {
        this.glaze.set(p.glazes.some(g => g.name === want) ? want! : p.glazes[0].name);
        this.qty.set(1);
        this.added.set(false);
        afterNextRender(() => this.enter(), { injector: this.injector });
      });
    });

    // Leaving for the catalog: hand the image over so it can land on its card
    inject(Router).events.pipe(filter(e => e instanceof NavigationStart), takeUntilDestroyed()).subscribe(e => {
      const hero = this.hero()?.nativeElement;
      const toCatalog = /^\/templates\/shop\/?(\?|$)/.test((e as NavigationStart).url);
      if (hero && toCatalog) this.store.flight = { slug: this.product().slug, glaze: this.glaze(), rect: hero.getBoundingClientRect() };
    });
  }

  openRelated(e: ShopCardOpen) {
    this.store.flight = { slug: e.product.slug, glaze: e.glaze, rect: e.art.getBoundingClientRect() };
  }

  async add() {
    if (this.adding()) return;
    const p = this.product();
    this.adding.set(true);
    await this.store.addWithFlight(this.hero()?.nativeElement, p.slug, this.glaze(), this.qty());
    this.added.set(true);
    this.adding.set(false);
    setTimeout(() => this.added.set(false), 1800);
  }

  private enter() {
    this.store.scroller?.scrollTo({ top: 0 });
    const flight = this.store.takeFlight();
    const hero = this.hero()?.nativeElement;
    const info = this.info()?.nativeElement;
    if (!hero || !info || this.reduced) return;

    if (flight?.slug === this.product().slug) {
      // FLIP: start where the card's image was, spring into place
      const own = hero.getBoundingClientRect();
      this.motion.animate(hero, {
        x: [flight.rect.left - own.left, 0], y: [flight.rect.top - own.top, 0],
        scaleX: [flight.rect.width / own.width, 1], scaleY: [flight.rect.height / own.height, 1],
      }, SPRING);
    } else {
      this.motion.animate(hero, { opacity: [0, 1], scale: [0.97, 1] }, { duration: 0.6, ease: EASE });
    }
    this.motion.animate(info.children, { opacity: [0, 1], y: [20, 0] },
      { duration: 0.6, ease: EASE, delay: this.motion.stagger(0.05, { startDelay: 0.12 }) });
  }
}
