import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { ProNumberTickerComponent } from '../../components/number-ticker.component';
import { ProButtonComponent, ProCardComponent, ProEyebrowComponent, ProRevealDirective, ProRevealGroupDirective, ProSectionComponent } from '../../ui';

/**
 * Usage-based pricing. Drag the slider and the monthly price and the per-unit
 * rate ease to their new values; the plan name swaps with a small roll.
 */
@Component({
  selector: 'pro-pricing-slider',
  imports: [MotionOneDirective, ProNumberTickerComponent, ProButtonComponent, ProCardComponent, ProEyebrowComponent, ProRevealDirective, ProRevealGroupDirective, ProSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .panel { display: grid; grid-template-columns: 1.2fr 0.8fr; }
    .left { padding: 40px; }
    .right { padding: 40px; border-left: 1px solid var(--pro-border); background: var(--pro-bg); display: flex; flex-direction: column; }
    h2 { font-size: clamp(28px, 3.6vw, 40px); line-height: 1.1; letter-spacing: -0.03em; font-weight: 600; }
    .sub { margin-top: 12px; color: var(--pro-muted); font-size: 16px; line-height: 1.5; }
    .q { margin-top: 40px; display: flex; justify-content: space-between; align-items: baseline; font-size: 14px; color: var(--pro-muted); }
    .q b { color: var(--pro-fg); font-size: 22px; font-weight: 600; letter-spacing: -0.02em; }
    input[type=range] { -webkit-appearance: none; appearance: none; width: 100%; margin-top: 18px; height: 6px; border-radius: 999px; outline-offset: 6px;
      background: linear-gradient(90deg, var(--pro-fg) var(--fill), var(--pro-border) var(--fill)); cursor: pointer; }
    input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 22px; height: 22px; border-radius: 50%; background: var(--pro-accent); border: 4px solid var(--pro-surface); box-shadow: 0 0 0 1px var(--pro-border-strong); }
    input[type=range]::-moz-range-thumb { width: 14px; height: 14px; border-radius: 50%; background: var(--pro-accent); border: 4px solid var(--pro-surface); }
    .ticks { margin-top: 10px; display: flex; justify-content: space-between; font-size: 12px; color: var(--pro-subtle); font-family: var(--pro-font-mono); }
    .plan { display: inline-grid; overflow: hidden; }
    .plan span { grid-area: 1 / 1; }
    .price { margin-top: 12px; font-size: 56px; font-weight: 600; letter-spacing: -0.05em; line-height: 1; }
    .per { margin-top: 8px; font-size: 14px; color: var(--pro-muted); }
    .rate { margin-top: auto; padding-top: 24px; font-size: 13px; color: var(--pro-subtle); }
    .right [proButton] { margin-top: 16px; }
    @media (max-width: 800px) { .panel { grid-template-columns: 1fr; } .right { border-left: 0; border-top: 1px solid var(--pro-border); } .left, .right { padding: 28px; } }
  `],
  template: `
    <section proSection width="narrow">
      <div proRevealGroup><div proCard pad="none" proReveal>
        <div class="panel">
          <div class="left">
            <h2>{{ heading() }}</h2>
            <p class="sub">{{ sub() }}</p>
            <label class="q" for="pro-subs">Subscribers <b><pro-number-ticker [value]="subscribers()" [duration]="0.4" [from]="subscribers()" /></b></label>
            <input id="pro-subs" type="range" min="0" [max]="steps.length - 1" step="1" [value]="step()" (input)="step.set(+$any($event.target).value)"
              [style.--fill]="(step() / (steps.length - 1)) * 100 + '%'" [attr.aria-valuetext]="subscribers().toLocaleString('en-US') + ' subscribers'">
            <div class="ticks" aria-hidden="true"><span>1k</span><span>10k</span><span>50k</span><span>250k</span></div>
          </div>
          <div class="right">
            <pro-eyebrow class="plan" aria-live="polite">
              @for (p of plans; track p) {
                <span motionone [initial]="p === plan() ? shown : hidden" [animate]="p === plan() ? shown : hidden" [transition]="{ duration: 0.35 }"
                  [attr.aria-hidden]="p !== plan()">{{ p }}</span>
              }
            </pro-eyebrow>
            <div class="price"><pro-number-ticker [value]="price()" prefix="$" [duration]="0.5" [from]="price()" /></div>
            <p class="per">per month, billed monthly</p>
            <p class="rate">≈ $<pro-number-ticker [value]="perThousand()" [decimals]="2" [duration]="0.5" [from]="perThousand()" /> per 1,000 subscribers</p>
            <a proButton="accent" href="#">Start with {{ plan() }}</a>
          </div>
        </div>
      </div></div>
    </section>
  `,
})
export class ProPricingSliderComponent {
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
