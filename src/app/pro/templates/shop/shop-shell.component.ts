import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, effect, inject, signal, untracked, viewChild,
} from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MotionAnimationService, MotionIfDirective, MotionOneDirective } from 'ngx-motion';
import { ProPageDirective, prefersReducedMotion } from '../../shared/pro-page';
import {
  ProBrandComponent, ProButtonComponent, ProDrawerComponent, ProQuantityStepperComponent, ProThemeToggleComponent,
} from '../../ui';
import { ProNumberTickerComponent } from '../../components/number-ticker.component';
import { ProFooterMinimalComponent } from '../../sections/footer/footer-minimal.component';
import { ShopArtComponent } from './shop-art.component';
import { FREE_SHIPPING, SHOP_NAME } from './shop-data';
import { CartRow, ShopStore } from './shop-store';

/**
 * "Shop" template shell: Kiln, a fictional ceramics store. Header with the cart
 * button, the routed pages (catalog, product), and the cart drawer. Pages share
 * state (cart, filter, image hand-offs) through ShopStore.
 */
@Component({
  selector: 'pro-shop-shell',
  imports: [
    RouterOutlet, RouterLink, MotionIfDirective, MotionOneDirective, ProPageDirective, ProBrandComponent, ProButtonComponent, ProDrawerComponent,
    ProQuantityStepperComponent, ProThemeToggleComponent, ProNumberTickerComponent, ProFooterMinimalComponent, ShopArtComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    /* Kiln's clay palette for both themes (overrides the neutral Pro tokens) */
    .shop[data-pro-theme='light'] {
      --pro-bg: #f7f4ef; --pro-surface: #efebe3; --pro-surface-2: #e6e0d5; --pro-border: #ddd6ca; --pro-border-strong: #c2b9aa;
      --pro-fg: #1d1a16; --pro-muted: #5f584e; --pro-subtle: #8f877a;
      --pro-accent: #c4643f; --pro-accent-fg: #fff; --pro-accent-ink: #a24c2b;
    }
    .shop[data-pro-theme='dark'] {
      --pro-bg: #151311; --pro-surface: #1e1b18; --pro-surface-2: #282420; --pro-border: #322d28; --pro-border-strong: #4a443c;
      --pro-fg: #f2ede5; --pro-muted: #b0a799; --pro-subtle: #847c70;
      --pro-accent: #d9754e; --pro-accent-fg: #1d1a16; --pro-accent-ink: #e58a64;
    }
    .shop { height: 100vh; overflow-y: auto; overflow-x: hidden; position: relative; }
    .note { padding: 9px 16px; text-align: center; font-size: 13px; background: var(--pro-fg); color: var(--pro-bg); }
    header { position: sticky; top: 0; z-index: 30; display: flex; align-items: center; gap: 28px; padding: 16px 32px;
      background: color-mix(in srgb, var(--pro-bg) 86%, transparent); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--pro-border); }
    nav { display: flex; gap: 22px; font-size: 15px; color: var(--pro-muted); }
    nav a:hover { color: var(--pro-fg); }
    .end { margin-left: auto; display: flex; align-items: center; gap: 12px; }
    .cart { display: inline-flex; align-items: center; gap: 8px; height: 40px; padding: 0 8px 0 16px; border-radius: 999px; cursor: pointer;
      border: 1px solid var(--pro-border-strong); background: transparent; color: var(--pro-fg); font-size: 15px; }
    .cart:hover { background: var(--pro-surface-2); }
    .cart-count { min-width: 26px; height: 26px; padding: 0 6px; border-radius: 999px; display: grid; place-items: center; font-size: 13px; font-weight: 600;
      background: var(--pro-accent); color: var(--pro-accent-fg); font-variant-numeric: tabular-nums; }

    /* Cart drawer */
    .d-head { display: flex; align-items: center; justify-content: space-between; padding: 20px 24px; border-bottom: 1px solid var(--pro-border); }
    .d-head h2 { font-size: 20px; font-weight: 600; letter-spacing: -0.02em; }
    .x { width: 36px; height: 36px; border-radius: 50%; border: 1px solid var(--pro-border-strong); background: transparent; color: var(--pro-fg);
      font-size: 20px; line-height: 1; cursor: pointer; }
    .ship { padding: 16px 24px 0; font-size: 14px; color: var(--pro-muted); }
    .track { margin-top: 10px; height: 4px; border-radius: 4px; background: var(--pro-surface-2); overflow: hidden; }
    .fill { display: block; height: 100%; background: var(--pro-accent); transform-origin: 0 50%; }
    .lines { flex: 1; overflow-y: auto; padding: 8px 24px; list-style: none; margin: 0; }
    .line { display: grid; grid-template-columns: 72px 1fr auto; gap: 14px; align-items: center; padding: 14px 0; border-bottom: 1px solid var(--pro-border); overflow: hidden; }
    .thumb { width: 72px; height: 90px; border-radius: 8px; overflow: hidden; }
    .meta { display: grid; gap: 4px; font-size: 14px; }
    .meta b { font-size: 15px; font-weight: 600; }
    .meta span { color: var(--pro-muted); }
    .meta pro-quantity-stepper { margin-top: 6px; justify-self: start; }
    .side { display: grid; justify-items: end; gap: 8px; font-size: 15px; font-variant-numeric: tabular-nums; }
    .rm { border: 0; background: none; padding: 0; font-size: 13px; color: var(--pro-subtle); cursor: pointer; text-decoration: underline; text-underline-offset: 3px; }
    .rm:hover { color: var(--pro-fg); }
    .empty { flex: 1; display: grid; place-content: center; justify-items: center; gap: 16px; padding: 24px; text-align: center; color: var(--pro-muted); }
    .d-foot { padding: 20px 24px 24px; border-top: 1px solid var(--pro-border); display: grid; gap: 14px; }
    .sum { display: flex; justify-content: space-between; font-size: 18px; font-weight: 600; }
    .d-foot small { color: var(--pro-subtle); font-size: 13px; }
    .demo { font-size: 13px; color: var(--pro-muted); text-align: center; }
    @media (max-width: 720px) {
      header { padding: 12px 16px; gap: 16px; } nav { display: none; }
    }
  `],
  template: `
    <div class="shop" proPage="light" #scroller>
      <p class="note">Free shipping on orders over \${{ freeShipping }}</p>
      <header>
        <a routerLink="/templates/shop" aria-label="Kiln home"><pro-brand [name]="name" /></a>
        <nav aria-label="Shop">
          <a routerLink="/templates/shop">Shop</a>
          <a href="#">Journal</a>
          <a href="#">Studio</a>
        </nav>
        <div class="end">
          <pro-theme-toggle />
          <button class="cart" #cartBtn type="button" (click)="store.drawer.set(true)" aria-haspopup="dialog"
            [attr.aria-label]="'Cart, ' + store.count() + (store.count() === 1 ? ' item' : ' items')">
            Cart <span class="cart-count" #count>{{ store.count() }}</span>
          </button>
        </div>
      </header>

      <router-outlet />

      <pro-footer-minimal [brand]="name" [links]="['Shipping', 'Returns', 'Care guide', 'Contact']" note="Fired in small batches" />

      <pro-drawer [(open)]="store.drawer" label="Cart">
        <div class="d-head">
          <h2>Your cart</h2>
          <button class="x" type="button" aria-label="Close cart" (click)="store.drawer.set(false)">×</button>
        </div>
        @if (store.rows().length) {
          <div class="ship" aria-live="polite">
            {{ store.toFreeShipping() ? 'Spend $' + store.toFreeShipping() + ' more for free shipping' : 'Your order ships free' }}
            <div class="track"><span class="fill" motionone [initial]="{ scaleX: shipped() }" [animate]="{ scaleX: shipped() }"
              [transition]="{ type: 'spring', stiffness: 200, damping: 30 }"></span></div>
          </div>
          <ul class="lines">
            @for (r of store.rows(); track r.key) {
              <li class="line" #line motionone [initial]="{ opacity: 0, y: 12 }" [animate]="{ opacity: 1, y: 0 }" [transition]="{ duration: 0.4 }">
                <span class="thumb"><shop-art [shape]="r.product.shape" [color]="r.color" /></span>
                <span class="meta">
                  <b>{{ r.product.name }}</b><span>{{ r.glaze }} · \${{ r.product.price }}</span>
                  <pro-quantity-stepper size="sm" [label]="r.product.name + ' quantity'" [value]="r.qty" (valueChange)="store.setQty(r.key, $event)" />
                </span>
                <span class="side">
                  \${{ r.total }}
                  <button class="rm" type="button" (click)="remove(r, line)">Remove</button>
                </span>
              </li>
            }
          </ul>
          <div class="d-foot">
            <div class="sum"><span>Subtotal</span><pro-number-ticker [value]="store.subtotal()" [from]="store.subtotal()" prefix="$" [duration]="0.6" /></div>
            <small>Taxes and shipping are worked out at checkout.</small>
            <button proButton="primary" size="lg" type="button" (click)="demo.set(true)">Checkout</button>
            <div *motionIf="demo()">
              <p class="demo" motionone [initial]="{ opacity: 0, y: -6 }" [animate]="{ opacity: 1, y: 0 }" [exit]="{ opacity: 0 }">
                This is a template: checkout isn't connected.
              </p>
            </div>
          </div>
        } @else {
          <div class="empty">
            <p>Your cart is empty.</p>
            <a proButton="secondary" routerLink="/templates/shop" (click)="store.drawer.set(false)">Browse the shop</a>
          </div>
        }
      </pro-drawer>
    </div>
  `,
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
