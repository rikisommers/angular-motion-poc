import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { ProNumberTickerComponent } from '../../components/number-ticker.component';
import { NONE, PRESS, RISE_T } from '../../shared/motion-presets';

export interface PricingTier { name: string; blurb: string; monthly: number; yearly: number; features: string[]; featured?: boolean; cta: string }

/**
 * Three pricing tiers with a monthly/yearly switch. The switch's thumb springs
 * between options and every price eases to its new value instead of jumping.
 */
@Component({
  selector: 'pro-pricing-tiers',
  imports: [MotionOneDirective, ProNumberTickerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .inner { max-width: 1120px; margin: 0 auto; padding: 96px 24px; }
    .top { display: flex; flex-direction: column; align-items: center; text-align: center; }
    h2 { font-size: clamp(32px, 4.6vw, 52px); line-height: 1.05; letter-spacing: -0.035em; font-weight: 600; }
    .sub { margin-top: 14px; color: var(--pro-muted); font-size: 17px; }
    .switch { position: relative; margin-top: 32px; display: inline-grid; grid-template-columns: 1fr 1fr; padding: 4px; border-radius: 999px; border: 1px solid var(--pro-border); background: var(--pro-surface); }
    .switch button { position: relative; z-index: 1; height: 36px; padding: 0 18px; border: 0; background: transparent; cursor: pointer; font-size: 14px; color: var(--pro-muted); transition: color .2s; white-space: nowrap; }
    .switch button[aria-checked="true"] { color: var(--pro-bg); }
    .thumb { position: absolute; top: 4px; bottom: 4px; left: 4px; width: calc(50% - 4px); border-radius: 999px; background: var(--pro-fg); }
    .save { margin-left: 6px; font-size: 11px; padding: 2px 6px; border-radius: 999px; background: var(--pro-accent); color: var(--pro-accent-fg); font-weight: 600; }
    .cards { margin-top: 48px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; align-items: stretch; }
    .card { position: relative; display: flex; flex-direction: column; padding: 28px; border-radius: var(--pro-radius); border: 1px solid var(--pro-border); background: var(--pro-surface); }
    .card.featured { border-color: color-mix(in srgb, var(--pro-accent) 55%, transparent); background: linear-gradient(180deg, color-mix(in srgb, var(--pro-accent) 7%, var(--pro-surface)), var(--pro-surface) 45%); }
    .tag { position: absolute; top: 24px; right: 24px; font-size: 12px; padding: 3px 10px; border-radius: 999px; background: var(--pro-accent); color: var(--pro-accent-fg); font-weight: 600; }
    .name { font-weight: 600; font-size: 17px; }
    .blurb { margin-top: 6px; font-size: 14px; color: var(--pro-muted); min-height: 42px; line-height: 1.5; }
    .price { margin-top: 20px; display: flex; align-items: baseline; gap: 6px; }
    .price b { font-size: 48px; font-weight: 600; letter-spacing: -0.04em; }
    .price span { color: var(--pro-subtle); font-size: 14px; }
    .billed { font-size: 13px; color: var(--pro-subtle); min-height: 20px; }
    a.cta { margin-top: 24px; display: flex; justify-content: center; align-items: center; height: 44px; border-radius: 999px; font-weight: 500; font-size: 15px; border: 1px solid var(--pro-border-strong); }
    .featured a.cta { background: var(--pro-accent); color: var(--pro-accent-fg) !important; border-color: transparent; }
    ul { list-style: none; margin: 24px 0 0; padding: 24px 0 0; border-top: 1px solid var(--pro-border); display: grid; gap: 12px; font-size: 14px; color: var(--pro-muted); }
    li { display: flex; gap: 10px; align-items: flex-start; }
    li svg { flex-shrink: 0; width: 16px; height: 16px; margin-top: 2px; color: var(--pro-fg); }
    @media (max-width: 900px) { .cards { grid-template-columns: 1fr; max-width: 440px; margin-left: auto; margin-right: auto; } }
  `],
  template: `
    <div class="inner" id="pricing">
      <div class="top">
        <h2>{{ heading() }}</h2>
        <p class="sub">Start free. Upgrade when your customers start refreshing the page.</p>
        <div class="switch" role="radiogroup" aria-label="Billing period">
          <span class="thumb" aria-hidden="true" motionone [initial]="{ x: '0%' }" [animate]="{ x: yearly() ? '100%' : '0%' }" [transition]="press"></span>
          <button type="button" role="radio" [attr.aria-checked]="!yearly()" (click)="yearly.set(false)">Monthly</button>
          <button type="button" role="radio" [attr.aria-checked]="yearly()" (click)="yearly.set(true)">Yearly<span class="save">−20%</span></button>
        </div>
      </div>

      <div class="cards" motionone runInView="once" [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.1 }">
        @for (t of tiers(); track t.name) {
          <div class="card" [class.featured]="t.featured" motionone [initial]="{ opacity: 0, y: 24 }" [animate]="{ opacity: 1, y: 0 }" [transition]="riseT">
            @if (t.featured) { <span class="tag">Most popular</span> }
            <span class="name">{{ t.name }}</span>
            <p class="blurb">{{ t.blurb }}</p>
            <div class="price"><b><pro-number-ticker [value]="yearly() ? t.yearly : t.monthly" prefix="$" [duration]="0.6" [from]="t.monthly" /></b><span>/ month</span></div>
            <p class="billed">{{ t.monthly === 0 ? 'Free forever' : yearly() ? '$' + t.yearly * 12 + ' billed yearly' : 'Billed monthly' }}</p>
            <a class="cta" href="#" motionone [whileHover]="{ scale: 1.02 }" [whileTap]="{ scale: 0.97 }" [transition]="press">{{ t.cta }}</a>
            <ul>
              @for (f of t.features; track f) {
                <li><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 8.5l3 3 7-7" /></svg>{{ f }}</li>
              }
            </ul>
          </div>
        }
      </div>
    </div>
  `,
})
export class ProPricingTiersComponent {
  readonly heading = input('Simple pricing, honest limits');
  readonly tiers = input<PricingTier[]>([
    { name: 'Hobby', blurb: 'One status page for a side project.', monthly: 0, yearly: 0, cta: 'Start free',
      features: ['1 status page', '5 components', '100 subscribers', 'beacon.page subdomain'] },
    { name: 'Team', blurb: 'For products with customers who notice.', monthly: 29, yearly: 23, cta: 'Start 14-day trial', featured: true,
      features: ['3 status pages', 'Unlimited components', '5,000 subscribers', 'Custom domain', 'Slack and Teams'] },
    { name: 'Scale', blurb: 'Private pages, SSO and audit logs.', monthly: 99, yearly: 79, cta: 'Talk to us',
      features: ['Unlimited pages', 'Private and audience pages', '50,000 subscribers', 'SAML SSO', 'Audit log'] },
  ]);

  readonly yearly = signal(false);
  readonly none = NONE;
  readonly riseT = RISE_T;
  readonly press = PRESS;
}
