import { ChangeDetectionStrategy, Component, ElementRef, computed, effect, input, signal, untracked, viewChild } from '@angular/core';
import { MotionOneDirective, MotionStyleDirective, mapSignal, springSignal } from 'ngx-motion';
import { POINTS } from './dashboard-data';

const W = 600;
const H = 220;
const POINT_SPRING = { stiffness: 140, damping: 22 };

/** A smooth path through the points (Catmull-Rom as cubic Béziers). */
function smooth(pts: [number, number][]): string {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = [pts[i - 1] ?? pts[i], pts[i], pts[i + 1], pts[i + 2] ?? pts[i + 1]];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }
  return d;
}

/** The top of the axis: three round steps (1, 2, 2.5 or 5 × 10ⁿ) with a little room above `v`. */
function niceMax(v: number): number {
  if (v <= 0) return 3;
  const raw = (v * 1.08) / 3;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const n = raw / mag;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * mag * 3;
}

/**
 * Area chart whose line morphs between data sets: each point is a
 * springSignal following its target, so a change mid-way keeps its momentum,
 * and the axis rescales on a spring of its own. Hover (or arrow keys) moves a
 * crosshair that follows on springs, written with [motionStyle], so the
 * pointer never re-renders the component.
 */
@Component({
  selector: 'pulse-chart',
  imports: [MotionOneDirective, MotionStyleDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    tabindex: '0', role: 'img', '[attr.aria-label]': 'summary()',
    '(keydown)': 'onKey($event)', '(blur)': 'hover.set(null)',
  },
  styles: [`
    :host { position: relative; display: flex; flex-direction: column; min-height: 240px; padding-left: 44px; outline: none; border-radius: 12px; }
    :host(:focus-visible) { box-shadow: 0 0 0 2px var(--pro-accent); }
    .plot { position: relative; flex: 1; min-height: 200px; touch-action: pan-y; }
    svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
    .gridlines { position: absolute; inset: 0; display: flex; flex-direction: column-reverse; justify-content: space-between; pointer-events: none; }
    .gridlines div { position: relative; border-top: 1px dashed var(--pro-border); height: 0; }
    .gridlines span { position: absolute; right: calc(100% + 10px); top: -8px; font-size: 11px; color: var(--pro-subtle); font-variant-numeric: tabular-nums; white-space: nowrap; }
    .x { display: flex; justify-content: space-between; margin-top: 8px; font-size: 11px; color: var(--pro-subtle); }
    .cross { position: absolute; top: 0; bottom: 0; left: 0; width: 1px; background: var(--pro-border-strong); pointer-events: none; }
    .dot { position: absolute; left: -5px; top: -5px; width: 10px; height: 10px; border-radius: 50%; background: var(--pro-bg);
      border: 2px solid var(--line); pointer-events: none; }
    .tip { position: absolute; left: 0; top: -6px; pointer-events: none; }
    .tip > div { translate: 12px 0; padding: 8px 10px; border-radius: 10px; background: var(--pro-surface-2); border: 1px solid var(--pro-border);
      box-shadow: var(--pro-shadow); white-space: nowrap; }
    .tip.flip > div { translate: calc(-100% - 12px) 0; }
    .tip b { display: block; font-size: 15px; font-variant-numeric: tabular-nums; }
    .tip small { font-size: 11px; color: var(--pro-muted); }
  `],
  template: `
    <div class="plot" #plot [style.--line]="colour()" (pointermove)="onMove($event)" (pointerleave)="hover.set(null)">
      <div class="gridlines" aria-hidden="true">
        @for (t of ticks(); track $index) { <div><span>{{ t }}</span></div> }
      </div>
      <svg [attr.viewBox]="'0 0 ' + w + ' ' + h" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient [attr.id]="gradientId" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" [attr.stop-color]="colour()" stop-opacity="0.35" />
            <stop offset="100%" [attr.stop-color]="colour()" stop-opacity="0" />
          </linearGradient>
        </defs>
        <path [attr.d]="area()" [attr.fill]="'url(#' + gradientId + ')'" />
        <path [attr.d]="line()" fill="none" [attr.stroke]="colour()" stroke-width="2.5" stroke-linecap="round" vector-effect="non-scaling-stroke" />
      </svg>
      <div class="cross" aria-hidden="true" [motionStyle]="{ x: hx }"
        motionone [initial]="{ opacity: 0 }" [animate]="{ opacity: hover() === null ? 0 : 1 }" [transition]="{ duration: 0.15 }">
        <div class="dot" [motionStyle]="{ y: hy }"></div>
      </div>
      <div class="tip" aria-hidden="true" [class.flip]="(hover() ?? 0) > points / 2" [motionStyle]="{ x: hx, y: hy }"
        motionone [initial]="{ opacity: 0 }" [animate]="{ opacity: hover() === null ? 0 : 1 }" [transition]="{ duration: 0.15 }">
        @if (hover() !== null) {
          <div><b>{{ format()(values()[hover()!]) }}</b><small>{{ labels()[hover()!] }}</small></div>
        }
      </div>
    </div>
    <div class="x" aria-hidden="true">
      @for (l of xLabels(); track $index) { <span>{{ l }}</span> }
    </div>
  `,
})
export class DashboardChartComponent {
  readonly values = input.required<number[]>();
  readonly labels = input.required<string[]>();
  readonly colour = input('#7c9cff');
  readonly format = input<(v: number) => string>(v => String(Math.round(v)));
  readonly name = input('Chart');

