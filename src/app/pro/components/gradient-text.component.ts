import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';

/**
 * A highlight that sweeps across text on a loop.
 *
 *   <pro-gradient-text>in seconds</pro-gradient-text>
 *
 * The text keeps its base colour; the sweep is a band of the accent colour
 * travelling through it.
 */
@Component({
  selector: 'pro-gradient-text',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: inline; }
    span {
      background-size: 250% 100%;
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      color: transparent;
    }
  `],
  template: `
    <span motionone [style.background-image]="gradient()"
      [initial]="{ backgroundPosition: '100% 0%' }"
      [animate]="{ backgroundPosition: ['100% 0%', '-150% 0%'] }"
      [transition]="{ duration: duration(), ease: 'easeInOut', repeat: Infinity, repeatDelay: pause() }"><ng-content /></span>
  `,
})
export class ProGradientTextComponent {
  readonly base = input('var(--pro-fg, #fafafa)');
  readonly highlight = input('var(--pro-accent-ink, #fff312)');
  /** Seconds per sweep. */
  readonly duration = input(2.4);
  /** Seconds between sweeps. */
  readonly pause = input(1.2);

  readonly Infinity = Infinity;
  readonly gradient = computed(() =>
    `linear-gradient(100deg, ${this.base()} 40%, ${this.highlight()} 50%, ${this.base()} 60%)`);
}
