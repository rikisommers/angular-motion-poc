import {
  DestroyRef, Directive, ElementRef, Injector, NgZone, afterNextRender, effect, forwardRef, inject, input, model, output,
} from '@angular/core';
import { MotionAnimationService } from '../services/motion-animation.service';
import { MotionDragDirective } from './motion-drag.directive';

const LAYOUT_SPRING = { type: 'spring', stiffness: 550, damping: 45 };

/**
 * Drag-to-reorder lists, like Framer Motion's Reorder.Group / Reorder.Item.
 *
 *   <ul [(motionReorderGroup)]="items" reorderAxis="y">
 *     @for (item of items(); track item) {
 *       <li [motionReorderItem]="item" tabindex="0">{{ item }}</li>
 *     }
 *   </ul>
 *
 * - Drag an item along the axis; once it passes the middle of its neighbour
 *   the array is reordered (two-way bound, so `items` updates as you drag)
 *   and the other items glide to their new places.
 * - On release it springs into its new slot and `reorderEnd` fires with the
 *   final order.
 * - Keyboard: on a focused item, Alt + arrow keys move it one place.
 * - Track items by identity in `@for` (not `$index`), so the elements move
 *   with their values. Items can have different sizes.
 */
@Directive({
  selector: '[motionReorderGroup]',
  exportAs: 'motionReorderGroup',
})
export class MotionReorderGroupDirective<T = unknown> {
  /** The values, in order. Bind two-way: `[(motionReorderGroup)]="items"`. */
  readonly motionReorderGroup = model.required<T[]>();
  readonly reorderAxis = input<'x' | 'y'>('y');
  /** Spring the other items move on. */
  readonly reorderTransition = input<Record<string, unknown>>(LAYOUT_SPRING);
  /** The order after a drag or key move ends. */
  readonly reorderEnd = output<T[]>();

  private readonly items = new Set<MotionReorderItemDirective<T>>();
  private readonly motion = inject(MotionAnimationService);
  private readonly zone = inject(NgZone);
  private readonly injector = inject(Injector);
  /** A reorder waiting for the DOM to catch up. */
  private pending = false;

  /** @internal */
  register(item: MotionReorderItemDirective<T>) {
    this.items.add(item);
    return () => this.items.delete(item);
  }

  /** @internal An item moved by `offset` along the axis while dragged: swap it with a neighbour it has passed. */
  dragged(item: MotionReorderItemDirective<T>, offset: number, direction: number) {
    if (this.pending || !direction) return;
    const values = this.motionReorderGroup();
    const i = values.indexOf(item.motionReorderItem());
    if (i < 0) return;
    const lo = this.pos(item.el) + offset, hi = lo + this.size(item.el);
    const neighbour = this.find(values[i + direction]);
    if (!neighbour) return;
    const middle = this.pos(neighbour.el) + this.size(neighbour.el) / 2;
    if (direction > 0 ? hi > middle : lo < middle) this.move(item, i + direction);
  }

  /** @internal Move an item to a new index, animating the others into place. */
  move(item: MotionReorderItemDirective<T>, to: number) {
    const values = this.motionReorderGroup();
    const from = values.indexOf(item.motionReorderItem());
    if (from < 0 || to < 0 || to >= values.length || to === from || this.pending) return false;
    const before = new Map([...this.items].map(it => [it, this.pos(it.el)]));
    const next = [...values];
    next.splice(to, 0, ...next.splice(from, 1));
    this.pending = true;
    // Register before the change: set from outside the zone, the render runs
    // synchronously as zone.run exits, and a hook registered after it would
    // wait a frame, painting the moved items at their new places first.
    afterNextRender(() => {
      this.pending = false;
      const axis = this.reorderAxis();
      for (const it of this.items) {
        const was = before.get(it);
        if (was === undefined) continue;
        const moved = this.pos(it.el) - was;
        if (!moved) continue;
        if (it === item && it.drag.dragging()) {
          // Keep it under the pointer
          it.drag.rebase(axis === 'x' ? moved : 0, axis === 'y' ? moved : 0);
        } else {
          // Start from where it was on screen and glide into its new place
          const m = new DOMMatrix(getComputedStyle(it.el).transform);
          const now = (axis === 'x' ? m.m41 : m.m42) - moved;
          // Put it back where it was before this frame paints; the animation's first frame comes later
          it.el.style.transform = axis === 'x' ? `translateX(${now}px)` : `translateY(${now}px)`;
          this.zone.runOutsideAngular(() => this.motion.animate(it.el, { [axis]: [now, 0] }, this.reorderTransition()));
        }
      }
    }, { injector: this.injector });
    this.zone.run(() => this.motionReorderGroup.set(next));
    return true;
  }

