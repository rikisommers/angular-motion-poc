import { ChangeDetectionStrategy, Component, input, model, signal } from '@angular/core';
import { MotionOneDirective } from '@hilux/ngx-motion';

/**
 * − n + stepper. The number rolls up or down with the change.
 *
 *   <kit-quantity-stepper [(value)]="qty" [max]="9" label="Quantity" />
 */
@Component({
  selector: 'kit-quantity-stepper',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'group', '[attr.aria-label]': 'label()', '[attr.data-size]': 'size()' },
  templateUrl: './quantity-stepper.component.html',
  styleUrl: './quantity-stepper.component.scss',
})
export class KitQuantityStepperComponent {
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
