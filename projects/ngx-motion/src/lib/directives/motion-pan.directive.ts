import { DestroyRef, Directive, ElementRef, NgZone, PLATFORM_ID, afterNextRender, inject, input, output, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MotionAnimationService } from '../services/motion-animation.service';

type Point = { x: number; y: number };

export interface PanInfo {
  /** Pointer position, relative to the viewport. */
  point: Point;
  /** Movement since the last event. */
  delta: Point;
  /** Movement since the pan started (from where the pointer went down). */
  offset: Point;
  /** Pointer velocity in px/s. */
  velocity: Point;
}

export type SwipeDirection = 'left' | 'right' | 'up' | 'down';
export interface SwipeInfo extends PanInfo { direction: SwipeDirection; }

/** Neutral values the `whilePan` transforms return to. */
const NEUTRAL: Record<string, number> = {
  x: 0, y: 0, z: 0, rotate: 0, rotateX: 0, rotateY: 0, rotateZ: 0, skew: 0, skewX: 0, skewY: 0,
  scale: 1, scaleX: 1, scaleY: 1, scaleZ: 1,
};
const RELEASE = { type: 'spring', stiffness: 500, damping: 35 };

/**
 * Pan and swipe gestures: pointer movement reported as events, without moving
 * the element (use motionDrag for that).
 *
 *   <div motionPan (pan)="rotate($event.delta.x)" (swipe)="onSwipe($event.direction)"
 *     [whilePan]="{ scale: 0.97 }">…</div>
 *
 * - A pan starts once the pointer has moved `panThreshold` px; clicks still work.
 * - `swipe` fires on release when the pan went far enough (`swipeDistance`) or
 *   fast enough (`swipeVelocity`) along its main axis.
 * - `whilePan` styles apply while panning. On release, transforms (x, scale,
 *   rotate…) return to neutral and other styles to what they were before.
 * - `panAxis` limits panning to one axis and lets the other scroll on touch
 *   screens (sets `touch-action`).
 */
@Directive({
  selector: '[motionPan]',
  exportAs: 'motionPan',
  host: { '[style.touch-action]': 'touchAction()', '[class.motion-panning]': 'panning()' },
})
export class MotionPanDirective {
  /** Axis to pan on: 'x', 'y' or both (default, also for an empty attribute). */
  readonly motionPan = input<'x' | 'y' | 'both' | ''>('');
  readonly panThreshold = input(3);
  readonly swipeDistance = input(50);
  readonly swipeVelocity = input(500);
  readonly whilePan = input<Record<string, unknown> | null>(null);
  readonly panTransition = input<Record<string, unknown>>(RELEASE);
  readonly panDisabled = input(false);

  readonly panStart = output<PanInfo>();
  readonly pan = output<PanInfo>();
  readonly panEnd = output<PanInfo>();
  readonly swipe = output<SwipeInfo>();

  private readonly _panning = signal(false);
  readonly panning = this._panning.asReadonly();

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly motion = inject(MotionAnimationService);
  private readonly zone = inject(NgZone);

  constructor() {
    const destroyRef = inject(DestroyRef);
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    afterNextRender(() => this.zone.runOutsideAngular(() => this.bind(destroyRef)));
  }

  touchAction() {
    const axis = this.motionPan();
    return this.panDisabled() ? null : axis === 'x' ? 'pan-y' : axis === 'y' ? 'pan-x' : 'none';
  }

  /** The swipe a pan describes, if it went far or fast enough. */
  static swipeOf(info: PanInfo, distance: number, speed: number, axis: 'x' | 'y' | 'both' | '' = ''): SwipeDirection | null {
    const horizontal = axis === 'x' || (axis !== 'y' && Math.abs(info.offset.x) >= Math.abs(info.offset.y));
    const d = horizontal ? info.offset.x : info.offset.y;
    const v = horizontal ? info.velocity.x : info.velocity.y;
    // A fast flick counts only when it goes the same way as the pan
    if (Math.abs(d) < distance && (Math.abs(v) < speed || Math.sign(v) !== Math.sign(d))) return null;
    return horizontal ? (d > 0 ? 'right' : 'left') : (d > 0 ? 'down' : 'up');
  }

