import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { ProNumberTickerComponent } from '../../components/number-ticker.component';
import {
  ProBadgeComponent, ProButtonComponent, ProCardComponent, ProCheckListComponent, ProRevealDirective, ProRevealGroupDirective,
  ProSectionComponent, ProSectionHeaderComponent, ProSegment, ProSegmentedComponent,
} from '../../ui';

export interface PricingTier { name: string; blurb: string; monthly: number; yearly: number; features: string[]; featured?: boolean; cta: string }
type Period = 'monthly' | 'yearly';

/**
 * Three pricing tiers with a monthly/yearly switch. The switch's thumb springs
 * between options and every price eases to its new value instead of jumping.
 */
@Component({
  selector: 'pro-pricing-tiers',
  imports: [
    ProNumberTickerComponent, ProBadgeComponent, ProButtonComponent, ProCardComponent, ProCheckListComponent, ProRevealDirective,
    ProRevealGroupDirective, ProSectionComponent, ProSectionHeaderComponent, ProSegmentedComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .cards { margin-top: 48px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; align-items: stretch; }
    .card { display: flex; flex-direction: column; }
    pro-badge { position: absolute; top: 24px; right: 24px; }
    .name { font-weight: 600; font-size: 17px; }
    .blurb { margin-top: 6px; font-size: 14px; color: var(--pro-muted); min-height: 42px; line-height: 1.5; }
    .price { margin-top: 20px; display: flex; align-items: baseline; gap: 6px; }
    .price b { font-size: 48px; font-weight: 600; letter-spacing: -0.04em; }
    .price span { color: var(--pro-subtle); font-size: 14px; }
    .billed { font-size: 13px; color: var(--pro-subtle); min-height: 20px; }
    .card [proButton] { margin-top: 24px; }
    pro-check-list { display: block; margin-top: 24px; padding-top: 24px; border-top: 1px solid var(--pro-border); }
    @media (max-width: 900px) { .cards { grid-template-columns: 1fr; max-width: 440px; margin-left: auto; margin-right: auto; } }
  `],
  template: `
    <section proSection id="pricing">
      <pro-section-header [title]="heading()" [subtitle]="subtitle()" align="center">
        <pro-segmented [options]="periods" [(value)]="period" label="Billing period" />
      </pro-section-header>

      <div class="cards" proRevealGroup [transition]="{ staggerChildren: 0.1 }">
        @for (t of tiers(); track t.name) {
          <div proCard pad="lg" class="card" [featured]="!!t.featured" proReveal [initial]="{ opacity: 0, y: 24 }">
            @if (t.featured) { <pro-badge>Most popular</pro-badge> }
            <span class="name">{{ t.name }}</span>
            <p class="blurb">{{ t.blurb }}</p>
            <div class="price"><b><pro-number-ticker [value]="period() === 'yearly' ? t.yearly : t.monthly" prefix="$" [duration]="0.6" [from]="t.monthly" /></b><span>/ month</span></div>
            <p class="billed">{{ t.monthly === 0 ? 'Free forever' : period() === 'yearly' ? '$' + t.yearly * 12 + ' billed yearly' : 'Billed monthly' }}</p>
            <a [proButton]="t.featured ? 'accent' : 'secondary'" href="#">{{ t.cta }}</a>
            <pro-check-list [items]="t.features" />
          </div>
        }
      </div>
    </section>
  `,
})
export class ProPricingTiersComponent {
  readonly heading = input('Simple pricing, honest limits');
  readonly subtitle = input('Start free. Upgrade when your customers start refreshing the page.');
  readonly tiers = input<PricingTier[]>([
    { name: 'Hobby', blurb: 'One status page for a side project.', monthly: 0, yearly: 0, cta: 'Start free',
      features: ['1 status page', '5 components', '100 subscribers', 'beacon.page subdomain'] },
    { name: 'Team', blurb: 'For products with customers who notice.', monthly: 29, yearly: 23, cta: 'Start 14-day trial', featured: true,
      features: ['3 status pages', 'Unlimited components', '5,000 subscribers', 'Custom domain', 'Slack and Teams'] },
    { name: 'Scale', blurb: 'Private pages, SSO and audit logs.', monthly: 99, yearly: 79, cta: 'Talk to us',
      features: ['Unlimited pages', 'Private and audience pages', '50,000 subscribers', 'SAML SSO', 'Audit log'] },
  ]);

  readonly periods: ProSegment<Period>[] = [{ value: 'monthly', label: 'Monthly' }, { value: 'yearly', label: 'Yearly', badge: '−20%' }];
  readonly period = signal<Period>('monthly');
}
