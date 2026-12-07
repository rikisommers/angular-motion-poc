import { DestroyRef, Directive, ElementRef, NgZone, PLATFORM_ID, afterNextRender, computed, inject, input, output, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MotionAnimationService } from '../services/motion-animation.service';

/** Limits for the drag offset, in px from where the element rests. */
export interface DragBounds { top?: number; right?: number; bottom?: number; left?: number; }

/** Offsets the element settles on after a release, per axis. */
export interface DragSnap { x?: number[]; y?: number[]; }

export interface DragInfo {
  /** Current offset from the resting position. */
  x: number;
  y: number;
  /** Offset since the drag started. */
  offset: { x: number; y: number };
  /** Pointer velocity in px/s. */
  velocity: { x: number; y: number };
}

const SETTLE = { type: 'spring', stiffness: 380, damping: 38 };

/**
 * Settings another directive on the same element can impose (e.g. a reorder
 * item fixes the axis and always settles back to its slot).
 * @internal
 */
export interface DragOverrides {
  axis?: 'x' | 'y' | 'both';
  constraints?: DragBounds;
  elastic?: number;
  momentum?: boolean;
}

/**
 * Drag with constraints, elastic edges, momentum and snap points.
 *
 *   <div motionDrag>free drag</div>
 *   <div motionDrag="x" dragConstraints="parent">a track inside its window</div>
 *   <div motionDrag="x" [dragSnap]="{ x: [0, -320, -640] }" (dragEnd)="onEnd($event)">a snapping carousel</div>
 *
 * - Moves the element with `x`/`y`, so it composes with whileTap scale etc.
 *   Don't give the element a CSS transform of its own (wrap it instead).
 * - Starts after the pointer moves `dragThreshold` px, so clicks on links and
 *   buttons inside still work; the click that ends a drag is swallowed.
 * - Sets `touch-action` so the other axis keeps scrolling on touch screens.
 * - On release it glides on (momentum) and settles inside the constraints, or
 *   on the snap point nearest to where it was heading.
 *
 * Drag by a handle (a title bar, a grip): give the handle
 * `[motionDragHandle]="win"` (with `#win="motionDrag"`), and the element
 * itself stops starting drags. Or call `start(event)` from any pointerdown.
 */
@Directive({
  selector: '[motionDrag]',
  exportAs: 'motionDrag',
  host: { '[style.touch-action]': 'touchAction()', '[class.motion-dragging]': 'dragging()' },
})
export class MotionDragDirective {
  /** Axis: 'x', 'y', or both (default, also for an empty attribute). */
  readonly motionDrag = input<'x' | 'y' | 'both' | ''>('');
  /** 'parent' keeps the element within its parent; or pixel bounds from the resting position; or an element. */
  readonly dragConstraints = input<'parent' | DragBounds | Element | null>(null);
  /** How far it stretches past the constraints: 0 (hard stop) to 1 (no resistance). */
  readonly dragElastic = input(0.35);
  /** Keep moving after release, in the direction it was thrown. */
  readonly dragMomentum = input(true);
  readonly dragSnap = input<DragSnap | null>(null);
  /** Spring used to settle after release and for moveTo(). */
  readonly dragTransition = input<Record<string, unknown>>(SETTLE);
  readonly dragThreshold = input(3);
  readonly dragDisabled = input(false);
  /**
   * Whether pressing the element itself starts a drag. By default yes, unless
   * it has a motionDragHandle; set false to start drags only with start().
   */
  readonly dragListener = input<boolean | undefined>(undefined);

  readonly dragStart = output<DragInfo>();
  readonly dragMove = output<DragInfo>();
  readonly dragEnd = output<DragInfo>();

  private readonly _x = signal(0);
  private readonly _y = signal(0);
  private readonly _dragging = signal(false);
  /** Offset from the resting position, updated as it moves (also while settling). */
  readonly x = this._x.asReadonly();
  readonly y = this._y.asReadonly();
  readonly dragging = this._dragging.asReadonly();

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly motion = inject(MotionAnimationService);
  private readonly zone = inject(NgZone);
  private settle?: { stop(): void; then(fn: () => void): Promise<void> };
  private raf = 0;
  /** Offset when the current drag started, and its limits (both in offset space). */
  private dragFrom = { x: 0, y: 0 };
  private limits: Required<DragBounds> = { top: -Infinity, left: -Infinity, right: Infinity, bottom: Infinity };

  /** @internal Set by directives that build on drag (see DragOverrides). */
  readonly overrides = signal<DragOverrides>({});

  /** @internal Handles registered by motionDragHandle. */
  readonly handles = signal(0);
  /** Whether the element's own pointerdown starts a drag. */
  private readonly listens = computed(() => this.dragListener() ?? this.handles() === 0);
  private begin?: (e: PointerEvent) => void;

  constructor() {
    const destroyRef = inject(DestroyRef);
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    afterNextRender(() => this.zone.runOutsideAngular(() => this.bind(destroyRef)));
    destroyRef.onDestroy(() => { cancelAnimationFrame(this.raf); this.settle?.stop(); });
  }

