import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { KitMarqueeComponent } from '../../components/marquee.component';
import { KitAvatarComponent, KitCardComponent, KitSectionComponent, KitSectionHeaderComponent } from '../../ui';

export interface Testimonial { quote: string; name: string; role: string }

/**
 * Two rows of quotes drifting in opposite directions. Hover a row to pause it
 * and read. The people and companies are placeholders.
 */
@Component({
  selector: 'kit-testimonial-marquee',
  imports: [KitMarqueeComponent, KitAvatarComponent, KitCardComponent, KitSectionComponent, KitSectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './testimonial-marquee.component.scss',
  templateUrl: './testimonial-marquee.component.html',
})
export class KitTestimonialMarqueeComponent {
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
