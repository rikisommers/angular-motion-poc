import { DestroyRef, Directive, ElementRef, Injectable, NgZone, PLATFORM_ID, afterEveryRender, inject, input, output, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MotionAnimationService } from '../services/motion-animation.service';

/** A layout box: centre and size, in layout coordinates (transforms and scrolling ignored). */
interface Box { cx: number; cy: number; w: number; h: number; }
/** The directive's own transform: offset from the layout box, and scale. */
interface Offset { x: number; y: number; sx: number; sy: number; }

const NONE: Offset = { x: 0, y: 0, sx: 1, sy: 1 };
const LAYOUT_SPRING = { type: 'spring', stiffness: 300, damping: 34, mass: 1 };

/**
 * Where each shared layout id was last seen (its visual box, in viewport
 * coordinates so it holds across scroll containers), so a new element with
 * the same id can start from there.
 * @internal
 */
@Injectable({ providedIn: 'root' })
export class MotionLayoutRegistry {
  private readonly seen = new Map<string, { owner: object; box: Box }>();
  record(id: string, owner: object, box: Box) { this.seen.set(id, { owner, box }); }
  /** The box another element left for this id, if any. */
  from(id: string, owner: object): Box | undefined {
    const s = this.seen.get(id);
    return s && s.owner !== owner ? s.box : undefined;
  }
  release(id: string, owner: object) {
    // Keep the box for a moment: the element taking over usually mounts in the same render
    const s = this.seen.get(id);
    if (s?.owner === owner) setTimeout(() => { if (this.seen.get(id) === s) this.seen.delete(id); }, 1000);
  }
}

/**
 * Layout animations, like Framer Motion's `layout` and `layoutId`.
 *
 *   <!-- Glides to its new place (and size) whenever the layout changes -->
 *   <li motionLayout>…</li>
 *   <div motionLayout="position">only moves; size changes jump (good for text)</div>
 *
 *   <!-- Shared element: a new element with the same id starts where the old one was -->
 *   @for (tab of tabs; track tab) {
 *     <button (click)="active = tab">{{ tab }}
 *       @if (active === tab) { <span class="underline" motionLayoutId="underline"></span> }
 *     </button>
 *   }
 *
 * After every render it measures the element's layout box (offsets, so
 * transforms and scrolling don't count). When the box has changed, it jumps
 * back to where it was drawn (FLIP) and springs to the new place: x/y for
 * position, scaleX/scaleY for size. Interrupted animations continue from
 * where they are. Resizing the window re-measures without animating, and
 * with reduced motion it doesn't animate.
 *
 * - Size changes scale the element, so content would stretch while it
 *   moves. Mark descendants with `motionLayoutCorrect` to counter-scale them
 *   (they keep their own size), or use "position".
 * - Uses transform (centre origin); don't give the element a CSS transform
 *   of its own, wrap it instead.
 */
@Directive({
  selector: '[motionLayout], [motionLayoutId]',
  exportAs: 'motionLayout',
})
export class MotionLayoutDirective {
  /** What animates: both (default, also for an empty attribute), 'position' or 'size'. */
  readonly motionLayout = input<'position' | 'size' | 'both' | '' | boolean>('');
  /** Shared layout id: an element with the same id that appears takes over from this one. */
  readonly motionLayoutId = input<string | null | undefined>(null);
  readonly layoutTransition = input<Record<string, unknown>>(LAYOUT_SPRING);
  readonly layoutAnimationStart = output<void>();
  readonly layoutAnimationComplete = output<void>();

