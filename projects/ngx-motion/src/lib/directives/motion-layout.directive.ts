import { DestroyRef, Directive, ElementRef, Injectable, NgZone, PLATFORM_ID, afterEveryRender, inject, input, output, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MotionAnimationService } from '../services/motion-animation.service';

/** A layout box: centre and size, in layout coordinates (transforms and scrolling ignored). */
interface Box { cx: number; cy: number; w: number; h: number; }
/** The directive's own transform: offset from the layout box, and scale. */
interface Offset { x: number; y: number; sx: number; sy: number; }

const NONE: Offset = { x: 0, y: 0, sx: 1, sy: 1 };
const LAYOUT_SPRING = { type: 'spring', stiffness: 300, damping: 34, mass: 1 };
const CORNERS = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'] as const;

/** What the registry needs from a member. @internal */
interface Member {
  /** Become the visible one again and fly in from where the last lead was (viewport box). */
  resume(from: Box | undefined): void;
  setHidden(hidden: boolean): void;
}

/**
 * Shared layout ids. For each id: the mounted elements (the newest one, the
 * lead, is shown and the others are hidden) and where the id was last drawn,
 * in viewport coordinates so it holds across scroll containers.
 * @internal
 */
@Injectable({ providedIn: 'root' })
export class MotionLayoutRegistry {
  private readonly seen = new Map<string, { owner: object; box: Box }>();
  private readonly stacks = new Map<string, Member[]>();

  record(id: string, owner: object, box: Box) { this.seen.set(id, { owner, box }); }
  /** The box another element left for this id, if any. */
  from(id: string, owner: object): Box | undefined {
    const s = this.seen.get(id);
    return s && s.owner !== owner ? s.box : undefined;
  }

  /** A new element with this id: it leads, and the one it took over from is hidden. */
  join(id: string, m: Member) {
    const stack = this.stacks.get(id) ?? [];
    stack.at(-1)?.setHidden(true);
    stack.push(m);
    this.stacks.set(id, stack);
  }

  /** An element with this id is going: if it led, the one before it comes back from its box. */
  leave(id: string, m: Member) {
    const stack = this.stacks.get(id) ?? [];
    const wasLead = stack.at(-1) === m;
    const i = stack.indexOf(m);
    if (i >= 0) stack.splice(i, 1);
    if (!stack.length) this.stacks.delete(id);
    const last = this.seen.get(id);
    if (wasLead && stack.length) {
      stack.at(-1)!.resume(last?.owner === m ? last.box : undefined);
    } else if (last?.owner === m) {
      // Keep the box for a moment: the element taking over usually mounts in the same render
      setTimeout(() => { if (this.seen.get(id) === last) this.seen.delete(id); }, 1000);
    }
  }
}

/**
 * Layout animations, like Framer Motion's `layout` and `layoutId`.
 *
 *   <!-- Glides to its new place (and size) whenever the layout changes -->
 *   <li motionLayout>…</li>
 *   <div motionLayout="position">only moves; size changes jump</div>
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
 * position, scaleX/scaleY for size. Every element is measured after every
 * render, so siblings that weren't re-rendered animate too (no LayoutGroup
 * needed). Interrupted animations continue from where they are. Resizing the
 * window re-measures without animating, and with reduced motion it doesn't
 * animate.
 *
 * Shared ids: while two elements with the same id are mounted (a thumbnail
 * and its open lightbox), the newer one is shown and the older one hidden;
 * when the newer one is removed, the older one reappears and flies back from
 * where it was.
 *
 * - Size changes scale the element. Corner radii are corrected; mark content
 *   with `motionLayoutCorrect` to counter-scale it (it keeps its own size),
 *   or use "position".
 * - Uses transform (centre origin); don't give the element a CSS transform
 *   of its own, wrap it instead.
 * - Has the class `motion-layout-animating` while it moves (to raise it with
 *   a z-index, for example).
 */
