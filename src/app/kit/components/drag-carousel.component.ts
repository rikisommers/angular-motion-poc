import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, TemplateRef, afterNextRender, computed, contentChild, inject, input, signal, viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { DragInfo, MotionDragDirective } from '@hilux/ngx-motion';

/**
 * A row of cards you drag (or flick) sideways; it snaps to a card. Previous /
 * next buttons, arrow keys and a progress bar; tabbing to a card brings it
 * into view. Card content comes from an ng-template:
 *
 *   <kit-drag-carousel [items]="useCases" label="Use cases" [itemWidth]="340">
 *     <ng-template let-item>…</ng-template>
 *   </kit-drag-carousel>
 */
@Component({
  selector: 'kit-drag-carousel',
  imports: [NgTemplateOutlet, MotionDragDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'region', 'aria-roledescription': 'carousel', '[attr.aria-label]': 'label()' },
  styleUrl: './drag-carousel.component.scss',
  templateUrl: './drag-carousel.component.html',
})
export class KitDragCarouselComponent<T = unknown> {
  readonly items = input.required<T[]>();
  readonly label = input('Carousel');
  readonly itemWidth = input(320);
  readonly gap = input(20);

  readonly tpl = contentChild.required(TemplateRef);
  private readonly drag = viewChild.required(MotionDragDirective);
  private readonly win = viewChild.required<ElementRef<HTMLElement>>('win');
  private readonly width = signal(0);

  /** Furthest the track can move. */
  private readonly maxShift = computed(() => {
    const n = this.items().length;
    return Math.max(0, n * this.itemWidth() + (n - 1) * this.gap() - this.width());
  });
  /** One stop per card, the last one where the track's end meets the window's. */
  readonly snaps = computed(() => {
    const step = this.itemWidth() + this.gap(), max = this.maxShift();
    const stops: number[] = [];
    for (let i = 0; i < this.items().length; i++) {
      const s = Math.min(i * step, max);
      if (!stops.length || s > stops[stops.length - 1] + 1) stops.push(s);
      if (s >= max) break;
    }
    return stops.map(s => -s);
  });
  readonly index = computed(() => {
    const x = this.drag().x(), snaps = this.snaps();
    return snaps.reduce((best, s, i) => (Math.abs(s - x) < Math.abs(snaps[best] - x) ? i : best), 0);
  });
  readonly progress = computed(() => (this.maxShift() ? Math.min(1, Math.max(0, -this.drag().x() / this.maxShift())) : 1));

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const ro = new ResizeObserver(() => {
        this.width.set(this.win().nativeElement.clientWidth);
        // Keep the current card in place after a resize
        this.go(Math.min(this.index(), this.snaps().length - 1), false);
      });
      ro.observe(this.win().nativeElement);
      destroyRef.onDestroy(() => ro.disconnect());
    });
  }

  go(i: number, animate = true) {
    const snaps = this.snaps();
    const target = snaps[Math.max(0, Math.min(snaps.length - 1, i))] ?? 0;
    this.drag().moveTo(target, 0, animate ? undefined : { duration: 0 });
  }

  /** Bring a card into view (e.g. when tabbing to it), unless it already is. */
  show(i: number) {
    const left = i * (this.itemWidth() + this.gap()) + this.drag().x();
    if (left >= 0 && left + this.itemWidth() <= this.width()) return;
    // The window must not scroll natively to the focused card: we move the track instead
    this.win().nativeElement.scrollLeft = 0;
    const snaps = this.snaps();
    const want = -i * (this.itemWidth() + this.gap());
    const nearest = snaps.reduce((best, s, k) => (Math.abs(s - want) < Math.abs(snaps[best] - want) ? k : best), 0);
    this.go(nearest);
  }

  onEnd(_: DragInfo) { /* snapping is handled by motionDrag; kept for overrides */ }

  onKey(e: KeyboardEvent) {
    if (e.target !== this.win().nativeElement) return;
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    this.go(this.index() + d);
  }
}
