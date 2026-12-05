import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';

/** Coloured dot with an optional pulsing ring. Decorative: pair it with text. */
@Component({
  selector: 'pro-status-dot',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '[style.--dot]': '"var(--pro-" + tone() + ")"', '[style.--size.px]': 'size()' },
  template: `
    @if (pulse()) {
      <i class="ring" motionone [initial]="{ scale: 1, opacity: 0.6 }" [animate]="{ scale: 2.6, opacity: 0 }"
        [transition]="{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }"></i>
    }
    <i class="dot"></i>
  `,
  styles: [`
    :host { position: relative; display: inline-block; width: var(--size); height: var(--size); flex-shrink: 0; }
    i { position: absolute; inset: 0; border-radius: 50%; background: var(--dot); }
  `],
})
export class ProStatusDotComponent {
  readonly tone = input<'success' | 'danger' | 'accent' | 'subtle'>('success');
  readonly pulse = input(true);
  readonly size = input(10);
  readonly Infinity = Infinity;
}
