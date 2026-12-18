import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { MotionOneDirective } from '@hilux/ngx-motion';

export interface KitSwatch { name: string; color: string; }

/**
 * Colour swatches with a ring that springs to the chosen one. A radiogroup:
 * arrow keys move the choice.
 *
 *   <kit-swatches [options]="glazes" [(value)]="glaze" label="Glaze" />
 */
@Component({
  selector: 'kit-swatches',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'radiogroup', '[attr.aria-label]': 'label()', '(keydown)': 'onKey($event)' },
  templateUrl: './swatches.component.html',
  styleUrl: './swatches.component.scss',
})
export class KitSwatchesComponent {
  readonly options = input.required<KitSwatch[]>();
  readonly value = model('');
  readonly label = input('Colour');
  readonly index = computed(() => Math.max(0, this.options().findIndex(o => o.name === this.value())));

  onKey(e: KeyboardEvent) {
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const opts = this.options();
    const next = (this.index() + step + opts.length) % opts.length;
    this.value.set(opts[next].name);
    const host = e.currentTarget as HTMLElement;
    queueMicrotask(() => (host.querySelectorAll('button')[next] as HTMLElement | undefined)?.focus());
  }
}
