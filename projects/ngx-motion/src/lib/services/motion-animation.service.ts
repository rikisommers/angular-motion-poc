import { Injectable, NgZone, PLATFORM_ID, inject } from '@angular/core';
import { withSvgPathContext } from '../utils/svg-path.utils';
import { MOTION_CONFIG, prefersReducedMotion, withoutMovement } from '../config/motion-config';
import { isPlatformBrowser } from '@angular/common';
import {
  animate as motionAnimate,
  inView as motionInView,
  stagger as motionStagger,
  spring as motionSpring,
  easeIn as motionEaseIn,
  easeOut as motionEaseOut,
  easeInOut as motionEaseInOut
} from 'motion';

const noopControls = () => ({ stop: () => {} }) as any;
const linear = (t: number) => t;

/**
 * Thin wrapper around Motion's imperative API.
 *
 * - SSR-safe: every call is a no-op on the server.
 * - Zone-friendly: animations and in-view observers run outside the Angular zone,
 *   so animation frames and observer callbacks don't trigger app-wide change
 *   detection in zone.js apps. (In zoneless apps this is free.)
 */
@Injectable({
  providedIn: 'root'
})
export class MotionAnimationService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly config = inject(MOTION_CONFIG);

  /** True when animations should skip movement: the user asks for reduced motion (see provideMotionConfig). */
  reducedMotion(): boolean {
    return this.isBrowser && prefersReducedMotion(this.config);
  }

  animate(target: any, keyframes: any, options?: any): any {
    if (!this.isBrowser) {
      return noopControls();
    }

    try {
      // With reduced motion, movement jumps to its end; fades and colours still play
      if (this.reducedMotion()) options = withoutMovement(keyframes, options);
      return this.ngZone.runOutsideAngular(() => motionAnimate(target, withSvgPathContext(target, keyframes), options));
    } catch (e) {
      console.error('[ngx-motion] Error in animate:', e);
      return noopControls();
    }
  }

  /**
   * Observe when an element enters the viewport. Returns a stop function.
   * The callback runs outside the Angular zone.
   */
  inView(
    element: Element,
    onStart: (entry: IntersectionObserverEntry) => void | ((entry: IntersectionObserverEntry) => void),
    options?: { root?: Element | Document; margin?: string; amount?: 'some' | 'all' | number }
  ): () => void {
    if (!this.isBrowser) {
      return () => {};
    }
    return this.ngZone.runOutsideAngular(() =>
      motionInView(element, (el: Element, entry: IntersectionObserverEntry) => onStart(entry) as any, options as any)
    );
  }

  get easeIn() {
    return this.isBrowser ? motionEaseIn : linear;
  }

  get easeOut() {
    return this.isBrowser ? motionEaseOut : linear;
  }

  get easeInOut() {
    return this.isBrowser ? motionEaseInOut : linear;
  }

  stagger(duration: number, options?: any): any {
    if (!this.isBrowser) {
      return 0;
    }

    try {
      return motionStagger(duration, options);
    } catch (e) {
      console.error('[ngx-motion] Error in stagger:', e);
      return 0;
    }
  }

  /**
   * Returns an *ease* for spring-like easing in tween contexts (timelines,
   * keyframe arrays). Motion's spring() is a generator that needs keyframes, not
   * an easing factory, so calling it like this throws in Motion 12+; the previous
   * implementation swallowed that and fell back to easeInOut, which we keep.
   * Real springs are produced via `type: 'spring'` animation options instead.
   */
  get spring() {
    return (options?: { stiffness?: number; damping?: number }) => {
      if (!this.isBrowser) {
        return linear;
      }
      try {
        const generator = (motionSpring as any)({
          stiffness: options?.stiffness ?? 100,
          damping: options?.damping ?? 10
        });
        if (typeof generator === 'function') return generator;
      } catch {
        // fall through
      }
      return motionEaseInOut;
    };
  }
}
