import { ChangeDetectionStrategy, Component, computed, effect, signal } from '@angular/core';
import {
  MotionKeyDirective, MotionLayoutDirective, MotionOneDirective, MotionSignal, SpringSignal, mapSignal, springSignal,
} from '@hilux/ngx-motion';
import { KitPageDirective } from '../../shared/kit-page';
import { KitBrandComponent, KitSegment, KitSegmentedComponent, KitThemeToggleComponent } from '../../ui';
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
  selector: 'kit-dashboard-template',
  imports: [KitPageDirective, KitBrandComponent, KitSegmentedComponent, KitThemeToggleComponent, DashboardChartComponent,
    MotionOneDirective, MotionLayoutDirective, MotionKeyDirective, DashboardFeedComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './dashboard-template.component.scss',
  templateUrl: './dashboard-template.component.html',
})
export class DashboardTemplateComponent {
  protected readonly projects = PROJECTS;
  protected readonly ranges: KitSegment<Range>[] = RANGES;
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