  private bind(destroyRef: DestroyRef) {
    const el = this.el;
    const on = <K extends keyof HTMLElementEventMap>(t: EventTarget, type: K, fn: (e: HTMLElementEventMap[K]) => void, opts?: AddEventListenerOptions) => {
      t.addEventListener(type, fn as EventListener, opts);
      destroyRef.onDestroy(() => t.removeEventListener(type, fn as EventListener, opts));
    };

    let pointer: number | null = null;
    let moved = false, swallowClick = false;
    let origin: Point = { x: 0, y: 0 }, last = { x: 0, y: 0, t: 0 }, velocity: Point = { x: 0, y: 0 }, delta: Point = { x: 0, y: 0 };
    let rest: Record<string, unknown> = {};

    const info = (e: PointerEvent): PanInfo => {
      const axis = this.motionPan();
      return {
        point: { x: e.clientX, y: e.clientY },
        delta: { x: axis === 'y' ? 0 : delta.x, y: axis === 'x' ? 0 : delta.y },
        offset: { x: axis === 'y' ? 0 : e.clientX - origin.x, y: axis === 'x' ? 0 : e.clientY - origin.y },
        velocity: { x: axis === 'y' ? 0 : velocity.x, y: axis === 'x' ? 0 : velocity.y },
      };
    };
    const emit = <T>(out: { emit(v: T): void }, v: T) => this.zone.run(() => out.emit(v));

    on(el, 'pointerdown', e => {
      if (this.panDisabled() || e.button !== 0 || pointer !== null) return;
      pointer = e.pointerId;
      moved = false;
      origin = { x: e.clientX, y: e.clientY };
      last = { x: e.clientX, y: e.clientY, t: e.timeStamp };
      velocity = { x: 0, y: 0 };
    });
    on(window, 'pointermove', e => {
      if (e.pointerId !== pointer) return;
      const axis = this.motionPan();
      const dx = axis === 'y' ? 0 : e.clientX - origin.x, dy = axis === 'x' ? 0 : e.clientY - origin.y;
      if (!moved) {
        if (Math.hypot(dx, dy) < this.panThreshold()) return;
        moved = true;
        el.setPointerCapture?.(e.pointerId);
        this._panning.set(true);
        const to = this.whilePan();
        if (to) {
          const { transition, ...styles } = to;
          rest = this.restingValues(styles);
          this.motion.animate(el, styles, (transition as Record<string, unknown>) ?? this.panTransition());
        }
        delta = { x: 0, y: 0 };
        emit(this.panStart, info(e));
      }
      const dt = Math.max(1, e.timeStamp - last.t) / 1000;
      delta = { x: e.clientX - last.x, y: e.clientY - last.y };
      velocity = { x: velocity.x * 0.2 + (delta.x / dt) * 0.8, y: velocity.y * 0.2 + (delta.y / dt) * 0.8 };
      last = { x: e.clientX, y: e.clientY, t: e.timeStamp };
      emit(this.pan, info(e));
    });
    const end = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      pointer = null;
      if (!moved) return;
      swallowClick = true;
      setTimeout(() => (swallowClick = false));
      if (e.timeStamp - last.t > 80) velocity = { x: 0, y: 0 };
      delta = { x: 0, y: 0 };
      this._panning.set(false);
      if (this.whilePan()) this.motion.animate(el, rest, this.panTransition());
      const done = info(e);
      emit(this.panEnd, done);
      const direction = e.type === 'pointerup' ? MotionPanDirective.swipeOf(done, this.swipeDistance(), this.swipeVelocity(), this.motionPan()) : null;
      if (direction) emit(this.swipe, { ...done, direction });
    };
    on(window, 'pointerup', end);
    on(window, 'pointercancel', end);
    on(el, 'click', e => { if (swallowClick) { e.preventDefault(); e.stopPropagation(); swallowClick = false; } }, { capture: true });
  }

  /** What each whilePan style returns to: neutral for transforms, the current value for the rest. */
  private restingValues(to: Record<string, unknown>) {
    const style = getComputedStyle(this.el);
    const rest: Record<string, unknown> = {};
    for (const key of Object.keys(to)) {
      if (key in NEUTRAL) rest[key] = NEUTRAL[key];
      else rest[key] = style.getPropertyValue(key.replace(/[A-Z]/g, c => '-' + c.toLowerCase())) || (style as unknown as Record<string, string>)[key];
    }
    return rest;
  }
}
