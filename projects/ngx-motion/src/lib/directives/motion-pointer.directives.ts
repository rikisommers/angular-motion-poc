import { DestroyRef, Directive, ElementRef, NgZone, PLATFORM_ID, afterNextRender, inject, input, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MotionAnimationService } from '../services/motion-animation.service';

/** Spring used by the pointer directives unless you pass your own. */
export const POINTER_SPRING = { type: 'spring', stiffness: 260, damping: 20, mass: 0.6 };

function reducedMotion() {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Adds listeners outside Angular's zone (pointer moves never need change
 * detection; signals they set still update views) and removes them on destroy.
 * Call in an injection context.
 */
function listener() {
  const zone = inject(NgZone);
  const destroyRef = inject(DestroyRef);
  return (target: EventTarget, type: string, fn: (e: PointerEvent) => void, options?: AddEventListenerOptions) => {
    const h = fn as EventListener;
    zone.runOutsideAngular(() => target.addEventListener(type, h, options));
    destroyRef.onDestroy(() => target.removeEventListener(type, h, options));
  };
}

/**
 * Magnetic pull: while a mouse pointer is over (or near) the element, it leans
 * toward the pointer, then springs back when the pointer leaves.
 *
 *   <button motionMagnetic>Get started</button>
 *   <a [motionMagnetic]="0.5" [magneticRadius]="60">Strong pull, wide reach</a>
 *
 * Moves the element with `x`/`y`, so it composes with scale or rotate from
 * other ngx-motion directives. Touch input and reduced motion are ignored.
 */
@Directive({ selector: '[motionMagnetic]', exportAs: 'motionMagnetic' })
export class MotionMagneticDirective {
  /** How far it follows: 0 (none) to 1 (centre sits under the pointer). Default 0.3. */
  readonly motionMagnetic = input<number | ''>('');
  /** Extra reach around the element, in px. */
  readonly magneticRadius = input(24);
  readonly magneticTransition = input<Record<string, unknown>>(POINTER_SPRING);

  private readonly _active = signal(false);
  /** True while the pointer is within reach. */
  readonly active = this._active.asReadonly();

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const motion = inject(MotionAnimationService);
    const listen = listener();
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;

    afterNextRender(() => {
      if (reducedMotion()) return;
      let x = 0, y = 0;
      listen(document, 'pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        // Measure the resting box: undo the current pull
        const r = el.getBoundingClientRect();
        const left = r.left - x, top = r.top - y, reach = this.magneticRadius();
        const inside = e.clientX >= left - reach && e.clientX <= left + r.width + reach && e.clientY >= top - reach && e.clientY <= top + r.height + reach;
        if (!inside && !this._active()) return;
        const strength = this.motionMagnetic() === '' ? 0.3 : Number(this.motionMagnetic());
        x = inside ? (e.clientX - (left + r.width / 2)) * strength : 0;
        y = inside ? (e.clientY - (top + r.height / 2)) * strength : 0;
        this._active.set(inside);
        motion.animate(el, { x, y }, this.magneticTransition());
      }, { passive: true });
    });
  }
}

/**
 * 3D tilt toward the pointer, like a card under a light. Also sets
 * `--motion-pointer-x` / `--motion-pointer-y` (0%–100%) on the element for a
 * glare or spotlight in CSS:
 *
 *   <article [motionTilt]="12">…</article>
 *   .card::after { background: radial-gradient(circle at var(--motion-pointer-x) var(--motion-pointer-y), #fff3, transparent 50%); }
 *
 * Springs back flat when the pointer leaves. With reduced motion it doesn't
 * tilt, but still sets the pointer variables.
 */
@Directive({ selector: '[motionTilt]', exportAs: 'motionTilt' })
export class MotionTiltDirective {
  /** Maximum tilt in degrees. Default 10. */
  readonly motionTilt = input<number | ''>('');
  /** Scale while hovered. */
  readonly tiltScale = input(1.02);
  /** Perspective in px: lower is more dramatic. */
  readonly tiltPerspective = input(900);
  readonly tiltTransition = input<Record<string, unknown>>({ type: 'spring', stiffness: 300, damping: 26 });

