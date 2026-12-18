import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MotionOneDirective } from '@hilux/ngx-motion';
import { KitBrandComponent, KitRevealGroupDirective, KitStatusDotComponent } from '../../ui';

export interface FooterColumn { title: string; links: string[] }

/**
 * Link columns over an oversized wordmark that rises letter by letter from the
 * bottom edge when the footer scrolls into view.
 */
@Component({
  selector: 'kit-footer-columns',
  imports: [MotionOneDirective, KitBrandComponent, KitRevealGroupDirective, KitStatusDotComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './footer-columns.component.scss',
  templateUrl: './footer-columns.component.html',
})
export class KitFooterColumnsComponent {
  readonly brand = input('Beacon');
  readonly tagline = input('Status pages and incident updates for teams that ship every day.');
  readonly columns = input<FooterColumn[]>([
    { title: 'Product', links: ['Status pages', 'Monitoring', 'Subscribers', 'Integrations'] },
    { title: 'Resources', links: ['Docs', 'API', 'Changelog', 'Guides'] },
    { title: 'Company', links: ['About', 'Customers', 'Careers', 'Contact'] },
    { title: 'Legal', links: ['Privacy', 'Terms', 'Security', 'DPA'] },
  ]);
  readonly letters = computed(() => this.brand().toLowerCase().split(''));
}
