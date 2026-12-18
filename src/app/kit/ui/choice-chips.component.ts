import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { MotionOneDirective } from '@hilux/ngx-motion';

/**
 * Single-choice chips that wrap onto several lines. The selected chip's fill
 * springs in from its centre. A radiogroup.
 *
 *   <kit-choice-chips label="Budget" [options]="budgets" [(value)]="budget" />
 */
@Component({
  selector: 'kit-choice-chips',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'radiogroup', '[attr.aria-label]': 'label()' },
  templateUrl: './choice-chips.component.html',
  styleUrl: './choice-chips.component.scss',
})
export class KitChoiceChipsComponent {
  readonly options = input.required<string[]>();
  readonly value = model<string>('');
  readonly label = input('');
  readonly on = { scale: 1, opacity: 1 };
  readonly off = { scale: 0, opacity: 0 };
}
