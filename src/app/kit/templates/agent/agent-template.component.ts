import { ChangeDetectionStrategy, Component } from '@angular/core';
import { KitPageDirective } from '../../shared/kit-page';
import { NavLink, KitNavLaunchComponent } from '../../sections/navbar/nav-launch.component';
import { KitHeroAgentComponent } from '../../sections/hero/hero-agent.component';
import { KitLogoWallComponent, WallLogo } from '../../sections/logos/logo-wall.component';
import { KitTiltFeaturesComponent } from '../../sections/features/tilt-features.component';
import { KitSwipeReviewComponent } from '../../sections/showcase/swipe-review.component';
import { KitUseCaseCarouselComponent } from '../../sections/showcase/use-case-carousel.component';
import { PricingTier, KitPricingTiersComponent } from '../../sections/pricing/pricing-tiers.component';
import { FaqItem, KitFaqComponent } from '../../sections/faq/faq.component';
import { KitCtaPanelComponent } from '../../sections/cta/cta-panel.component';
import { FooterColumn, KitFooterColumnsComponent } from '../../sections/footer/footer-columns.component';

/**
 * "Agent": landing page for Relay, a fictional AI agent product. Pointer and
 * drag interactions throughout: a light that follows the cursor, magnetic
 * buttons, a live chat demo, tilt cards, a swipe-to-approve stack and a
 * draggable use-case carousel.
 */
@Component({
  selector: 'kit-agent-template',
  imports: [
    KitPageDirective, KitNavLaunchComponent, KitHeroAgentComponent, KitLogoWallComponent, KitTiltFeaturesComponent, KitSwipeReviewComponent,
    KitUseCaseCarouselComponent, KitPricingTiersComponent, KitFaqComponent, KitCtaPanelComponent, KitFooterColumnsComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './agent-template.component.scss',
  templateUrl: './agent-template.component.html',
})
export class AgentTemplateComponent {
  readonly links: NavLink[] = [
    { label: 'Product', href: '#features' },
    { label: 'Review', href: '#review' },
    { label: 'Use cases', href: '#use-cases' },
    { label: 'Pricing', href: '#pricing' },
  ];
  readonly logos: WallLogo[] = [
    { name: 'Northwind', shape: 'circle', style: 'bold' }, { name: 'Halcyon', shape: 'ring', style: 'serif' },
    { name: 'Copperline', shape: 'bars', style: 'wide' }, { name: 'Quanta', shape: 'diamond', style: 'mono' },
    { name: 'Fieldnote', shape: 'square' }, { name: 'Lumen&Co', shape: 'tri', style: 'serif' },
  ];
  readonly tiers: PricingTier[] = [
    { name: 'Starter', blurb: 'For trying it on real work.', monthly: 0, yearly: 0, cta: 'Start free',
      features: ['100 tasks a month', 'Every connector', 'Approve in Slack or web', 'Community support'] },
    { name: 'Team', blurb: 'For a team that hands off daily.', monthly: 49, yearly: 39, cta: 'Start a trial', featured: true,
      features: ['2,000 tasks a month', 'Shared playbooks', 'Mobile swipe review', 'Audit log', 'Email support'] },
    { name: 'Company', blurb: 'For every team, with controls.', monthly: 399, yearly: 329, cta: 'Talk to us',
      features: ['Unlimited tasks', 'SSO and SCIM', 'Custom approval rules', 'Data residency', 'A named engineer'] },
  ];
  readonly faq: FaqItem[] = [
    { q: 'Can Relay change things without asking?', a: 'No. Reading is automatic; anything that changes a system (a reply, a merge, a ticket) waits for a person to approve it. You can loosen that per action later.' },
    { q: 'What does it have access to?', a: 'Only what you connect, with scopes you choose. Every query and action is in the audit log, with who approved it.' },
    { q: 'Is our data used to train models?', a: 'No. Your data is used to answer your questions and is never used for training.' },
    { q: 'What counts as a task?', a: "One finished request, however many tools it used. Questions it can't finish don't count." },
    { q: 'Which tools does it connect to?', a: 'Over 40 today, including GitHub, Linear, Jira, Slack, Zendesk, Postgres, Snowflake, Datadog and Notion. Anything with an API can be added as a custom tool.' },
  ];
  readonly footer: FooterColumn[] = [
    { title: 'Product', links: ['Features', 'Connectors', 'Security', 'Changelog'] },
    { title: 'Teams', links: ['Support', 'Engineering', 'Growth', 'Operations'] },
    { title: 'Company', links: ['About', 'Careers', 'Blog', 'Contact'] },
  ];
}