  touchAction() {
    const axis = this.axis();
    return this.dragDisabled() || !this.listens() ? null : axis === 'x' ? 'pan-y' : axis === 'y' ? 'pan-x' : 'none';
  }

  /**
   * Start a drag from a pointerdown somewhere else (a handle, a button):
   * `(pointerdown)="win.start($event)"`. Give that element `touch-action: none`
   * so touch screens don't scroll instead.
   */
  start(event: PointerEvent) {
    this.begin?.(event);
  }

  /** Move to an offset (e.g. from prev/next buttons), on the drag spring unless you pass a transition. */
  moveTo(x: number, y = this._y(), transition: Record<string, unknown> = this.dragTransition()) {
    this.zone.runOutsideAngular(() => this.glide({ x, y }, transition, { x: 0, y: 0 }));
  }

  /**
   * The element's resting place moved by (dx, dy) in the layout (e.g. it was
   * moved in the DOM mid-drag). Shift the offset the other way so it stays
   * where it is on screen, under the pointer.
   */
  rebase(dx: number, dy: number) {
    if (!dx && !dy) return;
    this.dragFrom = { x: this.dragFrom.x - dx, y: this.dragFrom.y - dy };
    const x = this._x() - dx, y = this._y() - dy;
    this._x.set(x); this._y.set(y);
    this.motion.animate(this.el, { x, y }, { duration: 0 });
    if (this._dragging()) this.limits = this.bounds();
  }

  private axis() { return this.overrides().axis ?? this.motionDrag(); }
  private axisX() { return this.axis() !== 'y'; }
  private axisY() { return this.axis() !== 'x'; }

  /** The offset actually on screen (mid-animation included). */
  private read() {
    const m = new DOMMatrix(getComputedStyle(this.el).transform);
    return { x: m.m41, y: m.m42 };
  }

