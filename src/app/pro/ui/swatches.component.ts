import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';

export interface ProSwatch { name: string; color: string; }

/**
 * Colour swatches with a ring that springs to the chosen one. A radiogroup:
 * arrow keys move the choice.
 *
 *   <pro-swatches [options]="glazes" [(value)]="glaze" label="Glaze" />
 */
@Component({
  selector: 'pro-swatches',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'radiogroup', '[attr.aria-label]': 'label()', '(keydown)': 'onKey($event)' },
  template: `
    <span class="sw-ring" aria-hidden="true" motionone [initial]="{ x: index() * 44 }" [animate]="{ x: index() * 44 }"
      [transition]="{ type: 'spring', stiffness: 420, damping: 30 }"></span>
    @for (o of options(); track o.name; let i = $index) {
      <button type="button" role="radio" [attr.aria-checked]="i === index()" [attr.aria-label]="o.name" [title]="o.name"
        [tabindex]="i === index() ? 0 : -1" [style.background]="o.color" (click)="value.set(o.name)"></button>
    }
  `,
  styles: [`
    :host { position: relative; display: inline-flex; gap: 12px; padding: 6px; }
    button { width: 32px; height: 32px; border-radius: 50%; border: 1px solid color-mix(in srgb, var(--pro-fg) 22%, transparent); cursor: pointer; padding: 0; }
    /* "ring" alone collides with a global utility class */
    .sw-ring { position: absolute; top: 2px; left: 2px; width: 40px; height: 40px; border-radius: 50%; border: 2px solid var(--pro-fg); pointer-events: none; box-sizing: border-box; }
  `],
})
export class ProSwatchesComponent {
  readonly options = input.required<ProSwatch[]>();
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