  private readonly _hovering = signal(false);
  readonly hovering = this._hovering.asReadonly();

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const motion = inject(MotionAnimationService);
    const listen = listener();
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;

    afterNextRender(() => {
      const reduced = reducedMotion();
      const max = () => (this.motionTilt() === '' ? 10 : Number(this.motionTilt()));
      listen(el, 'pointermove', e => {
        if (e.pointerType === 'touch') return;
        const r = el.getBoundingClientRect();
        const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
        el.style.setProperty('--motion-pointer-x', `${(px * 100).toFixed(1)}%`);
        el.style.setProperty('--motion-pointer-y', `${(py * 100).toFixed(1)}%`);
        if (!this._hovering()) this._hovering.set(true);
        if (reduced) return;
        motion.animate(el, {
          rotateY: (px - 0.5) * 2 * max(), rotateX: -(py - 0.5) * 2 * max(), scale: this.tiltScale(),
          transformPerspective: this.tiltPerspective(),
        }, this.tiltTransition());
      }, { passive: true });
      listen(el, 'pointerleave', () => {
        this._hovering.set(false);
        if (!reduced) motion.animate(el, { rotateX: 0, rotateY: 0, scale: 1 }, this.tiltTransition());
      });
    });
  }
}

/**
 * Follows the pointer around a container on a spring: cursor blobs, "View"
 * bubbles, spotlights. Position it absolutely at the container's top-left; it
 * is centred on the pointer and scales in when the pointer enters the
 * container and out when it leaves.
 *
 *   <section style="position: relative">
 *     <div class="glow" motionFollowPointer></div>
 *   </section>
 *
 * Mouse and pen only. With reduced motion it jumps to the pointer instead of
 * springing.
 */
@Directive({ selector: '[motionFollowPointer]', exportAs: 'motionFollowPointer' })
export class MotionFollowPointerDirective {
  /** The area it follows within: the parent element (default) or the whole window. */
  readonly motionFollowPointer = input<'parent' | 'window' | Element | ''>('');
  readonly followTransition = input<Record<string, unknown>>({ type: 'spring', stiffness: 180, damping: 22, mass: 0.7 });
  /** Scale in and out with the pointer entering and leaving. Set false to keep it shown. */
  readonly followHide = input(true);

  private readonly _active = signal(false);
  /** True while the pointer is inside the area. */
  readonly active = this._active.asReadonly();

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const motion = inject(MotionAnimationService);
    const listen = listener();
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;

    afterNextRender(() => {
      const reduced = reducedMotion();
      const mode = this.motionFollowPointer();
      const area: HTMLElement | null = mode instanceof Element ? (mode as HTMLElement) : mode === 'window' ? null : el.parentElement;
      if (this.followHide()) motion.animate(el, { scale: 0, opacity: 0 }, { duration: 0 });
      let placed = false;

      listen(area ?? document, 'pointermove', e => {
        if (e.pointerType === 'touch') return;
        // Relative to the element's own offset parent, centred on the pointer
        const origin = (el.offsetParent as HTMLElement | null)?.getBoundingClientRect() ?? { left: 0, top: 0 };
        const x = e.clientX - origin.left - el.offsetLeft - el.offsetWidth / 2;
        const y = e.clientY - origin.top - el.offsetTop - el.offsetHeight / 2;
        // The first move jumps there, so it doesn't fly in from the corner
        motion.animate(el, { x, y }, reduced || !placed ? { duration: 0 } : this.followTransition());
        placed = true;
        if (!this._active()) {
          this._active.set(true);
          if (this.followHide()) motion.animate(el, { scale: 1, opacity: 1 }, { duration: reduced ? 0 : 0.25 });
        }
      }, { passive: true });
      listen(area ?? document.documentElement, 'pointerleave', () => {
        this._active.set(false);
        placed = false;
        if (this.followHide()) motion.animate(el, { scale: 0, opacity: 0 }, { duration: reduced ? 0 : 0.2 });
      });
    });
  }
}
