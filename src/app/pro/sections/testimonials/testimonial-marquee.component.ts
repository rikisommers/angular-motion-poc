import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ProMarqueeComponent } from '../../components/marquee.component';
import { ProAvatarComponent, ProCardComponent, ProSectionComponent, ProSectionHeaderComponent } from '../../ui';

export interface Testimonial { quote: string; name: string; role: string }

/**
 * Two rows of quotes drifting in opposite directions. Hover a row to pause it
 * and read. The people and companies are placeholders.
 */
@Component({
  selector: 'pro-testimonial-marquee',
  imports: [ProMarqueeComponent, ProAvatarComponent, ProCardComponent, ProSectionComponent, ProSectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .rows { margin-top: 48px; display: grid; gap: 16px; }
    figure { margin: 0; width: 360px; display: flex; flex-direction: column; gap: 20px; white-space: normal; }
    blockquote { margin: 0; font-size: 15px; line-height: 1.6; color: var(--pro-fg); }
    figcaption { display: flex; align-items: center; gap: 12px; font-size: 14px; }
    .role { color: var(--pro-subtle); font-size: 13px; }
  `],
  template: `
    <section proSection width="full" id="customers">
      <pro-section-header [title]="heading()" align="center" />
      <div class="rows">
        @for (row of rows(); track $index; let odd = $odd) {
          <pro-marquee [items]="row" [duration]="odd ? 70 : 60" [reverse]="odd">
            <ng-template let-t>
              <figure proCard><blockquote>“{{ t.quote }}”</blockquote>
                <figcaption><pro-avatar [name]="t.name" /><span>{{ t.name }}<br><span class="role">{{ t.role }}</span></span></figcaption>
              </figure>
            </ng-template>
          </pro-marquee>
        }
      </div>
    </section>
  `,
})
export class ProTestimonialMarqueeComponent {
  readonly heading = input('Teams stopped answering “is it down?”');
  readonly items = input<Testimonial[]>([
    { quote: 'Support tickets during incidents dropped by more than half. People just check the page.', name: 'Maya Okafor', role: 'Head of Support, Quarry' },
    { quote: 'We posted our first update four minutes after the alert. It used to take us half an hour to agree on wording.', name: 'Tom Lindqvist', role: 'SRE Lead, Vesper' },
    { quote: 'The Slack integration is the whole product for us. Update once, everyone hears it.', name: 'Priya Raman', role: 'CTO, oxbow.io' },
    { quote: 'Our enterprise customers asked for a status page in every security review. Now we send a link.', name: 'Daniel Cho', role: 'VP Engineering, Fernway' },
    { quote: 'Setup took one afternoon, including the custom domain.', name: 'Aroha Ngata', role: 'Founder, kiln' },
    { quote: 'Automatic incidents caught an outage at 3am before anyone was paged.', name: 'Lucas Ferreira', role: 'Platform Engineer, Lodestar' },
  ]);
  readonly rows = computed(() => [0, 1].map(r => this.items().filter((_, i) => i % 2 === r)));
}
