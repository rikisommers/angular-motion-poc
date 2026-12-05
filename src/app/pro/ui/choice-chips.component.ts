import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';

/**
 * Single-choice chips that wrap onto several lines. The selected chip's fill
 * springs in from its centre. A radiogroup.
 *
 *   <pro-choice-chips label="Budget" [options]="budgets" [(value)]="budget" />
 */
@Component({
  selector: 'pro-choice-chips',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'radiogroup', '[attr.aria-label]': 'label()' },
  template: `
    @for (o of options(); track o) {
      <button type="button" class="chip" role="radio" [class.on]="value() === o" [attr.aria-checked]="value() === o" (click)="value.set(o)">
        <span class="fill" aria-hidden="true" motionone [initial]="value() === o ? on : off" [animate]="value() === o ? on : off"
          [transition]="{ type: 'spring', stiffness: 400, damping: 30 }"></span>
        {{ o }}
      </button>
    }
  `,
  styles: [`
    :host { display: flex; flex-wrap: wrap; gap: 8px; }
    .chip { position: relative; height: 44px; padding: 0 20px; border-radius: 999px; border: 1px solid var(--pro-border-strong); background: transparent;
      cursor: pointer; font-size: 15px; color: var(--pro-fg); overflow: hidden; isolation: isolate; transition: color .2s, border-color .2s; }
    .fill { position: absolute; inset: 0; border-radius: inherit; background: var(--pro-fg); z-index: -1; }
    .chip.on { color: var(--pro-bg); border-color: var(--pro-fg); }
  `],
})
export class ProChoiceChipsComponent {
  readonly options = input.required<string[]>();
  readonly value = model<string>('');
  readonly label = input('');
  readonly on = { scale: 1, opacity: 1 };
  readonly off = { scale: 0, opacity: 0 };
}
