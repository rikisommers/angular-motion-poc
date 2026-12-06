import { ChangeDetectionStrategy, Component, input, model, signal } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';

/**
 * − n + stepper. The number rolls up or down with the change.
 *
 *   <pro-quantity-stepper [(value)]="qty" [max]="9" label="Quantity" />
 */
@Component({
  selector: 'pro-quantity-stepper',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'group', '[attr.aria-label]': 'label()', '[attr.data-size]': 'size()' },
  template: `
    <button type="button" [attr.aria-label]="'Decrease ' + label()" [disabled]="value() <= min()" (click)="step(-1)">−</button>
    <span class="val" aria-live="polite">
      @for (v of [value()]; track v) {
        <span motionone [initial]="{ y: dir() * 12, opacity: 0 }" [animate]="{ y: 0, opacity: 1 }"
          [transition]="{ type: 'spring', stiffness: 500, damping: 32 }">{{ v }}</span>
      }
    </span>
    <button type="button" [attr.aria-label]="'Increase ' + label()" [disabled]="value() >= max()" (click)="step(1)">+</button>
  `,
  styles: [`
    :host { display: inline-flex; align-items: center; height: 44px; border-radius: 999px; border: 1px solid var(--pro-border-strong); overflow: hidden; }
    :host([data-size='sm']) { height: 32px; }
    button { width: 40px; height: 100%; border: 0; background: transparent; color: var(--pro-fg); font-size: 18px; cursor: pointer; transition: background-color .2s; }
    :host([data-size='sm']) button { width: 30px; font-size: 15px; }
    button:hover:not(:disabled) { background: var(--pro-surface-2); }
    button:disabled { color: var(--pro-subtle); cursor: default; }
    .val { min-width: 24px; height: 100%; display: grid; place-items: center; font-variant-numeric: tabular-nums; font-size: 15px; line-height: 1; overflow: hidden; }
    .val span { display: inline-block; }
  `],
})
export class ProQuantityStepperComponent {
  readonly value = model(1);
  readonly min = input(1);
  readonly max = input(9);
  readonly label = input('quantity');
  readonly size = input<'sm' | 'md'>('md');
  readonly dir = signal(0);

  step(d: number) {
    const next = Math.min(this.max(), Math.max(this.min(), this.value() + d));
    this.dir.set(d);
    this.value.set(next);
  }
}