  /** Animate to an offset, keeping the x/y signals in step each frame. */
  private glide(to: { x: number; y: number }, t: Record<string, unknown>, velocity: { x: number; y: number }) {
    this.settle?.stop();
    const settle = this.motion.animate(this.el, to, { ...t, x: { ...t, velocity: velocity.x }, y: { ...t, velocity: velocity.y } });
    this.settle = settle;
    cancelAnimationFrame(this.raf);
    const tick = () => {
      if (this.settle !== settle) return;
      const p = this.read();
      this._x.set(p.x); this._y.set(p.y);
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
    settle.then(() => {
      if (this.settle !== settle) return;
      cancelAnimationFrame(this.raf);
      this.settle = undefined;
      this._x.set(to.x); this._y.set(to.y);
    });
  }

  private bounds(): Required<DragBounds> {
    const c = this.overrides().constraints ?? this.dragConstraints();
    const none = { top: -Infinity, left: -Infinity, right: Infinity, bottom: Infinity };
    if (!c) return none;
    if (c === 'parent' || c instanceof Element) {
      const box = c === 'parent' ? this.el.parentElement : (c as Element);
      if (!box) return none;
      const p = box.getBoundingClientRect();
      const r = this.el.getBoundingClientRect();
      // Resting box: where it would be with no drag offset
      const left = r.left - this._x(), top = r.top - this._y();
      // Between "left edges aligned" and "right edges aligned": keeps a smaller
      // element inside the box, and a larger one (a carousel track) covering it
      const ax = p.left - left, bx = p.right - (left + r.width);
      const ay = p.top - top, by = p.bottom - (top + r.height);
      return { left: Math.min(ax, bx), right: Math.max(ax, bx), top: Math.min(ay, by), bottom: Math.max(ay, by) };
    }
    const b = c as DragBounds;
    return { top: b.top ?? -Infinity, left: b.left ?? -Infinity, right: b.right ?? Infinity, bottom: b.bottom ?? Infinity };
  }

  private elastic(v: number, min: number, max: number) {
    const e = this.overrides().elastic ?? this.dragElastic();
    if (v < min) return min + (v - min) * e;
    if (v > max) return max + (v - max) * e;
    return v;
  }

  private target(pos: number, v: number, min: number, max: number, snap: number[] | undefined) {
    // Where a throw would carry it (as a decaying glide), then held inside the bounds
    const projected = (this.overrides().momentum ?? this.dragMomentum()) ? pos + v * 0.2 : pos;
    if (snap?.length) {
      const within = snap.filter(s => s >= min && s <= max);
      const points = within.length ? within : snap;
      return points.reduce((best, s) => (Math.abs(s - projected) < Math.abs(best - projected) ? s : best), points[0]);
    }
    return Math.min(max, Math.max(min, projected));
  }

  private info(velocity: { x: number; y: number }): DragInfo {
    const x = this._x(), y = this._y(), start = this.dragFrom;
    return { x, y, offset: { x: x - start.x, y: y - start.y }, velocity };
  }

  private bind(destroyRef: DestroyRef) {
    const el = this.el;
    const on = <K extends keyof HTMLElementEventMap>(t: EventTarget, type: K, fn: (e: HTMLElementEventMap[K]) => void, opts?: AddEventListenerOptions) => {
      t.addEventListener(type, fn as EventListener, opts);
      destroyRef.onDestroy(() => t.removeEventListener(type, fn as EventListener, opts));
    };

    let pointer: number | null = null;
    let origin = { x: 0, y: 0 }, last = { x: 0, y: 0, t: 0 }, velocity = { x: 0, y: 0 };
    let moved = false;
    let swallowClick = false;

    const set = (x: number, y: number) => {
      this._x.set(x); this._y.set(y);
      this.motion.animate(el, { x, y }, { duration: 0 });
    };

    on(el, 'dragstart', e => e.preventDefault());
    const begin = (e: PointerEvent) => {
      if (this.dragDisabled() || e.button !== 0 || pointer !== null) return;
      pointer = e.pointerId;
      moved = false;
      // Catch it mid-settle where it is
      this.settle?.stop();
      this.settle = undefined;
      cancelAnimationFrame(this.raf);
      const now = this.read();
      this._x.set(now.x); this._y.set(now.y);
      origin = { x: e.clientX, y: e.clientY };
      this.dragFrom = { x: now.x, y: now.y };
      last = { x: e.clientX, y: e.clientY, t: e.timeStamp };
      velocity = { x: 0, y: 0 };
    };
    this.begin = begin;
    on(el, 'pointerdown', e => { if (this.listens()) begin(e); });
    // Moves and release are heard on the window from pointerdown on: a quick first
    // movement can leave the element before the drag has started
    on(window, 'pointermove', e => {
      if (e.pointerId !== pointer) return;
      const dx = this.axisX() ? e.clientX - origin.x : 0;
      const dy = this.axisY() ? e.clientY - origin.y : 0;
      if (!moved) {
        if (Math.hypot(dx, dy) < this.dragThreshold()) return;
        moved = true;
        this.limits = this.bounds();
        el.setPointerCapture(e.pointerId);
        this._dragging.set(true);
        this.dragStart.emit(this.info(velocity));
      }
      const dt = Math.max(1, e.timeStamp - last.t) / 1000;
      // Smoothed pointer velocity
      velocity = {
        x: velocity.x * 0.2 + ((e.clientX - last.x) / dt) * 0.8,
        y: velocity.y * 0.2 + ((e.clientY - last.y) / dt) * 0.8,
      };
      last = { x: e.clientX, y: e.clientY, t: e.timeStamp };
      const start = this.dragFrom, bounds = this.limits;
      set(
        this.axisX() ? this.elastic(start.x + dx, bounds.left, bounds.right) : start.x,
        this.axisY() ? this.elastic(start.y + dy, bounds.top, bounds.bottom) : start.y,
      );
      this.dragMove.emit(this.info(velocity));
    });
    const end = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      pointer = null;
      if (!moved) return;
      swallowClick = true;
      setTimeout(() => (swallowClick = false));
      // A pause before letting go means no throw
      if (e.timeStamp - last.t > 80) velocity = { x: 0, y: 0 };
      if (!this.axisX()) velocity.x = 0;
      if (!this.axisY()) velocity.y = 0;
      this._dragging.set(false);
      const snap = this.dragSnap(), bounds = this.limits, start = this.dragFrom;
      const x = this.target(this._x(), velocity.x, bounds.left, bounds.right, this.axisX() ? snap?.x : undefined);
      const y = this.target(this._y(), velocity.y, bounds.top, bounds.bottom, this.axisY() ? snap?.y : undefined);
      this.glide({ x, y }, this.dragTransition(), velocity);
      this.dragEnd.emit({ x, y, offset: { x: x - start.x, y: y - start.y }, velocity });
    };
    on(window, 'pointerup', end);
    on(window, 'pointercancel', end);
    // The click that ends a drag is not a click (heard on the window: a drag
    // started from a handle outside the element ends with a click there)
    on(window, 'click', e => { if (swallowClick) { e.preventDefault(); e.stopPropagation(); swallowClick = false; } }, { capture: true });
  }
}

/**
 * Makes an element the handle of a motionDrag: pressing it drags the other
 * element, which no longer starts drags itself (see dragListener).
 *
 *   <div class="window" motionDrag dragConstraints="parent" #win="motionDrag">
 *     <header [motionDragHandle]="win">Title</header>
 *     <p>Text here can be selected; only the header drags the window.</p>
 *   </div>
 */
@Directive({
  selector: '[motionDragHandle]',
  host: { '[style.touch-action]': '"none"', '(pointerdown)': 'press($event)' },
})
export class MotionDragHandleDirective {
  readonly motionDragHandle = input.required<MotionDragDirective>();
  private registered?: MotionDragDirective;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.registered?.handles.update(n => n - 1));
  }

  ngOnChanges() {
    const drag = this.motionDragHandle();
    if (drag === this.registered) return;
    this.registered?.handles.update(n => n - 1);
    drag.handles.update(n => n + 1);
    this.registered = drag;
  }

  press(event: PointerEvent) {
    this.motionDragHandle().start(event);
  }
}
