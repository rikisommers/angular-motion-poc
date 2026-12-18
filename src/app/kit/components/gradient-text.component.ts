import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MotionOneDirective } from '@hilux/ngx-motion';

/**
 * A highlight that sweeps across text on a loop.
 *
 *   <kit-gradient-text>in seconds</kit-gradient-text>
 *
 * The text keeps its base colour; the sweep is a band of the accent colour
 * travelling through it.
 */
@Component({
  selector: 'kit-gradient-text',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './gradient-text.component.scss',
  templateUrl: './gradient-text.component.html',
})
export class KitGradientTextComponent {
  readonly base = input('var(--kit-fg, #fafafa)');
  readonly highlight = input('var(--kit-accent-ink, #fff312)');
  /** Seconds per sweep. */
  readonly duration = input(2.4);
  /** Seconds between sweeps. */
  readonly pause = input(1.2);

  readonly Infinity = Infinity;
  readonly gradient = computed(() =>
    `linear-gradient(100deg, ${this.base()} 40%, ${this.highlight()} 50%, ${this.base()} 60%)`);
}