  protected readonly w = W;
  protected readonly h = H;
  protected readonly points = POINTS;
  protected readonly gradientId = `pulse-fill-${Math.random().toString(36).slice(2, 8)}`;
  private readonly plot = viewChild.required<ElementRef<HTMLElement>>('plot');

  /** Every point on its own spring, starting flat so the chart grows in. */
  private readonly springs = Array.from({ length: POINTS }, () => springSignal(0, POINT_SPRING));
  private readonly top = springSignal(1, { stiffness: 120, damping: 24 });

  private readonly coords = mapSignal([this.top, ...this.springs], ([max, ...ys]: number[]) =>
    ys.map((v, i) => [(i / (POINTS - 1)) * W, H - (v / max) * H] as [number, number]));
  protected readonly line = mapSignal(this.coords, pts => smooth(pts));
  protected readonly area = mapSignal(this.coords, pts => `${smooth(pts)}L${W},${H}L0,${H}Z`);
  /** Follows both the axis (on its spring) and the metric's format. */
  protected readonly ticks = computed(() => {
    const max = this.top(), f = this.format();
    return [0, 1 / 3, 2 / 3, 1].map(k => f(max * k));
  });

  /** The hovered point, or null. */
  protected readonly hover = signal<number | null>(null);
  protected readonly hx = springSignal(0, { stiffness: 600, damping: 45 });
  protected readonly hy = springSignal(0, { stiffness: 600, damping: 45 });

  protected readonly xLabels = computed(() => {
    const l = this.labels();
    return [l[0], l[Math.round((l.length - 1) / 3)], l[Math.round(((l.length - 1) * 2) / 3)], l[l.length - 1]];
  });
  protected readonly summary = computed(() => {
    const v = this.values(), f = this.format();
    return `${this.name()}: from ${f(v[0])} on ${this.labels()[0]} to ${f(v[v.length - 1])} on ${this.labels()[v.length - 1]}. Arrow keys read each point.`;
  });

  constructor() {
    effect(() => {
      const v = this.values();
      this.top.set(niceMax(Math.max(...v)));
      v.forEach((y, i) => this.springs[i]?.set(y));
      untracked(() => this.place());
    });
  }

  protected onMove(e: PointerEvent) {
    const r = this.plot().nativeElement.getBoundingClientRect();
    const i = Math.round(((e.clientX - r.left) / r.width) * (POINTS - 1));
    this.show(Math.max(0, Math.min(POINTS - 1, i)));
  }

  protected onKey(e: KeyboardEvent) {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const now = this.hover();
    this.show(now === null ? (step > 0 ? 0 : POINTS - 1) : Math.max(0, Math.min(POINTS - 1, now + step)));
  }

  private show(i: number) {
    const first = this.hover() === null;
    this.hover.set(i);
    this.place(first);
  }

  /** Moves the crosshair to the hovered point's target (jumping there if it was hidden). */
  private place(jump = false) {
    const i = this.hover();
    if (i === null) return;
    const r = this.plot().nativeElement.getBoundingClientRect();
    const x = (i / (POINTS - 1)) * r.width;
    const y = r.height - (this.values()[i] / niceMax(Math.max(...this.values()))) * r.height;
    if (jump) { this.hx.jump(x); this.hy.jump(y); } else { this.hx.set(x); this.hy.set(y); }
  }
}
