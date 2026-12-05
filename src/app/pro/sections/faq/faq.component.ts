import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import {
  ProAccordionComponent, ProAccordionItemComponent, ProRevealDirective, ProRevealGroupDirective, ProSectionComponent,
  ProSectionHeaderComponent,
} from '../../ui';

export interface FaqItem { q: string; a: string }

/** FAQ: heading on the left, an accordion on the right that rises in row by row. */
@Component({
  selector: 'pro-faq',
  imports: [ProAccordionComponent, ProAccordionItemComponent, ProRevealDirective, ProRevealGroupDirective, ProSectionComponent, ProSectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .cols { display: grid; grid-template-columns: 0.8fr 1.2fr; gap: 64px; }
    .contact { font-size: 15px; color: var(--pro-muted); }
    .contact a { color: var(--pro-fg); text-decoration: underline; text-underline-offset: 3px; }
    @media (max-width: 860px) { .cols { grid-template-columns: 1fr; gap: 32px; } }
  `],
  template: `
    <section proSection id="faq">
      <div class="cols">
        <pro-section-header [title]="heading()">
          <p class="contact">Something else? <a href="#">Ask the team</a>, we answer within a day.</p>
        </pro-section-header>
        <pro-accordion proRevealGroup [transition]="{ staggerChildren: 0.06 }">
          @for (item of items(); track item.q) {
            <pro-accordion-item [title]="item.q" proReveal [initial]="{ opacity: 0, y: 12 }">{{ item.a }}</pro-accordion-item>
          }
        </pro-accordion>
      </div>
    </section>
  `,
})
export class ProFaqComponent {
  readonly heading = input('Questions, answered');
  readonly items = input<FaqItem[]>([
    { q: 'Can I host the status page on my own domain?', a: 'Yes. Point a CNAME at Beacon and we issue and renew the certificate. It usually takes about a minute.' },
    { q: 'What happens if Beacon itself goes down?', a: 'Pages are served from a separate network from our API and dashboard, and cached at the edge. Your page stays up even while we fix ours.' },
    { q: 'Do subscribers need an account?', a: 'No. They confirm their email once and can unsubscribe from any message. You can also make a page private to signed-in customers.' },
    { q: 'Can incidents open automatically?', a: 'Connect a monitor and Beacon opens an incident when a check fails, then suggests a resolution message when it recovers. You approve before anything is posted.' },
    { q: 'Is there an API?', a: 'Everything in the dashboard is in the REST API, plus webhooks for every incident update.' },
  ]);
}
