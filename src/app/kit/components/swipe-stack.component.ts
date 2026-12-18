import {
  ChangeDetectionStrategy, Component, ElementRef, TemplateRef, computed, contentChild, inject, input, output, signal, viewChildren,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { DragInfo, MotionAnimationService, MotionDragDirective, MotionOneDirective } from '@hilux/ngx-motion';
import { prefersReducedMotion } from '../shared/kit-page';

export type SwipeDirection = 'left' | 'right';
export interface SwipeEvent<T> { item: T; direction: SwipeDirection; }

const THRESHOLD = 110;

/**
 * A stack of cards: drag the top one left or right past a threshold (or flick
 * it) to throw it off; the next one rises into place. Under the threshold it
 * springs back. Buttons do the same for keyboard and screen-reader users.
 *
 *   <kit-swipe-stack [items]="actions" leftLabel="Reject" rightLabel="Approve" (swiped)="decide($event)">
 *     <ng-template let-item>…</ng-template>
 *   </kit-swipe-stack>
 *
 * Inside the card template, elements with `data-swipe="left"` / `"right"` fade
 * in as the card heads that way (stamps, labels).
 */
@Component({
  selector: 'kit-swipe-stack',
  imports: [NgTemplateOutlet, MotionOneDirective, MotionDragDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(keydown)': 'onKey($event)' },
  styleUrl: './swipe-stack.component.scss',
  templateUrl: './swipe-stack.component.html',
})
export class KitSwipeStackComponent<T = unknown> {
  readonly items = input.required<T[]>();
  readonly leftLabel = input('Skip');
  readonly rightLabel = input('Keep');
  /** Start again from the first card when the last one is gone. */
  readonly loop = input(true);
  readonly width = input(360);
  readonly height = input(420);
  readonly swiped = output<SwipeEvent<T>>();

  readonly tpl = contentChild.required(TemplateRef);
  private readonly cards = viewChildren(MotionDragDirective, { read: ElementRef });
  private readonly drags = viewChildren(MotionDragDirective);
  private readonly motion = inject(MotionAnimationService);

  /** How many cards have gone. */
  private readonly pos = signal(0);
  readonly busy = signal(false);
  readonly visible = computed(() => {
    const items = this.items(), n = items.length, pos = this.pos();
    const out: { key: number; item: T }[] = [];
    for (let k = pos; k < pos + 4 && n; k++) {
      if (!this.loop() && k >= n) break;
      out.push({ key: k, item: items[k % n] });
    }
    return out;
  });

  onMove(e: DragInfo) {
    const el = this.top();
    if (!el) return;
    this.lean(el, e.x / THRESHOLD);
    this.motion.animate(el, { rotate: e.x * 0.05 }, { duration: 0 });
  }

  onEnd(e: DragInfo) {
    const dir = e.x > THRESHOLD || e.velocity.x > 700 ? 'right' : e.x < -THRESHOLD || e.velocity.x < -700 ? 'left' : null;
    if (dir) { this.throw(dir, e.velocity.x); return; }
    // Not far enough: back to the middle
    const el = this.top();
    this.drags()[0]?.moveTo(0, 0);
    if (el) {
      this.lean(el, 0);
      this.motion.animate(el, { rotate: 0 }, { type: 'spring', stiffness: 380, damping: 30 });
    }
  }

  /** Throw the top card off to one side, then promote the next. */
  async throw(direction: SwipeDirection, velocity = 0) {
    const el = this.top();
    const top = this.visible()[0];
    if (!el || !top || this.busy()) return;
    this.busy.set(true);
    const sign = direction === 'right' ? 1 : -1;
    this.lean(el, sign);
    if (!prefersReducedMotion()) {
      const distance = sign * Math.max(this.width() * 1.6, Math.abs(velocity) * 0.4);
      await this.motion.animate(el, { x: distance, rotate: sign * 24, opacity: 0 }, { duration: 0.4, ease: [0.4, 0, 1, 1] });
    }
    this.pos.update(p => p + 1);
    this.busy.set(false);
    this.swiped.emit({ item: top.item, direction });
  }

  onKey(e: KeyboardEvent) {
    if ((e.target as HTMLElement).closest('button')) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); this.throw('left'); }
    if (e.key === 'ArrowRight') { e.preventDefault(); this.throw('right'); }
  }

  /**
   * Fade in the card's `data-swipe` hints for the side it leans to (-1 … 1).
   * Set from here because the card's content belongs to the parent's template,
   * out of reach of this component's styles.
   */
  private lean(el: HTMLElement, amount: number) {
    el.querySelectorAll<HTMLElement>('[data-swipe]').forEach(hint => {
      const side = hint.dataset['swipe'] === 'right' ? 1 : -1;
      hint.style.opacity = String(Math.min(1, Math.max(0, amount * side)));
    });
  }

  private top() {
    return this.cards()[0]?.nativeElement as HTMLElement | undefined;
  }
}
