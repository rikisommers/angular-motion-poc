import {
  ChangeDetectionStrategy, Component, ElementRef, TemplateRef, computed, contentChild, inject, input, output, signal, viewChildren,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { DragInfo, MotionAnimationService, MotionDragDirective, MotionOneDirective } from 'ngx-motion';
import { prefersReducedMotion } from '../shared/pro-page';

export type SwipeDirection = 'left' | 'right';
export interface SwipeEvent<T> { item: T; direction: SwipeDirection; }

const THRESHOLD = 110;

/**
 * A stack of cards: drag the top one left or right past a threshold (or flick
 * it) to throw it off; the next one rises into place. Under the threshold it
 * springs back. Buttons do the same for keyboard and screen-reader users.
 *
 *   <pro-swipe-stack [items]="actions" leftLabel="Reject" rightLabel="Approve" (swiped)="decide($event)">
 *     <ng-template let-item>…</ng-template>
 *   </pro-swipe-stack>
 *
 * Inside the card template, elements with `data-swipe="left"` / `"right"` fade
 * in as the card heads that way (stamps, labels).
 */
@Component({
  selector: 'pro-swipe-stack',
  imports: [NgTemplateOutlet, MotionOneDirective, MotionDragDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(keydown)': 'onKey($event)' },
  styles: [`
    :host { display: grid; justify-items: center; gap: 24px; }
    .stack { position: relative; width: 100%; max-width: var(--w, 360px); height: var(--h, 420px); }
    .slot { position: absolute; inset: 0; }
    .card { position: absolute; inset: 0; cursor: grab; user-select: none; -webkit-user-select: none; }
    .card.motion-dragging { cursor: grabbing; }
    .empty { position: absolute; inset: 0; display: grid; place-items: center; }
    .btns { display: flex; gap: 12px; }
    .btns button { height: 44px; padding: 0 20px; border-radius: 999px; border: 1px solid var(--pro-border-strong); background: transparent; color: var(--pro-fg);
      font-size: 15px; cursor: pointer; transition: background-color .2s; }
    .btns button:hover:not(:disabled) { background: var(--pro-surface-2); }
    .btns button:last-child { background: var(--pro-fg); color: var(--pro-bg); border-color: var(--pro-fg); }
    .btns button:disabled { opacity: .4; cursor: default; }
  `],
  template: `
    <div class="stack" [style.--w]="width() + 'px'" [style.--h]="height() + 'px'" aria-live="polite">
      @for (c of visible(); track c.key; let i = $index) {
        <div class="slot" [style.zIndex]="10 - i" motionone [initial]="{ scale: 0.85, y: 42, opacity: 0 }"
          [animate]="{ scale: 1 - i * 0.05, y: i * 16, opacity: i > 2 ? 0 : 1 }" [transition]="{ type: 'spring', stiffness: 300, damping: 28 }"
          [attr.aria-hidden]="i > 0">
          <div class="card" motionDrag="x" [dragDisabled]="i > 0 || busy()" [dragMomentum]="false" [dragElastic]="1"
            (dragMove)="onMove($event)" (dragEnd)="onEnd($event)">
            <ng-container *ngTemplateOutlet="tpl(); context: { $implicit: c.item, index: c.key }" />
          </div>
        </div>
      } @empty {
        <div class="empty"><ng-content select="[stack-empty]" /></div>
      }
    </div>
    <div class="btns">
      <button type="button" (click)="throw('left')" [disabled]="!visible().length || busy()">← {{ leftLabel() }}</button>
      <button type="button" (click)="throw('right')" [disabled]="!visible().length || busy()">{{ rightLabel() }} →</button>
    </div>
  `,
})
export class ProSwipeStackComponent<T = unknown> {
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
