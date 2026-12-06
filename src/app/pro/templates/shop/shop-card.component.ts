import { ChangeDetectionStrategy, Component, ElementRef, computed, input, output, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProBadgeComponent } from '../../ui';
import { ShopArtComponent } from './shop-art.component';
import { Product } from './shop-data';

export interface ShopCardOpen { product: Product; glaze: string; art: HTMLElement; }

/**
 * A product in a grid: image, name, price and glaze dots. Hovering a dot
 * previews that glaze; quick add puts it in the cart without leaving the grid.
 * The page decides what opening and adding look like (outputs).
 */
@Component({
  selector: 'shop-card',
  imports: [RouterLink, ShopArtComponent, ProBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-slug]': 'product().slug' },
  styles: [`
    :host { display: block; position: relative; }
    .media { position: relative; }
    .art { position: relative; display: block; z-index: 0; aspect-ratio: 4 / 5; border-radius: 12px; overflow: hidden; }
    .art shop-art { transition: transform .6s cubic-bezier(.22, 1, .36, 1); }
.media:hover .art shop-art { transform: scale(1.04); }
    pro-badge { position: absolute; top: 12px; left: 12px; }
    .row { margin-top: 12px; color: inherit; display: flex; justify-content: space-between; gap: 12px; font-size: 15px; }
    .row b { font-weight: 600; }
    .price { font-variant-numeric: tabular-nums; }
    .dots { display: flex; gap: 6px; margin-top: 8px; }
    .dot { width: 14px; height: 14px; border-radius: 50%; border: 1px solid color-mix(in srgb, var(--pro-fg) 22%, transparent); padding: 0; cursor: pointer; transition: transform .2s; }
    .dot.on { box-shadow: 0 0 0 2px var(--pro-bg), 0 0 0 3px var(--pro-fg); }
    .dot:hover { transform: scale(1.2); }
    .add { position: absolute; right: 12px; bottom: 12px; height: 36px; padding: 0 14px; border-radius: 999px; border: 0; cursor: pointer;
      background: var(--pro-bg); color: var(--pro-fg); font-size: 14px; box-shadow: var(--pro-shadow);
      opacity: 0; transform: translateY(6px); transition: opacity .25s, transform .25s; }
    :host(:hover) .add, .add:focus-visible { opacity: 1; transform: none; }
    @media (hover: none) { .add { opacity: 1; transform: none; } }
  `],
  template: `
    <div class="media">
      <a class="art" #art [routerLink]="link()" [queryParams]="{ glaze: glaze() }" (click)="onOpen($event)">
        <shop-art [shape]="product().shape" [color]="color()" [label]="product().name + ', $' + product().price + ', ' + glaze()" />
        @if (product().isNew) { <pro-badge>New</pro-badge> }
      </a>
      <button class="add" type="button" (click)="onAdd()" [attr.aria-label]="'Add ' + product().name + ' in ' + glaze() + ' to cart'">+ Add</button>
    </div>
    <!-- Same destination for pointer users; the image link above is the one in the tab order -->
    <a class="row" tabindex="-1" aria-hidden="true" [routerLink]="link()" [queryParams]="{ glaze: glaze() }" (click)="onOpen($event)">
      <b>{{ product().name }}</b><span class="price">\${{ product().price }}</span>
    </a>
    <div class="dots" role="group" [attr.aria-label]="product().name + ' glazes'">
      @for (g of product().glazes; track g.name) {
        <button type="button" class="dot" [class.on]="g.name === glaze()" [style.background]="g.color" [attr.aria-label]="g.name"
          [attr.aria-pressed]="g.name === glaze()" (mouseenter)="pick.set(g.name)" (focus)="pick.set(g.name)" (click)="pick.set(g.name)"></button>
      }
    </div>
  `,
})
export class ShopCardComponent {
  readonly product = input.required<Product>();
  /** Glaze to show first (e.g. the one just viewed on the product page). */
  readonly initialGlaze = input<string | null>(null);
  readonly open = output<ShopCardOpen>();
  readonly quickAdd = output<ShopCardOpen>();

  readonly pick = signal<string | null>(null);
  readonly glaze = computed(() => this.pick() ?? this.initialGlaze() ?? this.product().glazes[0].name);
  readonly color = computed(() => this.product().glazes.find(g => g.name === this.glaze())?.color ?? this.product().glazes[0].color);
  readonly link = computed(() => ['/templates/shop/p', this.product().slug]);
  private readonly art = viewChild.required<ElementRef<HTMLElement>>('art');

  /** The image element, for transitions. */
  artElement() {
    return this.art().nativeElement;
  }

  onOpen(e: MouseEvent) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    this.open.emit({ product: this.product(), glaze: this.glaze(), art: this.art().nativeElement });
  }

  onAdd() {
    this.quickAdd.emit({ product: this.product(), glaze: this.glaze(), art: this.art().nativeElement });
  }
}
