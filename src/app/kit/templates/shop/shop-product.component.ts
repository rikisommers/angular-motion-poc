import {
  ChangeDetectionStrategy, Component, ElementRef, Injector, afterNextRender, computed, effect, inject, signal, untracked, viewChild,
} from '@angular/core';
import { toSignal, takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationStart, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
import { MotionAnimationService, MotionMagneticDirective, MotionOneDirective, MotionTiltDirective } from '@hilux/ngx-motion';
import { KitDragCarouselComponent } from '../../components/drag-carousel.component';
import { prefersReducedMotion } from '../../shared/kit-page';
import {
  KitAccordionComponent, KitAccordionItemComponent, KitButtonComponent, KitCheckListComponent, KitQuantityStepperComponent, KitSwatchesComponent,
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
  selector: 'kit-shop-product',
  imports: [
    RouterLink, MotionOneDirective, MotionMagneticDirective, MotionTiltDirective, KitDragCarouselComponent, ShopArtComponent, ShopCardComponent, KitButtonComponent, KitSwatchesComponent, KitQuantityStepperComponent,
    KitAccordionComponent, KitAccordionItemComponent, KitCheckListComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './shop-product.component.scss',
  templateUrl: './shop-product.component.html',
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
