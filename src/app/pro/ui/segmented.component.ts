import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';

export interface ProSegment<T = string> { value: T; label: string; badge?: string }

/**
 * Two-to-four-way switch with a spring thumb. A radiogroup: arrow keys move
 * between options.
 *
 *   <pro-segmented [options]="periods" [(value)]="period" label="Billing period" />
 */
@Component({
  selector: 'pro-segmented',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'radiogroup', '[attr.aria-label]': 'label()', '[style.--n]': 'options().length', '(keydown)': 'onKey($event)' },
  template: `
    <span class="thumb" aria-hidden="true" motionone [initial]="{ x: '0%' }" [animate]="{ x: index() * 100 + '%' }"
      [transition]="{ type: 'spring', stiffness: 420, damping: 36 }"></span>
    @for (o of options(); track o.value; let i = $index) {
      <button type="button" role="radio" [attr.aria-checked]="i === index()" [tabindex]="i === index() ? 0 : -1" (click)="value.set(o.value)">
        {{ o.label }}@if (o.badge) {<span class="badge">{{ o.badge }}</span>}
      </button>
    }
  `,
  styles: [`
    :host { position: relative; display: inline-grid; grid-template-columns: repeat(var(--n), 1fr); padding: 4px; border-radius: 999px;
      border: 1px solid var(--pro-border); background: var(--pro-surface); }
    button { position: relative; z-index: 1; display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 36px; padding: 0 18px;
      border: 0; background: transparent; cursor: pointer; font-size: 14px; color: var(--pro-muted); transition: color .2s; white-space: nowrap; border-radius: 999px; }
    button[aria-checked='true'] { color: var(--pro-bg); }
    .thumb { position: absolute; top: 4px; bottom: 4px; left: 4px; width: calc((100% - 8px) / var(--n)); border-radius: 999px; background: var(--pro-fg); }
    .badge { font-size: 11px; padding: 2px 6px; border-radius: 999px; background: var(--pro-accent); color: var(--pro-accent-fg); font-weight: 600; }
  `],
})
export class ProSegmentedComponent<T = string> {
  readonly options = input.required<ProSegment<T>[]>();
  readonly value = model.required<T>();
  readonly label = input('');
  readonly index = computed(() => Math.max(0, this.options().findIndex(o => o.value === this.value())));

  onKey(e: KeyboardEvent) {
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const opts = this.options();
    const next = (this.index() + step + opts.length) % opts.length;
    this.value.set(opts[next].value);
    queueMicrotask(() => ((e.currentTarget as HTMLElement | null)?.querySelectorAll('button')[next] as HTMLElement | undefined)?.focus());
  }
}