  /** @internal */
  ended() {
    this.reorderEnd.emit(this.motionReorderGroup());
  }

  private find(value: T | undefined) {
    if (value === undefined) return undefined;
    for (const it of this.items) if (it.motionReorderItem() === value) return it;
    return undefined;
  }
  // Layout position (transforms ignored), so items mid-animation still count where they will land
  private pos(el: HTMLElement) { return this.reorderAxis() === 'x' ? el.offsetLeft : el.offsetTop; }
  private size(el: HTMLElement) { return this.reorderAxis() === 'x' ? el.offsetWidth : el.offsetHeight; }
}

/**
 * An item in a `motionReorderGroup`. Draggable along the group's axis; it
 * springs back into its slot on release. Accepts motionDrag's `dragTransition`
 * and `dragDisabled`, and emits `dragStart` / `dragMove` / `dragEnd`. Raised
 * (z-index 1) while it is away from its slot.
 */
@Directive({
  selector: '[motionReorderItem]',
  exportAs: 'motionReorderItem',
  hostDirectives: [{
    directive: MotionDragDirective,
    inputs: ['dragTransition', 'dragDisabled'],
    outputs: ['dragStart', 'dragMove', 'dragEnd'],
  }],
  host: {
    '[style.position]': '"relative"',
    '[style.z-index]': 'raised() ? 1 : null',
    '(keydown)': 'onKey($event)',
  },
})
export class MotionReorderItemDirective<T = unknown> {
  readonly motionReorderItem = input.required<T>();

  /** @internal */
  readonly drag = inject(MotionDragDirective, { self: true });
  /** @internal */
  readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly group = inject<MotionReorderGroupDirective<T>>(forwardRef(() => MotionReorderGroupDirective));

  constructor() {
    const unregister = this.group.register(this);
    inject(DestroyRef).onDestroy(unregister);
    effect(() => {
      // Free along the axis, and always back to the slot on release
      this.drag.overrides.set({ axis: this.group.reorderAxis(), constraints: { top: 0, right: 0, bottom: 0, left: 0 }, elastic: 1, momentum: false });
    });
    let last = 0;
    this.drag.dragStart.subscribe(() => (last = 0));
    this.drag.dragMove.subscribe(() => {
      const offset = this.offset();
      const direction = Math.sign(offset - last);
      last = offset;
      this.group.dragged(this, offset, direction);
    });
    this.drag.dragEnd.subscribe(() => this.group.ended());
  }

  raised() {
    return this.drag.dragging() || this.drag.x() !== 0 || this.drag.y() !== 0;
  }

  onKey(e: KeyboardEvent) {
    if (!e.altKey || e.target !== this.el) return;
    const axis = this.group.reorderAxis();
    const step = axis === 'y'
      ? (e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0)
      : (e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0);
    if (!step) return;
    e.preventDefault();
    const values = this.group.motionReorderGroup();
    const i = values.indexOf(this.motionReorderItem());
    if (this.group.move(this, i + step)) {
      // Moving the element in the DOM can drop focus
      afterNextRender(() => { this.el.focus(); this.group.ended(); }, { injector: this.injector });
    }
  }

  private readonly injector = inject(Injector);
  private offset() { return this.group.reorderAxis() === 'x' ? this.drag.x() : this.drag.y(); }
}
