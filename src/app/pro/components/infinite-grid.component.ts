import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, NgZone, TemplateRef, afterNextRender, computed, contentChild, inject, input,
  output, signal, viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { prefersReducedMotion } from '../shared/pro-page';

/** What `select` emits: the item, and where its tile is, so a detail view can fly out of it. */
export interface InfiniteGridSelection<T> {
  item: T;
  index: number;
  /** Identifies the tile (a grid cell); pass it back as `activeKey` to hide the tile while a detail view is open. */
  key: string;
  rect: DOMRect;
}

const mod = (n: number, m: number) => ((n % m) + m) % m;

/**
 * Endless 2D grid. The items are laid out `columns` wide and repeat in every
 * direction, so the plane never ends. Pan with the wheel or trackpad (both
 * axes), by dragging (with inertia) or with the arrow keys. Every other column
 * is offset by half a tile.
 *
 *   <pro-infinite-grid [items]="works" (select)="open($event)">
 *     <ng-template let-work><img [src]="work.src" alt=""></ng-template>
 *   </pro-infinite-grid>
 *
 * Only the tiles in view (plus a margin) exist in the DOM, and panning moves
 * one transformed plane outside change detection; tiles are only re-rendered
 * when the view crosses a cell boundary.
 */
@Component({
  selector: 'pro-infinite-grid',
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    tabindex: '0',
    role: 'region',
    'aria-roledescription': 'infinite grid',
    '[attr.aria-label]': 'label()',
    '[class.dragging]': 'dragging()',
    '(keydown)': 'onKey($event)',
  },
  styles: [`
    :host { position: relative; display: block; overflow: hidden; touch-action: none; cursor: grab; user-select: none; -webkit-user-select: none;
      outline: none; overscroll-behavior: contain; }
    :host(.dragging) { cursor: grabbing; }
    .plane { position: absolute; left: 0; top: 0; will-change: transform; }
    .cell { position: absolute; left: 0; top: 0; }
    .tile { all: unset; box-sizing: border-box; display: block; width: 100%; height: 100%; cursor: pointer; border-radius: var(--pro-radius-sm, 10px);
      overflow: hidden; animation: tile-in .7s cubic-bezier(.22, 1, .36, 1) both; animation-delay: var(--d, 0s);
      transition: transform .5s cubic-bezier(.22, 1, .36, 1), opacity .3s; }
    :host(:not(.dragging)) .tile:hover { transform: scale(1.025); }
    .tile:focus-visible { outline: 2px solid var(--pro-fg); outline-offset: 4px; }
    .tile.hidden { opacity: 0; transition: none; }
    @keyframes tile-in { from { opacity: 0; transform: scale(.92); } }
    @media (prefers-reduced-motion: reduce) { .tile { animation: none; transition: none; } }
  `],
  template: `
    <div class="plane" #plane>
      @for (c of cells(); track c.key) {
        <div class="cell" [style.width.px]="tileWidth()" [style.height.px]="tileHeight()" [style.transform]="'translate(' + c.x + 'px,' + c.y + 'px)'">
          <button type="button" class="tile" [class.hidden]="c.key === activeKey()" [style.--d]="c.delay + 's'"
            [attr.aria-label]="describe()(c.item)" (click)="choose(c, $event)" (focus)="reveal(c)">
            <ng-container *ngTemplateOutlet="tileTemplate() ?? null; context: { $implicit: c.item, index: c.index }" />
          </button>
        </div>
      }
    </div>
  `,
})
export class ProInfiniteGridComponent<T = unknown> {
  readonly items = input.required<T[]>();
  /** Columns before the layout repeats. */
  readonly columns = input(6);
  readonly tileWidth = input(260);
  readonly tileHeight = input(325);
  readonly gap = input(28);
  /** Vertical offset of every other column, as a fraction of a cell. */
  readonly stagger = input(0.5);
  readonly label = input('Gallery');
  /** Accessible name for a tile. */
  readonly describe = input<(item: T) => string>(() => 'Open');
  /** Key of a tile to hide (e.g. while its detail view is open). */
  readonly activeKey = input<string | null>(null);
  /** Stop panning (e.g. while a detail view is open). */
  readonly locked = input(false);

  readonly select = output<InfiniteGridSelection<T>>();

  readonly tileTemplate = contentChild(TemplateRef);
  private readonly plane = viewChild.required<ElementRef<HTMLElement>>('plane');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly zone = inject(NgZone);
  private readonly reduced = prefersReducedMotion();

