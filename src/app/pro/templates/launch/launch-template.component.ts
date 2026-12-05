import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ProPageDirective } from '../../shared/pro-page';
import { ProNavLaunchComponent } from '../../sections/navbar/nav-launch.component';
import { ProHeroRevealComponent } from '../../sections/hero/hero-reveal.component';
import { ProLogoWallComponent } from '../../sections/logos/logo-wall.component';
import { ProBentoComponent } from '../../sections/features/bento.component';
import { ProPricingTiersComponent } from '../../sections/pricing/pricing-tiers.component';
import { ProTestimonialMarqueeComponent } from '../../sections/testimonials/testimonial-marquee.component';
import { ProFaqComponent } from '../../sections/faq/faq.component';
import { ProCtaPanelComponent } from '../../sections/cta/cta-panel.component';
import { ProFooterColumnsComponent } from '../../sections/footer/footer-columns.component';

/**
 * "Launch": a complete SaaS landing page assembled from Pro sections, for
 * Beacon, a fictional status-page product.
 */
@Component({
  selector: 'pro-launch-template',
  imports: [
    ProPageDirective, ProNavLaunchComponent, ProHeroRevealComponent, ProLogoWallComponent, ProBentoComponent,
    ProPricingTiersComponent, ProTestimonialMarqueeComponent, ProFaqComponent, ProCtaPanelComponent, ProFooterColumnsComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .page { height: 100vh; overflow-y: auto; overflow-x: hidden; scroll-padding-top: 72px; }
  `],
  template: `
    <div class="page" proPage="dark" id="top">
      <pro-nav-launch />
      <main>
        <pro-hero-reveal />
        <pro-logo-wall />
        <pro-bento />
        <pro-pricing-tiers />
        <pro-testimonial-marquee />
        <pro-faq />
        <pro-cta-panel />
      </main>
      <pro-footer-columns />
    </div>
  `,
})
export class LaunchTemplateComponent {}
