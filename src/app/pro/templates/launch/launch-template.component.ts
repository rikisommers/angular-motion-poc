import { ChangeDetectionStrategy, Component, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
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
    RouterLink, ProPageDirective, ProNavLaunchComponent, ProHeroRevealComponent, ProLogoWallComponent, ProBentoComponent,
    ProPricingTiersComponent, ProTestimonialMarqueeComponent, ProFaqComponent, ProCtaPanelComponent, ProFooterColumnsComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .page { height: 100vh; overflow-y: auto; overflow-x: hidden; scroll-padding-top: 72px; }
    .back { position: fixed; left: 16px; bottom: 16px; z-index: 60; display: inline-flex; align-items: center; gap: 8px; height: 36px; padding: 0 14px 0 10px;
      border-radius: 999px; font-size: 13px; background: rgba(20, 20, 20, .85); border: 1px solid #262626; color: #d4d4d8;
      backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); text-decoration: none; }
    .back:hover { color: #fafafa; border-color: #3a3a3a; }
    .back b { font-weight: 600; color: #fff312; }
  `],
  template: `
    <div class="page" proPage>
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
    @if (!inFrame) {
    <a class="back" routerLink="/templates">
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M10 3L5 8l5 5" /></svg>
      <span><b>Pro</b> · Launch template</span>
    </a>
    }
  `,
})
export class LaunchTemplateComponent {
  /** Rendered as a gallery thumbnail: hide the page chrome. */
  readonly inFrame = isPlatformBrowser(inject(PLATFORM_ID)) && window.self !== window.top;
}
