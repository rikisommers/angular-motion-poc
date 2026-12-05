import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Small pill label. `<pro-badge tone="success">Resolved</pro-badge>` */
@Component({
  selector: 'pro-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-tone]': 'tone()' },
  template: `<ng-content />`,
  styles: [`
    :host { display: inline-flex; align-items: center; gap: 6px; height: 22px; padding: 0 9px; border-radius: 999px;
      font-size: 12px; font-weight: 600; white-space: nowrap; }
    :host([data-tone='accent']) { background: var(--pro-accent); color: var(--pro-accent-fg); }
    :host([data-tone='neutral']) { background: var(--pro-surface-2); color: var(--pro-muted); border: 1px solid var(--pro-border); }
    :host([data-tone='success']) { background: color-mix(in srgb, var(--pro-success) 16%, transparent); color: var(--pro-success); }
    :host([data-tone='outline']) { border: 1px solid var(--pro-border-strong); color: var(--pro-muted); font-weight: 500; }
  `],
})
export class ProBadgeComponent {
  readonly tone = input<'accent' | 'neutral' | 'success' | 'outline'>('accent');
}
