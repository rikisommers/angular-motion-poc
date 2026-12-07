import { ChangeDetectionStrategy, Component, computed, effect, signal } from '@angular/core';
import {
  MotionKeyDirective, MotionLayoutDirective, MotionOneDirective, MotionSignal, SpringSignal, mapSignal, springSignal,
} from 'ngx-motion';
import { ProPageDirective } from '../../shared/pro-page';
import { ProBrandComponent, ProSegment, ProSegmentedComponent, ProThemeToggleComponent } from '../../ui';
import { DashboardChartComponent } from './dashboard-chart.component';
import { DashboardFeedComponent } from './dashboard-feed.component';
import { METRICS, Metric, PROJECTS, RANGES, Range, format, report } from './dashboard-data';

const SPRING = { type: 'spring', stiffness: 320, damping: 32 };

/**
 * "Pulse": an analytics dashboard. Pick a project or a range and everything
 * re-targets rather than re-rendering: the numbers count on springs, the
 * chart's line morphs point by point, channel bars resize and re-sort, the
 * top pages re-order with layout animations, and the goal ring redraws.
 * A live feed (pulse-feed) slides new events in and lets the oldest leave.
 * The sidebar collapses, and the selected project's pill slides between rows.
 */
@Component({
  selector: 'pro-dashboard-template',
  imports: [ProPageDirective, ProBrandComponent, ProSegmentedComponent, ProThemeToggleComponent, DashboardChartComponent,
    MotionOneDirective, MotionLayoutDirective, MotionKeyDirective, DashboardFeedComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .page { display: flex; min-height: 100vh; --pro-accent: var(--project); --pro-accent-fg: #0b0d14; }
    button { font: inherit; color: inherit; }

    /* Sidebar */
    aside { position: sticky; top: 0; height: 100vh; flex: none; display: flex; flex-direction: column; gap: 24px; padding: 20px 12px;
      border-right: 1px solid var(--pro-border); background: var(--pro-surface); overflow: hidden; }
    .brand { display: flex; align-items: center; justify-content: space-between; gap: 8px; height: 36px; padding-left: 8px; }
    .fold { width: 32px; height: 32px; flex: none; display: grid; place-items: center; border: 0; border-radius: 8px; background: none;
      color: var(--pro-muted); cursor: pointer; }
    .fold:hover { background: var(--pro-surface-2); color: var(--pro-fg); }
    .fold svg { width: 18px; height: 18px; transition: rotate .3s; }
    .collapsed .fold svg { rotate: 180deg; }
    .group { display: flex; flex-direction: column; gap: 2px; }
    .group h2 { padding: 0 10px 6px; font-size: 11px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--pro-subtle);
      white-space: nowrap; }
    .row { position: relative; display: flex; align-items: center; gap: 12px; height: 38px; padding: 0 10px; border: 0; border-radius: 10px;
      background: none; color: var(--pro-muted); font-size: 14px; text-decoration: none; text-align: left; cursor: pointer; white-space: nowrap; }
    .row:hover { color: var(--pro-fg); }
    .row[aria-pressed='true'], .row[aria-current='page'] { color: var(--pro-fg); }
    .row:focus-visible, .fold:focus-visible { outline: 2px solid var(--pro-accent); outline-offset: -2px; }
    .row > *:not(.pill) { position: relative; }
    .pill { position: absolute; inset: 0; border-radius: 10px; background: var(--pro-surface-2); border: 1px solid var(--pro-border); }
    .swatch { width: 18px; height: 18px; flex: none; border-radius: 6px; display: grid; place-items: center; font-size: 11px; font-weight: 700; color: #0b0d14; }
    .icon { width: 18px; height: 18px; flex: none; }
    .label { transition: opacity .2s; }
    .collapsed .label, .collapsed .group h2 { opacity: 0; }
    .collapsed .brand { justify-content: center; padding-left: 0; }
    .collapsed .brand pro-brand { display: none; }
    .spacer { flex: 1; }

    /* Main */
    main { flex: 1; min-width: 0; padding: 24px 32px 48px; }
    header { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; margin-bottom: 24px; }
    .title { flex: 1; min-width: 200px; }
    .title-stage { display: grid; }
    .title-stage > * { grid-area: 1 / 1; }
    h1 { font-size: 28px; font-weight: 650; letter-spacing: -.03em; }
    .sub { color: var(--pro-muted); font-size: 14px; margin-top: 2px; }

    .kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-bottom: 12px; }
    .kpi { position: relative; display: flex; flex-direction: column; gap: 8px; padding: 16px 18px; border: 1px solid var(--pro-border); border-radius: 14px;
      background: var(--pro-surface); text-align: left; cursor: pointer; }
    .kpi > *:not(.selected) { position: relative; }
    .kpi .selected { position: absolute; inset: -1px; border-radius: 14px; border: 2px solid var(--pro-accent); pointer-events: none; }
    .kpi:focus-visible { outline: 2px solid var(--pro-accent); outline-offset: 2px; }
    .kpi-label { font-size: 13px; color: var(--pro-muted); }
    .kpi-value { font-size: 28px; font-weight: 650; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
    .delta-stage { display: grid; overflow: hidden; height: 22px; }
    .delta { grid-area: 1 / 1; justify-self: start; display: inline-flex; align-items: center; gap: 4px; height: 22px; padding: 0 8px; border-radius: 999px;
      font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums; }
    .up { color: var(--pro-success); background: color-mix(in srgb, var(--pro-success) 14%, transparent); }
    .down { color: var(--pro-danger); background: color-mix(in srgb, var(--pro-danger) 14%, transparent); }

    .cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
    .card { min-width: 0; padding: 18px; border: 1px solid var(--pro-border); border-radius: 14px; background: var(--pro-surface); }
    .wide { grid-column: span 2; display: flex; flex-direction: column; }
    .wide pulse-chart { flex: 1; }
    .card-head { display: flex; align-items: center; gap: 8px; margin-bottom: 16px; }
    .card-head h2 { flex: 1; font-size: 15px; font-weight: 600; }
    .card-head small { color: var(--pro-muted); font-size: 12px; }

    .bars { display: flex; flex-direction: column; gap: 12px; }
    .bar-row { display: grid; grid-template-columns: 72px 1fr 48px; align-items: center; gap: 10px; font-size: 13px; }
    .track { height: 8px; border-radius: 999px; background: var(--pro-surface-2); overflow: hidden; }
    .fill { height: 100%; border-radius: 999px; background: var(--pro-accent); }
    .num { text-align: right; color: var(--pro-muted); font-variant-numeric: tabular-nums; }

    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th { padding: 0 0 8px; text-align: left; font-weight: 500; color: var(--pro-subtle); font-size: 12px; }
    th:not(:first-child), td:not(:first-child) { text-align: right; }
    td { padding: 8px 0; border-top: 1px solid var(--pro-border); font-variant-numeric: tabular-nums; }
    td:first-child { max-width: 0; width: 60%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: var(--pro-font-mono); font-size: 12px; }
    .sort { border: 0; background: none; padding: 0; color: inherit; font-size: inherit; cursor: pointer; }
    .sort[aria-pressed='true'] { color: var(--pro-fg); }

    .goal { display: flex; flex-direction: column; align-items: center; gap: 12px; }
    .dial { position: relative; width: 160px; height: 160px; }
    .dial svg { width: 100%; height: 100%; rotate: -90deg; }
    .dial div { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; }
    .dial b { font-size: 30px; font-weight: 650; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
    .dial small { color: var(--pro-muted); font-size: 12px; }
    .goal p { color: var(--pro-muted); font-size: 13px; text-align: center; }

    @media (max-width: 1100px) {
      .kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 860px) {
      .page { flex-direction: column; }
      aside { position: static; height: auto; width: auto !important; flex-direction: row; align-items: center; gap: 8px; padding: 12px 16px;
        border-right: 0; border-bottom: 1px solid var(--pro-border); overflow-x: auto; }
      .fold, .group h2, .nav { display: none; }
      .group { flex-direction: row; }
      .label { opacity: 1 !important; }
      main { padding: 20px 16px 48px; }
      .cards { grid-template-columns: minmax(0, 1fr); }
      .wide { grid-column: auto; }
    }
    @media (max-width: 480px) {
      .kpi-value { font-size: 22px; }
      .kpi { padding: 12px 14px; }
    }
  `],
  template: `
    <div class="page" proPage="dark" [style.--project]="project().colour">
      <aside [class.collapsed]="collapsed()" motionone [initial]="{ width: 240 }" [animate]="{ width: collapsed() ? 64 : 240 }" [transition]="spring">
        <div class="brand">
          <pro-brand class="label" name="Pulse" />
          <button class="fold" type="button" (click)="collapsed.set(!collapsed())"
            [attr.aria-label]="collapsed() ? 'Expand sidebar' : 'Collapse sidebar'" [attr.aria-expanded]="!collapsed()">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M12.5 5 7.5 10l5 5" />
            </svg>
          </button>
        </div>

        <div class="group" role="group" aria-label="Project">
          <h2>Projects</h2>
          @for (p of projects; track p.id) {
            <button class="row" type="button" [attr.aria-pressed]="project().id === p.id" (click)="projectId.set(p.id)" [attr.title]="p.name">
              @if (project().id === p.id) { <i class="pill" motionLayoutId="pulse-project" [layoutTransition]="spring"></i> }
              <span class="swatch" [style.background]="p.colour" aria-hidden="true">{{ p.name[0] }}</span>
              <span class="label">{{ p.name }}</span>
            </button>
          }
        </div>

        <nav class="group nav" aria-label="Sections">
          <h2>Workspace</h2>
          @for (n of nav; track n.label) {
            <a class="row" href="#" [attr.aria-current]="n.label === 'Overview' ? 'page' : null" [attr.title]="n.label">
              @if (n.label === 'Overview') { <i class="pill"></i> }
              <svg class="icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path [attr.d]="n.icon" />
              </svg>
              <span class="label">{{ n.label }}</span>
            </a>
          }
        </nav>
        <span class="spacer"></span>
      </aside>

      <main>
        <header>
          <div class="title">
            <div class="title-stage">
              <h1 *motionKey="project().id; mode: 'wait'" motionone [initial]="{ opacity: 0, y: 8 }" [animate]="{ opacity: 1, y: 0 }"
                [exit]="{ opacity: 0, y: -8 }" [transition]="{ duration: 0.2 }">{{ project().name }}</h1>
            </div>
            <p class="sub">Overview · last {{ rangeLabel() }}</p>
          </div>
          <pro-segmented [options]="ranges" [(value)]="range" label="Range" />
          <pro-theme-toggle />
        </header>

        <section class="kpis" aria-label="Key numbers">
          @for (k of kpis(); track k.metric; let i = $index) {
            <button class="kpi" type="button" [attr.aria-pressed]="metric() === k.metric" (click)="metric.set(k.metric)"
              motionone [initial]="{ opacity: 0, y: 12 }" [animate]="{ opacity: 1, y: 0 }" [transition]="{ duration: 0.5, delay: i * 0.06 }">
              @if (metric() === k.metric) { <i class="selected" motionLayoutId="pulse-kpi" [layoutTransition]="spring"></i> }
              <span class="kpi-label">{{ k.label }}</span>
              <span class="kpi-value">{{ counters[k.metric]() }}</span>
              <span class="delta-stage">
                <span *motionKey="deltaText(k.delta); let d" class="delta" [class.up]="k.delta >= 0" [class.down]="k.delta < 0"
                  motionone [initial]="{ y: 22 }" [animate]="{ y: 0 }" [exit]="{ y: -22 }" [transition]="spring">
                  {{ d }}
                </span>
              </span>
            </button>
          }
        </section>

        <div class="cards">
          <section class="card wide">
            <div class="card-head"><h2>{{ metricLabel() }}</h2><small>Click a number above to chart it</small></div>
            <pulse-chart [values]="data().series[metric()]" [labels]="data().labels" [colour]="project().colour"
              [format]="chartFormat()" [name]="metricLabel()" />
          </section>

          <section class="card"><pulse-feed /></section>

          <section class="card">
            <div class="card-head"><h2>Channels</h2><small>Share of visitors</small></div>
            <div class="bars">
              @for (c of channels(); track c.name) {
                <div class="bar-row" motionLayout="position" [layoutTransition]="spring">
                  <span>{{ c.name }}</span>
                  <div class="track"><div class="fill" motionone [initial]="{ width: '0%' }" [animate]="{ width: (c.share / topShare()) * 100 + '%' }" [transition]="spring"></div></div>
                  <span class="num">{{ c.share }}%</span>
                </div>
              }
            </div>
          </section>

          <section class="card">
            <div class="card-head">
              <h2>Top pages</h2>
            </div>
            <table>
              <thead>
                <tr>
                  <th scope="col">Page</th>
                  <th scope="col"><button class="sort" type="button" [attr.aria-pressed]="sortBy() === 'views'" (click)="sortBy.set('views')">Views</button></th>
                  <th scope="col"><button class="sort" type="button" [attr.aria-pressed]="sortBy() === 'change'" (click)="sortBy.set('change')">Change</button></th>
                </tr>
              </thead>
              <tbody>
                @for (r of pages(); track r.path) {
                  <tr motionLayout="position" [layoutTransition]="spring">
                    <td [attr.title]="r.path">{{ r.path }}</td>
                    <td>{{ fmt('visitors', r.views, true) }}</td>
                    <td [style.color]="r.change >= 0 ? 'var(--pro-success)' : 'var(--pro-danger)'">
                      {{ r.change >= 0 ? '+' : '' }}{{ r.change }}%
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </section>

          <section class="card goal">
            <div class="card-head" style="align-self: stretch"><h2>Revenue goal</h2><small>{{ rangeLabel() }}</small></div>
            <div class="dial">
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="52" fill="none" stroke="var(--pro-surface-2)" stroke-width="10" />
                <circle cx="60" cy="60" r="52" fill="none" [attr.stroke]="project().colour" stroke-width="10" stroke-linecap="round"
                  motionone [initial]="{ pathLength: 0 }" [animate]="{ pathLength: data().goal }" [transition]="{ type: 'spring', stiffness: 80, damping: 18 }" />
              </svg>
              <div><b>{{ goalText() }}</b><small>of target</small></div>
            </div>
            <p>{{ data().goal >= 1 ? 'Target met. Nice.' : 'On track to hit target before the period ends.' }}</p>
          </section>
        </div>
      </main>
    </div>
  `,
})
export class DashboardTemplateComponent {
  protected readonly projects = PROJECTS;
  protected readonly ranges: ProSegment<Range>[] = RANGES;
  protected readonly spring = SPRING;
  protected readonly nav = [
    { label: 'Overview', icon: 'M3 10h4v7H3zM8 5h4v12H8zM13 8h4v9h-4z' },
    { label: 'Reports', icon: 'M5 3h7l3 3v11H5zM8 9h4M8 12h4' },
    { label: 'Audience', icon: 'M7 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 17a5 5 0 0 1 10 0M13 4a3 3 0 0 1 0 5M15 12a4 4 0 0 1 3 5' },
    { label: 'Settings', icon: 'M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM10 2v2M10 16v2M2 10h2M16 10h2M4.3 4.3l1.4 1.4M14.3 14.3l1.4 1.4M4.3 15.7l1.4-1.4M14.3 5.7l1.4-1.4' },
  ];

  protected readonly projectId = signal(PROJECTS[0].id);
  protected readonly range = signal<Range>('30d');
  protected readonly metric = signal<Metric>('visitors');
  protected readonly sortBy = signal<'views' | 'change'>('views');
  protected readonly collapsed = signal(false);

  protected readonly project = computed(() => PROJECTS.find(p => p.id === this.projectId())!);
  protected readonly data = computed(() => report(this.projectId(), this.range()));
  protected readonly kpis = computed(() => this.data().kpis);
  protected readonly channels = computed(() => [...this.data().channels].sort((a, b) => b.share - a.share));
  protected readonly pages = computed(() => {
    const key = this.sortBy();
    return [...this.data().pages].sort((a, b) => b[key] - a[key]);
  });
  protected readonly topShare = computed(() => Math.max(...this.data().channels.map(c => c.share)));
  protected readonly rangeLabel = computed(() => RANGES.find(r => r.value === this.range())!.label);
  protected readonly metricLabel = computed(() => METRICS.find(m => m.metric === this.metric())!.label);
  protected readonly chartFormat = computed(() => {
    const m = this.metric();
    return (v: number) => format(m, v, true);
  });

  /** Each KPI counts to its new value on a spring. */
  private readonly springs: Record<Metric, SpringSignal> = {
    visitors: springSignal(0, { stiffness: 70, damping: 20 }),
    signups: springSignal(0, { stiffness: 70, damping: 20 }),
    revenue: springSignal(0, { stiffness: 70, damping: 20 }),
    conversion: springSignal(0, { stiffness: 70, damping: 20 }),
  };
  protected readonly counters: Record<Metric, MotionSignal<string>> = {
    visitors: mapSignal(this.springs.visitors, v => format('visitors', v)),
    signups: mapSignal(this.springs.signups, v => format('signups', v)),
    revenue: mapSignal(this.springs.revenue, v => format('revenue', v)),
    conversion: mapSignal(this.springs.conversion, v => format('conversion', v)),
  };
  private readonly goal = springSignal(0, { stiffness: 80, damping: 18 });
  protected readonly goalText = mapSignal(this.goal, v => `${Math.round(v * 100)}%`);


  constructor() {
    effect(() => {
      const d = this.data();
      for (const k of d.kpis) this.springs[k.metric].set(k.value);
      this.goal.set(d.goal);
    });
  }

  protected fmt(metric: Metric, v: number, short = false) { return format(metric, v, short); }

  protected deltaText(delta: number) { return `${delta >= 0 ? '▲' : '▼'} ${Math.abs(delta).toFixed(1)}%`; }
}
