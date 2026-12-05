import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { ProMarqueeComponent } from '../../components/marquee.component';
import { NONE, RISE_FROM, RISE_T, RISE_TO } from '../../shared/motion-presets';

export interface Testimonial { quote: string; name: string; role: string }

/**
 * Two rows of quotes drifting in opposite directions. Hover a row to pause it
 * and read. The people and companies are placeholders.
 */
@Component({
  selector: 'pro-testimonial-marquee',
  imports: [MotionOneDirective, ProMarqueeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .inner { padding: 96px 0; }
    .top { max-width: 1120px; margin: 0 auto; padding: 0 24px; text-align: center; }
    h2 { font-size: clamp(32px, 4.6vw, 52px); line-height: 1.05; letter-spacing: -0.035em; font-weight: 600; }
    .rows { margin-top: 48px; display: grid; gap: 16px; }
    figure { margin: 0; width: 360px; padding: 24px; border-radius: var(--pro-radius); border: 1px solid var(--pro-border); background: var(--pro-surface);
      display: flex; flex-direction: column; gap: 20px; white-space: normal; }
    blockquote { margin: 0; font-size: 15px; line-height: 1.6; color: var(--pro-fg); }
    figcaption { display: flex; align-items: center; gap: 12px; font-size: 14px; }
    .av { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; font-weight: 600; font-size: 13px; background: var(--pro-border-strong); }
    .role { color: var(--pro-subtle); font-size: 13px; }
  `],
  template: `
    <div class="inner" id="customers">
      <div class="top" motionone runInView="once" [initial]="rise" [animate]="risen" [transition]="riseT">
        <h2>{{ heading() }}</h2>
      </div>
      <div class="rows">
        <pro-marquee [items]="rowA()" [duration]="60">
          <ng-template let-t>
            <figure><blockquote>“{{ t.quote }}”</blockquote>
              <figcaption><span class="av" aria-hidden="true">{{ initials(t.name) }}</span><span>{{ t.name }}<br><span class="role">{{ t.role }}</span></span></figcaption>
            </figure>
          </ng-template>
        </pro-marquee>
        <pro-marquee [items]="rowB()" [duration]="70" [reverse]="true">
          <ng-template let-t>
            <figure><blockquote>“{{ t.quote }}”</blockquote>
              <figcaption><span class="av" aria-hidden="true">{{ initials(t.name) }}</span><span>{{ t.name }}<br><span class="role">{{ t.role }}</span></span></figcaption>
            </figure>
          </ng-template>
        </pro-marquee>
      </div>
    </div>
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

  readonly rowA = computed(() => this.items().filter((_, i) => i % 2 === 0));
  readonly rowB = computed(() => this.items().filter((_, i) => i % 2 === 1));
  readonly rise = RISE_FROM;
  readonly risen = RISE_TO;
  readonly riseT = RISE_T;
  readonly none = NONE;

  initials(name: string) {
    return name.split(' ').map(p => p[0]).join('').slice(0, 2);
  }
}
