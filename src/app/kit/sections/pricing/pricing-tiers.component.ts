import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { KitNumberTickerComponent } from '../../components/number-ticker.component';
import {
  KitBadgeComponent, KitButtonComponent, KitCardComponent, KitCheckListComponent, KitRevealDirective, KitRevealGroupDirective,
  KitSectionComponent, KitSectionHeaderComponent, KitSegment, KitSegmentedComponent,
} from '../../ui';

export interface PricingTier { name: string; blurb: string; monthly: number; yearly: number; features: string[]; featured?: boolean; cta: string }
type Period = 'monthly' | 'yearly';

/**
 * Three pricing tiers with a monthly/yearly switch. The switch's thumb springs
 * between options and every price eases to its new value instead of jumping.
 */
@Component({
  selector: 'kit-pricing-tiers',
  imports: [
    KitNumberTickerComponent, KitBadgeComponent, KitButtonComponent, KitCardComponent, KitCheckListComponent, KitRevealDirective,
    KitRevealGroupDirective, KitSectionComponent, KitSectionHeaderComponent, KitSegmentedComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './pricing-tiers.component.scss',
  templateUrl: './pricing-tiers.component.html',
})
export class KitPricingTiersComponent {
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

  readonly periods: KitSegment<Period>[] = [{ value: 'monthly', label: 'Monthly' }, { value: 'yearly', label: 'Yearly', badge: '−20%' }];
  readonly period = signal<Period>('monthly');
}