  readonly dragging = signal(false);
  private readonly size = signal({ w: 1440, h: 900 });
  /** Top-left cell of the rendered window; changes only when the view crosses a cell boundary. */
  private readonly origin = signal({ c: 0, r: 0 });
  /** True once the first tiles have played their entrance. */
  private entered = false;

  /** Current and target pan offsets. */
  private x = 0; private y = 0; private tx = 0; private ty = 0;
  private frame = 0;

  private readonly cellW = computed(() => this.tileWidth() + this.gap());
  private readonly cellH = computed(() => this.tileHeight() + this.gap());

  readonly cells = computed(() => {
    const items = this.items(); const n = items.length;
    if (!n) return [];
    const cols = this.columns(), rows = Math.ceil(n / cols);
    const cw = this.cellW(), ch = this.cellH(), { w, h } = this.size(), { c: c0, r: r0 } = this.origin();
    const across = Math.ceil(w / cw) + 3, down = Math.ceil(h / ch) + 3;
    const cx = w / 2 - this.x, cy = h / 2 - this.y;
    const out: { key: string; x: number; y: number; item: T; index: number; delay: number }[] = [];
    for (let c = c0; c < c0 + across; c++) {
      const shift = mod(c, 2) ? this.stagger() * ch : 0;
      for (let r = r0 - 1; r < r0 + down; r++) {
        const index = mod(mod(r, rows) * cols + mod(c, cols), n);
        const x = c * cw, y = r * ch + shift;
        // First paint: tiles rise in from the centre outwards
        const delay = this.entered ? 0 : Math.min(0.9, Math.hypot(x + cw / 2 - cx, y + ch / 2 - cy) / 1600);
        out.push({ key: `${c},${r}`, x, y, item: items[index], index, delay });
      }
    }
    return out;
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const ro = new ResizeObserver(([e]) => this.size.set({ w: e.contentRect.width, h: e.contentRect.height }));
      ro.observe(this.host);
      // Start centred on the middle of the first repeat
      const { width, height } = this.host.getBoundingClientRect();
      this.x = this.tx = Math.round(width / 2 - (this.columns() * this.cellW()) / 2);
      this.y = this.ty = Math.round(height / 2 - (Math.ceil(this.items().length / this.columns()) * this.cellH()) / 2);
      this.apply();
      setTimeout(() => (this.entered = true), 1000);

      // Listeners outside the zone: panning never triggers change detection by itself
      const off: (() => void)[] = [];
      this.zone.runOutsideAngular(() => {
        const on = (t: EventTarget, type: string, fn: (e: any) => void, opts?: AddEventListenerOptions) => {
          t.addEventListener(type, fn, opts); off.push(() => t.removeEventListener(type, fn, opts));
        };
        on(this.host, 'wheel', (e: WheelEvent) => this.onWheel(e), { passive: false });
        on(this.host, 'pointerdown', (e: PointerEvent) => this.onDown(e));
      });
      destroyRef.onDestroy(() => { ro.disconnect(); off.forEach(f => f()); cancelAnimationFrame(this.frame); });
    });
  }

  /** Pan by a distance (px). */
  panBy(dx: number, dy: number) {
    if (this.locked()) return;
    this.tx += dx; this.ty += dy;
    this.run();
  }

  /** Return keyboard focus to the grid (e.g. after closing a detail view). */
  focusHost() {
    this.host.focus({ preventScroll: true });
  }

  /** Viewport rect of the visible tile showing item `index` nearest the centre, if any. */
  tileFor(index: number): { key: string; rect: DOMRect } | null {
    const { w, h } = this.size();
    let best: { key: string; rect: DOMRect; d: number } | null = null;
    for (const c of this.cells()) {
      if (c.index !== index) continue;
      const left = c.x + this.x, top = c.y + this.y;
      if (left + this.tileWidth() < 0 || top + this.tileHeight() < 0 || left > w || top > h) continue;
      const d = Math.hypot(left - w / 2, top - h / 2);
      if (!best || d < best.d) {
        const box = this.host.getBoundingClientRect();
        best = { key: c.key, rect: new DOMRect(box.left + left, box.top + top, this.tileWidth(), this.tileHeight()), d };
      }
    }
    return best && { key: best.key, rect: best.rect };
  }

  choose(c: { key: string; item: T; index: number }, event: Event) {
    if (this.suppressClick) { this.suppressClick = false; return; }
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    this.select.emit({ item: c.item, index: c.index, key: c.key, rect });
  }

  /** Keyboard focus on a tile at the edge: bring it fully into view. */
  reveal(c: { x: number; y: number }) {
    const { w, h } = this.size(), m = 32;
    const left = c.x + this.x, top = c.y + this.y;
    let dx = 0, dy = 0;
    if (left < m) dx = m - left; else if (left + this.tileWidth() > w - m) dx = w - m - left - this.tileWidth();
    if (top < m) dy = m - top; else if (top + this.tileHeight() > h - m) dy = h - m - top - this.tileHeight();
    if (dx || dy) this.panBy(dx, dy);
    // Keep the browser from scrolling the clipped host itself
    this.host.scrollTo(0, 0);
  }

  onKey(e: KeyboardEvent) {
    const step = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    if (!step || e.target !== this.host) return;
    e.preventDefault();
    this.panBy(step[0] * this.cellW(), step[1] * this.cellH());
  }

  private onWheel(e: WheelEvent) {
    if (this.locked()) return;
    e.preventDefault();
    const k = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? this.size().h : 1;
    // Shift + wheel pans sideways on mice without a horizontal wheel
    const [dx, dy] = e.shiftKey && !e.deltaX ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    this.panBy(-dx * k, -dy * k);
  }

  private suppressClick = false;

  private onDown(e: PointerEvent) {
    if (this.locked() || e.button !== 0) return;
    const sx = e.clientX, sy = e.clientY, ox = this.tx, oy = this.ty;
    let moved = false, lx = sx, ly = sy, lt = performance.now(), vx = 0, vy = 0;
    const move = (m: PointerEvent) => {
      const dx = m.clientX - sx, dy = m.clientY - sy;
      if (!moved && Math.hypot(dx, dy) < 6) return;
      if (!moved) {
        moved = true;
        // Capture only once it's a drag, so a plain click still lands on the tile
        this.host.setPointerCapture(e.pointerId);
        this.zone.run(() => this.dragging.set(true));
      }
      const now = performance.now(), dt = Math.max(1, now - lt);
      vx = 0.8 * ((m.clientX - lx) / dt) + 0.2 * vx; vy = 0.8 * ((m.clientY - ly) / dt) + 0.2 * vy;
      lx = m.clientX; ly = m.clientY; lt = now;
      this.tx = ox + dx; this.ty = oy + dy;
      // Follow the finger exactly while dragging
      this.x = this.tx; this.y = this.ty;
      this.apply();
    };
    const up = () => {
      this.host.removeEventListener('pointermove', move);
      this.host.removeEventListener('pointerup', up);
      this.host.removeEventListener('pointercancel', up);
      if (!moved) return;
      this.suppressClick = true;
      setTimeout(() => (this.suppressClick = false), 0);
      this.zone.run(() => this.dragging.set(false));
      // Fling: carry on in the release direction (velocity is px/ms)
      if (!this.reduced && performance.now() - lt < 80) { this.tx += vx * 320; this.ty += vy * 320; this.run(); }
    };
    this.host.addEventListener('pointermove', move);
    this.host.addEventListener('pointerup', up);
    this.host.addEventListener('pointercancel', up);
  }

  /** Ease the current offset towards the target, one frame at a time. */
  private run() {
    if (this.reduced) { this.x = this.tx; this.y = this.ty; this.apply(); return; }
    if (this.frame) return;
    const step = () => {
      this.x += (this.tx - this.x) * 0.14;
      this.y += (this.ty - this.y) * 0.14;
      const done = Math.abs(this.tx - this.x) < 0.3 && Math.abs(this.ty - this.y) < 0.3;
      if (done) { this.x = this.tx; this.y = this.ty; }
      this.apply();
      this.frame = done ? 0 : requestAnimationFrame(step);
    };
    this.zone.runOutsideAngular(() => (this.frame = requestAnimationFrame(step)));
  }

  /** Move the plane; re-render tiles only when the visible window of cells changes. */
  private apply() {
    this.plane().nativeElement.style.transform = `translate3d(${this.x}px, ${this.y}px, 0)`;
    const c = Math.floor(-this.x / this.cellW()) - 1, r = Math.floor(-this.y / this.cellH()) - 1;
    const o = this.origin();
    if (o.c !== c || o.r !== r) this.zone.run(() => this.origin.set({ c, r }));
  }
}
