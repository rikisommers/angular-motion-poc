import { Directive, ElementRef, NgZone, afterRenderEffect, inject, input, isDevMode, signal, untracked } from '@angular/core';
// Imported here, not in MotionAnimationService, so apps that don't use scroll-linked values don't ship it.
import { scroll } from 'motion';
import { MotionAnimationService } from '../services/motion-animation.service';

/** Style keyframes spread across scroll progress: `{ y: [0, -120], opacity: [1, 0] }`. */
export type ScrollKeyframes = Record<string, (string | number)[]>;

/**
 * Where a scroll range starts and ends, in Motion's offset syntax: pairs of
 * "<target edge> <container edge>", e.g. `['start end', 'end start']` (while the
 * element crosses the viewport) or `['start start', 'end end']` (while a tall
 * section scrolls past a pinned child).
 */
export type ScrollOffset = (string | number | [number | string, number | string])[];

/** While the element crosses the visible area of its scroll container. */
export const SCROLL_WHILE_VISIBLE: ScrollOffset = ['start end', 'end start'];
/** While a section taller than the viewport scrolls through it (for pinned/sticky stages). */
export const SCROLL_THROUGH: ScrollOffset = ['start start', 'end end'];

/**
 * Scroll-linked values.
 *
 * Maps scroll progress (0 → 1) to styles, and exposes the progress and scroll
 * velocity as signals:
 *
 *   <!-- parallax: moves up 120px and fades as it crosses the viewport -->
 *   <img [motionScroll]="{ y: [0, -120], opacity: [1, 0] }">
 *
 *   <!-- page progress bar -->
 *   <div class="bar" [motionScroll]="{ scaleX: [0, 1] }" scrollTarget="container"></div>
 *
 *   <!-- pinned stage: read progress from a tall wrapper -->
 *   <section motionScroll #story="motionScroll" [scrollOffset]="through" style="height: 300vh">
 *     <div class="sticky">{{ story.progress() }}</div>
 *   </section>
 *
 * By default it tracks the host element against its nearest scrollable
 * ancestor (or the page). A scrolling ancestor must be positioned
 * (`position: relative` or similar) so offsets are measured from it. The keyframes run as a scroll-driven animation (using
 * the browser's ScrollTimeline when it can), so they never trigger change
 * detection. Reading `progress()` or `velocity()` in a template re-renders that
 * view as you scroll; keep those reads small.
 *
 * With `prefers-reduced-motion: reduce`, keyframes are not applied (the element
 * keeps its normal styles) unless `respectReducedMotion` is false; progress is
 * still tracked.
 */
@Directive({
  selector: '[motionScroll]',
  exportAs: 'motionScroll',
})
export class MotionScrollDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly motion = inject(MotionAnimationService);
  private readonly zone = inject(NgZone);

  /** Keyframes per style, spread across the scroll range. Empty to only track progress. */
  readonly motionScroll = input<ScrollKeyframes | '' | null | undefined>('');
  /**
   * What to track: the host ('self', default), another element, or the whole
   * scroll container ('container', e.g. for a page progress bar).
   */
  readonly scrollTarget = input<'self' | 'container' | Element>('self');
  /** Scroll container: nearest scrollable ancestor ('auto', default), the page ('page') or an element. */
  readonly scrollContainer = input<'auto' | 'page' | Element>('auto');
  /** Start and end of the range. Defaults to SCROLL_WHILE_VISIBLE for an element target. */
  readonly scrollOffset = input<ScrollOffset | undefined>(undefined);
  readonly scrollAxis = input<'x' | 'y'>('y');
  /** Extra animation options for the keyframes, e.g. `{ ease: 'easeOut' }` or `{ times: [0, 0.3, 1] }`. */
  readonly scrollTransition = input<Record<string, unknown> | undefined>(undefined);
  readonly respectReducedMotion = input(true);

  private readonly _progress = signal(0);
  private readonly _velocity = signal(0);
  /** Scroll progress through the range, 0 → 1. */
  readonly progress = this._progress.asReadonly();
  /** Scroll velocity along the axis, in px/s. */
  readonly velocity = this._velocity.asReadonly();

  constructor() {
    // After render: the element is in the DOM and styled, so the scroll container can be found. Browser only.
    afterRenderEffect(onCleanup => {
      const keyframes = this.motionScroll();
      const targetInput = this.scrollTarget();
      const containerInput = this.scrollContainer();
      const axis = this.scrollAxis();
      const transition = this.scrollTransition();
      const respect = this.respectReducedMotion();
      const offsetInput = this.scrollOffset();

      untracked(() => {
        const container = containerInput === 'page' ? undefined
          : containerInput === 'auto' ? scrollParent(this.el, axis) : containerInput;
        if (container && isDevMode() && getComputedStyle(container).position === 'static') {
          console.warn('[ngx-motion] motionScroll: the scroll container should be positioned (e.g. position: relative), ' +
            'otherwise scroll ranges are measured from the wrong origin.', container);
        }
        const target = targetInput === 'container' ? undefined : targetInput === 'self' ? this.el : targetInput;
        const offset = offsetInput ?? (target ? SCROLL_WHILE_VISIBLE : undefined);
        const options = { container, target, axis, offset };

        const stops: (() => void)[] = [];
        stops.push(this.scroll((p: number, info: any) => {
          this._progress.set(p);
          this._velocity.set(info?.[axis]?.velocity ?? 0);
        }, options));

        const reduced = respect && typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (keyframes && Object.keys(keyframes).length && !reduced) {
          const animation = this.motion.animate(this.el, keyframes, { ease: 'linear', ...transition, duration: 1 });
          stops.push(this.scroll(animation, options));
          stops.push(() => animation.stop?.());
        }
        onCleanup(() => stops.forEach(stop => stop()));
      });
    });
  }

  private scroll(onScroll: any, options: object): () => void {
    try {
      return this.zone.runOutsideAngular(() => scroll(onScroll, options as any));
    } catch (e) {
      console.error('[ngx-motion] motionScroll:', e);
      return () => {};
    }
  }
}

/** The nearest ancestor that scrolls on `axis`, or undefined for the page. */
function scrollParent(el: HTMLElement, axis: 'x' | 'y'): HTMLElement | undefined {
  for (let node = el.parentElement; node && node !== document.body && node !== document.documentElement; node = node.parentElement) {
    const overflow = getComputedStyle(node)[axis === 'y' ? 'overflowY' : 'overflowX'];
    if (overflow === 'auto' || overflow === 'scroll' || overflow === 'overlay') return node;
  }
  return undefined;
}
