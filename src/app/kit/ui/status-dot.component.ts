import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionOneDirective } from '@hilux/ngx-motion';

/** Coloured dot with an optional pulsing ring. Decorative: pair it with text. */
@Component({
  selector: 'kit-status-dot',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '[style.--dot]': '"var(--kit-" + tone() + ")"', '[style.--size.px]': 'size()' },
  templateUrl: './status-dot.component.html',
  styleUrl: './status-dot.component.scss',
})
export class KitStatusDotComponent {
  readonly tone = input<'success' | 'danger' | 'accent' | 'subtle'>('success');
  readonly pulse = input(true);
  readonly size = input(10);
  readonly Infinity = Infinity;
}
