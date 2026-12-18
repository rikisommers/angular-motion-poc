import { ChangeDetectionStrategy, Component, ElementRef, computed, effect, input, signal, untracked, viewChild } from '@angular/core';
import { MotionOneDirective, MotionStyleDirective, mapSignal, springSignal } from '@hilux/ngx-motion';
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
  styleUrl: './dashboard-chart.component.scss',
  templateUrl: './dashboard-chart.component.html',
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