@Directive({
  selector: '[motionLayout], [motionLayoutId]',
  exportAs: 'motionLayout',
})
export class MotionLayoutDirective implements Member {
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
  private run?: object;
  /** Measure again without animating (after a window resize). */
  private resnap = false;
  /** The id this element joined the registry with. */
  private joined: string | null = null;
  /** Fly in from here (a viewport box) at the next update: the lead with our id went away. */
  private resumeFrom: Box | undefined;
  /** Corner radii (px) while scaling; null when there are none to correct. */
  private radii: number[] | null = null;
  /** The element's own inline border-radius, put back afterwards. */
  private inlineRadius = '';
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
      if (this.run) { this.run = undefined; this._animating.set(false); }
      if (this.cur !== NONE) this.apply(NONE);
      this.prev = this.measure() ?? this.prev;
      // Shared ids hand over from where this is now, not from before the resize
      const id = this.motionLayoutId();
      if (id && this.prev) this.registry.record(id, this, this.shifted(this.visual(this.prev)));
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => (this.resnap = false));
    };
    inject(NgZone).runOutsideAngular(() => window.addEventListener('resize', resize));
    destroyRef.onDestroy(() => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
      this.controls?.stop();
      if (this.joined) this.registry.leave(this.joined, this);
    });
  }

  /** @internal */
  setHidden(hidden: boolean) {
    this.el.style.visibility = hidden ? 'hidden' : '';
  }

  /** @internal */
  resume(from: Box | undefined) {
    this.setHidden(false);
    this.resumeFrom = from;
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
    const id = this.motionLayoutId() || null;
    if (id !== this.joined) {
      if (this.joined) this.registry.leave(this.joined, this);
      if (id) this.registry.join(id, this);
      this.joined = id;
    }
    if (!box) return;
    let from: Box | undefined;
    if (this.resumeFrom) {
      from = this.shifted(this.resumeFrom, -1);
      this.resumeFrom = undefined;
    } else if (!this.prev) {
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
    if (!this.radii) this.readRadii();
    this.apply(start);
    if (!this._animating()) { this._animating.set(true); this.layoutAnimationStart.emit(); }
    const id = this.motionLayoutId();
    // This run's token: updates from a run that finished or was replaced are ignored
    const run = {};
    this.run = run;
    const controls = this.motion.animate(0, 1, {
      ...this.layoutTransition(),
      onUpdate: (p: number) => {
        if (this.run !== run) return;
        this.apply(lerp(start, NONE, p));
        if (id && this.prev) this.registry.record(id, this, this.shifted(this.visual(this.prev)));
      },
    });
    this.controls = controls;
    Promise.resolve(controls).then(() => {
      if (this.run !== run) return;
      this.run = undefined;
      this.controls = undefined;
      this.apply(NONE);
      this._animating.set(false);
      this.layoutAnimationComplete.emit();
    }, () => {});
  }

  /** The element's own corner radii in px (percentages scale with the box already, so they're left alone). */
  private readRadii() {
    if (this.mode() === 'position') return;
    const cs = getComputedStyle(this.el);
    const r = CORNERS.map(c => cs[`border${c}Radius`]);
    if (r.some(v => v.includes('%'))) return;
    const px = r.map(v => parseFloat(v) || 0);
    if (px.some(v => v > 0)) { this.radii = px; this.inlineRadius = this.el.style.borderRadius; }
  }

  /**
   * Set our transform. Written straight to the style (not through Motion's
   * next frame), so what's drawn always matches `cur`: measuring and
   * interrupting read the same position the user sees.
   */
  private apply(o: Offset) {
    this.cur = o;
    const still = o === NONE;
    this.el.style.transform = still ? '' : `translate(${o.x}px, ${o.y}px) scale(${o.sx}, ${o.sy})`;
    this.el.classList.toggle('motion-layout-animating', !still);
    if (this.mode() === 'position') return;
    const flat = still || (o.sx === 1 && o.sy === 1);
    // Corners keep their shape: each radius divided by the scale on its axis
    if (this.radii) {
      const r = this.radii;
      this.el.style.borderRadius = flat ? this.inlineRadius : `${r.map(v => `${v / o.sx}px`).join(' ')} / ${r.map(v => `${v / o.sy}px`).join(' ')}`;
      if (still) this.radii = null;
    }
    // Counter-scale marked content so it keeps its size while the box scales
    const inverse = flat ? '' : `scale(${1 / o.sx}, ${1 / o.sy})`;
    this.el.querySelectorAll<HTMLElement>('[motionLayoutCorrect]').forEach(c => (c.style.transform = inverse));
  }
}

function same(a: Box, b: Box) {
  return Math.abs(a.cx - b.cx) < 0.5 && Math.abs(a.cy - b.cy) < 0.5 && Math.abs(a.w - b.w) < 0.5 && Math.abs(a.h - b.h) < 0.5;
}
function lerp(a: Offset, b: Offset, p: number): Offset {
  return { x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, sx: a.sx + (b.sx - a.sx) * p, sy: a.sy + (b.sy - a.sy) * p };
}
