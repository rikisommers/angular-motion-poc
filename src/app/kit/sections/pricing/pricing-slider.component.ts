import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { MotionOneDirective } from '@hilux/ngx-motion';
import { KitNumberTickerComponent } from '../../components/number-ticker.component';
import { KitButtonComponent, KitCardComponent, KitEyebrowComponent, KitRevealDirective, KitRevealGroupDirective, KitSectionComponent } from '../../ui';

/**
 * Usage-based pricing. Drag the slider and the monthly price and the per-unit
 * rate ease to their new values; the plan name swaps with a small roll.
 */
@Component({
  selector: 'kit-pricing-slider',
  imports: [MotionOneDirective, KitNumberTickerComponent, KitButtonComponent, KitCardComponent, KitEyebrowComponent, KitRevealDirective, KitRevealGroupDirective, KitSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './pricing-slider.component.scss',
  templateUrl: './pricing-slider.component.html',
})
export class KitPricingSliderComponent {
  readonly heading = input('Pay for the people you reach');
  readonly sub = input('Every plan includes unlimited incidents and team members. The price follows your subscriber count.');
  readonly steps = [1000, 2500, 5000, 10000, 20000, 35000, 50000, 100000, 175000, 250000];
  readonly plans = ['Starter', 'Growth', 'Scale'];

  readonly step = signal(3);
  readonly subscribers = computed(() => this.steps[this.step()]);
  readonly plan = computed(() => this.subscribers() <= 5000 ? 'Starter' : this.subscribers() <= 50000 ? 'Growth' : 'Scale');
  /** Gently decreasing unit price. */
  readonly price = computed(() => Math.round(9 + Math.pow(this.subscribers() / 1000, 0.82) * 2.4));
  readonly perThousand = computed(() => this.price() / (this.subscribers() / 1000));

  readonly shown = { y: '0%', opacity: 1 };
  readonly hidden = { y: '100%', opacity: 0 };
}
