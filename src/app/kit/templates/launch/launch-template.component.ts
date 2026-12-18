import { ChangeDetectionStrategy, Component } from '@angular/core';
import { KitPageDirective } from '../../shared/kit-page';
import { KitNavLaunchComponent } from '../../sections/navbar/nav-launch.component';
import { KitHeroRevealComponent } from '../../sections/hero/hero-reveal.component';
import { KitLogoWallComponent } from '../../sections/logos/logo-wall.component';
import { KitBentoComponent } from '../../sections/features/bento.component';
import { KitPricingTiersComponent } from '../../sections/pricing/pricing-tiers.component';
import { KitTestimonialMarqueeComponent } from '../../sections/testimonials/testimonial-marquee.component';
import { KitFaqComponent } from '../../sections/faq/faq.component';
import { KitCtaPanelComponent } from '../../sections/cta/cta-panel.component';
import { KitFooterColumnsComponent } from '../../sections/footer/footer-columns.component';

/**
 * "Launch": a complete SaaS landing page assembled from the sections, for
 * Beacon, a fictional status-page product.
 */
@Component({
  selector: 'kit-launch-template',
  imports: [
    KitPageDirective, KitNavLaunchComponent, KitHeroRevealComponent, KitLogoWallComponent, KitBentoComponent,
    KitPricingTiersComponent, KitTestimonialMarqueeComponent, KitFaqComponent, KitCtaPanelComponent, KitFooterColumnsComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './launch-template.component.scss',
  templateUrl: './launch-template.component.html',
})
export class LaunchTemplateComponent {}