  private readonly _animating = signal(false);
  readonly animating = this._animating.asReadonly();

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly motion = inject(MotionAnimationService);
  private readonly registry = inject(MotionLayoutRegistry);
  private prev: Box | null = null;
  /** Layout box to viewport offset (scrolling), measured for shared ids only. */
  private shift = { x: 0, y: 0 };
  private cur: Offset = NONE;
  private controls?: { stop(): void };
  /** Measure again without animating (after a window resize). */
  private resnap = false;
  private readonly reduced = typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  constructor() {
    const destroyRef = inject(DestroyRef);
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    afterEveryRender({ earlyRead: () => this.measure(), write: box => this.update(box) });
    // A window resize moves things without animating: re-measure now, and snap
    // whatever renders before the next frame (breakpoint changes and the like)
    let raf = 0;
    const resize = () => {
      this.resnap = true;
      this.controls?.stop();
      this.controls = undefined;
      if (this.cur !== NONE) this.apply(NONE);
      this.prev = this.measure() ?? this.prev;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => (this.resnap = false));
    };
    inject(NgZone).runOutsideAngular(() => window.addEventListener('resize', resize));
    destroyRef.onDestroy(() => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
      this.controls?.stop();
      const id = this.motionLayoutId();
      if (id) this.registry.release(id, this);
    });
  }

  private mode() {
    const m = this.motionLayout();
    return m === 'position' || m === 'size' ? m : 'both';
  }

  /** Layout box from offsets: unaffected by transforms (ours or anyone's) and by scrolling. */
  private measure(): Box | null {
    const el = this.el;
    if (!el.isConnected || (!el.offsetWidth && !el.offsetHeight && !el.offsetParent)) return null;
    let x = 0, y = 0;
    for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) { x += n.offsetLeft; y += n.offsetTop; }
    const w = el.offsetWidth, h = el.offsetHeight;
    const box = { cx: x + w / 2, cy: y + h / 2, w, h };
    if (this.motionLayoutId()) {
      // Our transform keeps the centre at layout centre + (x, y)
      const r = el.getBoundingClientRect();
      this.shift = { x: r.left + r.width / 2 - this.cur.x - box.cx, y: r.top + r.height / 2 - this.cur.y - box.cy };
    }
    return box;
  }

  /** A box in layout coordinates moved to (or, with -1, from) viewport coordinates. */
  private shifted(b: Box, sign = 1): Box {
    return { ...b, cx: b.cx + sign * this.shift.x, cy: b.cy + sign * this.shift.y };
  }

  /** Where the element is drawn: its layout box moved and scaled by our transform. */
  private visual(b: Box, o = this.cur): Box {
    return { cx: b.cx + o.x, cy: b.cy + o.y, w: b.w * o.sx, h: b.h * o.sy };
  }

  private update(box: Box | null) {
    if (!box) return;
    const id = this.motionLayoutId();
    let from: Box | undefined;
    if (!this.prev) {
      const seen = id && this.registry.from(id, this);
      if (seen) from = this.shifted(seen, -1);
    } else if (!same(this.prev, box)) {
      from = this.visual(this.prev);
    }
    this.prev = box;
    if (from && !this.resnap && !this.reduced) this.animateFrom(from, box);
    if (id) this.registry.record(id, this, this.shifted(this.visual(box)));
  }

  private animateFrom(from: Box, to: Box) {
    const mode = this.mode();
    const start: Offset = {
      x: mode === 'size' ? 0 : from.cx - to.cx,
      y: mode === 'size' ? 0 : from.cy - to.cy,
      sx: mode === 'position' || !to.w ? 1 : from.w / to.w,
      sy: mode === 'position' || !to.h ? 1 : from.h / to.h,
    };
    if (Math.abs(start.x) < 0.5 && Math.abs(start.y) < 0.5 && Math.abs(start.sx - 1) < 0.005 && Math.abs(start.sy - 1) < 0.005) return;
    this.controls?.stop();
    this.apply(start);
    if (!this._animating()) { this._animating.set(true); this.layoutAnimationStart.emit(); }
    const id = this.motionLayoutId();
    const controls = this.motion.animate(0, 1, {
      ...this.layoutTransition(),
      onUpdate: (p: number) => {
        this.apply(lerp(start, NONE, p));
        if (id && this.prev) this.registry.record(id, this, this.shifted(this.visual(this.prev)));
      },
    });
    this.controls = controls;
    Promise.resolve(controls).then(() => {
      if (this.controls !== controls) return;
      this.controls = undefined;
      this.apply(NONE);
      this._animating.set(false);
      this.layoutAnimationComplete.emit();
    }, () => {});
  }

  /**
   * Set our transform. Written straight to the style (not through Motion's
   * next frame), so what's drawn always matches `cur`: measuring and
   * interrupting read the same position the user sees.
   */
  private apply(o: Offset) {
    this.cur = o;
    this.el.style.transform = o === NONE ? '' : `translate(${o.x}px, ${o.y}px) scale(${o.sx}, ${o.sy})`;
    if (this.mode() === 'position') return;
    // Counter-scale marked content so it keeps its size while the box scales
    const inverse = o === NONE || (o.sx === 1 && o.sy === 1) ? '' : `scale(${1 / o.sx}, ${1 / o.sy})`;
    this.el.querySelectorAll<HTMLElement>('[motionLayoutCorrect]').forEach(c => (c.style.transform = inverse));
  }
}

function same(a: Box, b: Box) {
  return Math.abs(a.cx - b.cx) < 0.5 && Math.abs(a.cy - b.cy) < 0.5 && Math.abs(a.w - b.w) < 0.5 && Math.abs(a.h - b.h) < 0.5;
}
function lerp(a: Offset, b: Offset, p: number): Offset {
  return { x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, sx: a.sx + (b.sx - a.sx) * p, sy: a.sy + (b.sy - a.sy) * p };
}
