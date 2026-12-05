import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { NONE, PRESS, RISE_T } from '../../shared/motion-presets';

export interface FaqItem { q: string; a: string }

/**
 * FAQ accordion. Answers open with a height transition (grid rows 0fr → 1fr,
 * which animates to the content's natural height), their text fades up, and
 * the plus turns into a cross. One open at a time.
 */
@Component({
  selector: 'pro-faq',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .inner { max-width: 1120px; margin: 0 auto; padding: 96px 24px; display: grid; grid-template-columns: 0.8fr 1.2fr; gap: 64px; }
    h2 { font-size: clamp(32px, 4.6vw, 52px); line-height: 1.05; letter-spacing: -0.035em; font-weight: 600; }
    .sub { margin-top: 16px; color: var(--pro-muted); font-size: 16px; line-height: 1.5; }
    .sub a { color: var(--pro-fg); text-decoration: underline; text-underline-offset: 3px; }
    .item { border-bottom: 1px solid var(--pro-border); }
    .item:first-child { border-top: 1px solid var(--pro-border); }
    h3 { font-size: inherit; font-weight: inherit; }
    button { width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 24px; padding: 22px 0; background: transparent; border: 0;
      cursor: pointer; text-align: left; font-size: 17px; font-weight: 500; }
    .icon { position: relative; flex-shrink: 0; width: 28px; height: 28px; border-radius: 50%; border: 1px solid var(--pro-border-strong); display: grid; place-items: center; }
    .icon i { position: absolute; width: 10px; height: 1.5px; background: currentColor; border-radius: 1px; }
    .icon i + i { transform: rotate(90deg); }
    .panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .45s cubic-bezier(.22, 1, .36, 1); }
    .panel.open { grid-template-rows: 1fr; }
    .panel > div { overflow: hidden; }
    .panel p { padding: 0 48px 24px 0; color: var(--pro-muted); font-size: 15px; line-height: 1.65; }
    @media (prefers-reduced-motion: reduce) { .panel { transition: none; } }
    @media (max-width: 860px) { .inner { grid-template-columns: 1fr; gap: 32px; } }
  `],
  template: `
    <div class="inner" id="faq">
      <div>
        <h2>{{ heading() }}</h2>
        <p class="sub">Something else? <a href="#">Ask the team</a>, we answer within a day.</p>
      </div>
      <div motionone runInView="once" [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.06 }">
        @for (item of items(); track item.q; let i = $index) {
          <div class="item" motionone [initial]="{ opacity: 0, y: 12 }" [animate]="{ opacity: 1, y: 0 }" [transition]="riseT">
            <h3>
              <button type="button" [id]="'pro-faq-q' + i" [attr.aria-expanded]="open() === i" [attr.aria-controls]="'pro-faq-a' + i" (click)="toggle(i)">
                {{ item.q }}
                <span class="icon" aria-hidden="true" motionone [initial]="{ rotate: 0 }" [animate]="{ rotate: open() === i ? 135 : 0 }" [transition]="press"><i></i><i></i></span>
              </button>
            </h3>
            <div class="panel" [class.open]="open() === i" [id]="'pro-faq-a' + i" role="region" [attr.aria-labelledby]="'pro-faq-q' + i" [attr.inert]="open() === i ? null : ''">
              <div>
                <p motionone [initial]="{ opacity: 0, y: -6 }" [animate]="open() === i ? shown : hidden" [transition]="{ duration: 0.35, ease: 'easeOut' }">{{ item.a }}</p>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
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

  readonly open = signal<number | null>(0);
  readonly none = NONE;
  readonly riseT = RISE_T;
  readonly press = PRESS;
  readonly shown = { opacity: 1, y: 0 };
  readonly hidden = { opacity: 0, y: -6 };

  toggle(i: number) {
    this.open.set(this.open() === i ? null : i);
  }
}
