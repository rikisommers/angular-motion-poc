import { ChangeDetectionStrategy, Component, ElementRef, computed, input, output, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { KitBadgeComponent } from '../../ui';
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
  imports: [RouterLink, ShopArtComponent, KitBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-slug]': 'product().slug' },
  styleUrl: './shop-card.component.scss',
  templateUrl: './shop-card.component.html',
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
