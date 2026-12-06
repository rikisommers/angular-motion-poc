import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ProPageDirective } from '../../shared/pro-page';
import { NavLink, ProNavLaunchComponent } from '../../sections/navbar/nav-launch.component';
import { ProHeroAgentComponent } from '../../sections/hero/hero-agent.component';
import { ProLogoWallComponent, WallLogo } from '../../sections/logos/logo-wall.component';
import { ProTiltFeaturesComponent } from '../../sections/features/tilt-features.component';
import { ProSwipeReviewComponent } from '../../sections/showcase/swipe-review.component';
import { ProUseCaseCarouselComponent } from '../../sections/showcase/use-case-carousel.component';
import { PricingTier, ProPricingTiersComponent } from '../../sections/pricing/pricing-tiers.component';
import { FaqItem, ProFaqComponent } from '../../sections/faq/faq.component';
import { ProCtaPanelComponent } from '../../sections/cta/cta-panel.component';
import { FooterColumn, ProFooterColumnsComponent } from '../../sections/footer/footer-columns.component';

/**
 * "Agent": landing page for Relay, a fictional AI agent product. Pointer and
 * drag interactions throughout: a light that follows the cursor, magnetic
 * buttons, a live chat demo, tilt cards, a swipe-to-approve stack and a
 * draggable use-case carousel.
 */
@Component({
  selector: 'pro-agent-template',
  imports: [
    ProPageDirective, ProNavLaunchComponent, ProHeroAgentComponent, ProLogoWallComponent, ProTiltFeaturesComponent, ProSwipeReviewComponent,
    ProUseCaseCarouselComponent, ProPricingTiersComponent, ProFaqComponent, ProCtaPanelComponent, ProFooterColumnsComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .page { height: 100vh; overflow-y: auto; overflow-x: hidden; scroll-padding-top: 72px; position: relative; }
    /* Relay's violet accent, for both themes */
    .page[data-pro-theme='dark'] { --pro-accent: #a78bfa; --pro-accent-fg: #12091f; --pro-accent-ink: #c4b5fd; --pro-bg: #09090c; --pro-surface: #121218; --pro-surface-2: #1a1a22; }
    .page[data-pro-theme='light'] { --pro-accent: #7c3aed; --pro-accent-fg: #ffffff; --pro-accent-ink: #6d28d9; }
  `],
  template: `
    <div class="page" proPage="dark" id="top">
      <pro-nav-launch brand="Relay" [links]="links" cta="Start free" [progress]="true" />
      <main>
        <pro-hero-agent />
        <pro-logo-wall label="Trusted by teams who would rather not be paged at 3 a.m." [logos]="logos" />
        <pro-tilt-features />
        <pro-swipe-review />
        <pro-use-case-carousel />
        <pro-pricing-tiers heading="Pay for work done, not seats" subtitle="Every plan includes every connector. Tasks are counted only when Relay finishes one." [tiers]="tiers" />
        <pro-faq [items]="faq" />
        <pro-cta-panel heading="Hand off the busywork this afternoon" sub="Connect two tools, ask a question, review what comes back. Free for 100 tasks a month."
          primaryCta="Start free" secondaryCta="Talk to us" />
      </main>
      <pro-footer-columns brand="Relay" tagline="An AI agent for the work between your tools. You stay in charge of what ships." [columns]="footer" />
    </div>
  `,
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
