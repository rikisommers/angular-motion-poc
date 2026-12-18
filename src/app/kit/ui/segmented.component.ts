import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { MotionOneDirective } from '@hilux/ngx-motion';

export interface KitSegment<T = string> { value: T; label: string; badge?: string }

/**
 * Two-to-four-way switch with a spring thumb. A radiogroup: arrow keys move
 * between options.
 *
 *   <kit-segmented [options]="periods" [(value)]="period" label="Billing period" />
 */
@Component({
  selector: 'kit-segmented',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'radiogroup', '[attr.aria-label]': 'label()', '[style.--n]': 'options().length', '(keydown)': 'onKey($event)' },
  templateUrl: './segmented.component.html',
  styleUrl: './segmented.component.scss',
})
export class KitSegmentedComponent<T = string> {
  readonly options = input.required<KitSegment<T>[]>();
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
