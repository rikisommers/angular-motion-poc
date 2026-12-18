import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import {
  KitAccordionComponent, KitAccordionItemComponent, KitRevealDirective, KitRevealGroupDirective, KitSectionComponent,
  KitSectionHeaderComponent,
} from '../../ui';

export interface FaqItem { q: string; a: string }

/** FAQ: heading on the left, an accordion on the right that rises in row by row. */
@Component({
  selector: 'kit-faq',
  imports: [KitAccordionComponent, KitAccordionItemComponent, KitRevealDirective, KitRevealGroupDirective, KitSectionComponent, KitSectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './faq.component.scss',
  templateUrl: './faq.component.html',
})
export class KitFaqComponent {
  readonly heading = input('Questions, answered');
  readonly items = input<FaqItem[]>([
    { q: 'Can I host the status page on my own domain?', a: 'Yes. Point a CNAME at Beacon and we issue and renew the certificate. It usually takes about a minute.' },
    { q: 'What happens if Beacon itself goes down?', a: 'Pages are served from a separate network from our API and dashboard, and cached at the edge. Your page stays up even while we fix ours.' },
    { q: 'Do subscribers need an account?', a: 'No. They confirm their email once and can unsubscribe from any message. You can also make a page private to signed-in customers.' },
    { q: 'Can incidents open automatically?', a: 'Connect a monitor and Beacon opens an incident when a check fails, then suggests a resolution message when it recovers. You approve before anything is posted.' },
    { q: 'Is there an API?', a: 'Everything in the dashboard is in the REST API, plus webhooks for every incident update.' },
  ]);
}
