import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, effect, inject, signal, untracked, viewChild,
} from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MotionAnimationService, MotionIfDirective, MotionOneDirective } from '@hilux/ngx-motion';
import { KitPageDirective, prefersReducedMotion } from '../../shared/kit-page';
import {
  KitBrandComponent, KitButtonComponent, KitDrawerComponent, KitQuantityStepperComponent, KitThemeToggleComponent,
} from '../../ui';
import { KitNumberTickerComponent } from '../../components/number-ticker.component';
import { KitFooterMinimalComponent } from '../../sections/footer/footer-minimal.component';
import { ShopArtComponent } from './shop-art.component';
import { FREE_SHIPPING, SHOP_NAME } from './shop-data';
import { CartRow, ShopStore } from './shop-store';

/**
 * "Shop" template shell: Kiln, a fictional ceramics store. Header with the cart
 * button, the routed pages (catalog, product), and the cart drawer. Pages share
 * state (cart, filter, image hand-offs) through ShopStore.
 */
@Component({
  selector: 'kit-shop-shell',
  imports: [
    RouterOutlet, RouterLink, MotionIfDirective, MotionOneDirective, KitPageDirective, KitBrandComponent, KitButtonComponent, KitDrawerComponent,
    KitQuantityStepperComponent, KitThemeToggleComponent, KitNumberTickerComponent, KitFooterMinimalComponent, ShopArtComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './shop-shell.component.scss',
  templateUrl: './shop-shell.component.html',
})
export class ShopShellComponent {
  readonly store = inject(ShopStore);
  readonly name = SHOP_NAME;
  readonly freeShipping = FREE_SHIPPING;
  readonly demo = signal(false);

  private readonly motion = inject(MotionAnimationService);
  private readonly scroller = viewChild.required<ElementRef<HTMLElement>>('scroller');
  private readonly cartBtn = viewChild.required<ElementRef<HTMLElement>>('cartBtn');
  private readonly countEl = viewChild.required<ElementRef<HTMLElement>>('count');

  shipped() {
    return Math.min(1, this.store.subtotal() / FREE_SHIPPING);
  }

  constructor() {
    afterNextRender(() => {
      this.store.scroller = this.scroller().nativeElement;
      this.store.cartButton = this.cartBtn().nativeElement;
    });
    inject(DestroyRef).onDestroy(() => {
      this.store.scroller = this.store.cartButton = null;
      this.store.drawer.set(false);
    });
    // The badge pops when something lands in the cart
    let first = true;
    effect(() => {
      this.store.added();
      if (first) { first = false; return; }
      untracked(() => {
        if (!prefersReducedMotion()) this.motion.animate(this.countEl().nativeElement, { scale: [1, 1.45, 1] }, { duration: 0.45, ease: 'easeOut' });
      });
    });
    effect(() => { if (!this.store.drawer()) untracked(() => this.demo.set(false)); });
  }

  /** Slide the line out, close the gap, then drop it from the cart. */
  async remove(r: CartRow, el: HTMLElement) {
    if (!prefersReducedMotion()) {
      await this.motion.animate(el, { opacity: 0, x: 40 }, { duration: 0.2, ease: 'easeIn' });
      await this.motion.animate(el, { height: 0, paddingTop: 0, paddingBottom: 0, borderBottomWidth: 0 }, { duration: 0.25, ease: [0.22, 1, 0.36, 1] });
    }
    this.store.remove(r.key);
  }
}
