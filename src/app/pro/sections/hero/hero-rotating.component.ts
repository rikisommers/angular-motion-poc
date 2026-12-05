import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { ProRotatingWordsComponent } from '../../components/rotating-words.component';
import { ProNumberTickerComponent } from '../../components/number-ticker.component';
import { EASE_OUT } from '../../shared/motion-presets';
import {
  ProBadgeComponent, ProCardComponent, ProEmailCaptureComponent, ProEyebrowComponent, ProRevealDirective, ProRevealGroupDirective,
} from '../../ui';

export interface IncidentUpdate { state: string; when: string; msg: string }

/**
 * Split hero: copy and an email capture on the left, a live incident timeline
 * on the right whose updates post one by one. The headline's last word rotates.
 */
@Component({
  selector: 'pro-hero-rotating',
  imports: [
    MotionOneDirective, ProRotatingWordsComponent, ProNumberTickerComponent, ProBadgeComponent, ProCardComponent,
    ProEmailCaptureComponent, ProEyebrowComponent, ProRevealDirective, ProRevealGroupDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .inner { max-width: 1180px; margin: 0 auto; padding: 112px 24px 96px; display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 64px; align-items: center; }
    h1 { margin-top: 20px; font-size: clamp(40px, 6vw, 72px); line-height: 1.02; letter-spacing: -0.04em; font-weight: 600; }
    h1 .accent { color: var(--pro-accent-ink); }
    .sub { margin: 20px 0 32px; font-size: 18px; line-height: 1.55; color: var(--pro-muted); max-width: 480px; }
    .card-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; font-weight: 500; }
    ol { list-style: none; margin: 20px 0 0; padding: 0; position: relative; }
    ol::before { content: ''; position: absolute; left: 5px; top: 6px; bottom: 6px; width: 1px; background: var(--pro-border); }
    li { position: relative; padding: 0 0 18px 28px; }
    li:last-child { padding-bottom: 0; }
    li i { position: absolute; left: 0; top: 4px; width: 11px; height: 11px; border-radius: 50%; border: 2px solid var(--pro-surface); background: var(--pro-subtle); }
    li.done i { background: var(--pro-success); }
    .state { font-size: 14px; font-weight: 500; }
    .when { font-family: var(--pro-font-mono); font-size: 12px; color: var(--pro-subtle); margin-left: 8px; }
    .msg { margin-top: 4px; font-size: 14px; color: var(--pro-muted); line-height: 1.5; }
    .stats { margin-top: 16px; display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .stats b { display: block; font-size: 32px; font-weight: 600; letter-spacing: -0.03em; }
    .stats span { font-size: 13px; color: var(--pro-subtle); }
    @media (max-width: 900px) { .inner { grid-template-columns: 1fr; padding-top: 72px; } }
  `],
  template: `
    <div class="inner">
      <div proRevealGroup runInView="never" [transition]="{ staggerChildren: 0.1 }">
        <pro-eyebrow proReveal>{{ eyebrow() }}</pro-eyebrow>
        <h1 proReveal>{{ headline() }}<br><span class="accent"><pro-rotating-words [words]="audiences()" /></span></h1>
        <p class="sub" proReveal>{{ sub() }}</p>
        <pro-email-capture proReveal label="Work email" note="Free for one page. No card needed." success="You're on the list. We'll be in touch." />
      </div>

      <div proReveal [initial]="{ opacity: 0, x: 24 }" [animate]="{ opacity: 1, x: 0 }" [transition]="{ duration: 0.9, ease: ease, delay: 0.3 }">
        <div proCard>
          <div class="card-head"><span>{{ incident() }}</span><pro-badge tone="success">Resolved</pro-badge></div>
          <ol motionone [initial]="{}" [animate]="{}" [transition]="{ staggerChildren: 0.45, delayChildren: 0.5 }">
            @for (u of updates(); track u.state; let last = $last) {
              <li [class.done]="last" motionone [initial]="{ opacity: 0, y: 10 }" [animate]="{ opacity: 1, y: 0 }" [transition]="{ duration: 0.5, ease: ease }">
                <i aria-hidden="true"></i>
                <span class="state">{{ u.state }}</span><span class="when">{{ u.when }}</span>
                <p class="msg">{{ u.msg }}</p>
              </li>
            }
          </ol>
        </div>
        <div class="stats">
          <div proCard><b><pro-number-ticker [value]="99.98" [decimals]="2" suffix="%" /></b><span>Uptime, 90 days</span></div>
          <div proCard><b><pro-number-ticker [value]="12480" /></b><span>Subscribers notified</span></div>
        </div>
      </div>
    </div>
  `,
})
export class ProHeroRotatingComponent {
  readonly eyebrow = input('Incident communication');
  readonly headline = input('Status pages for');
  readonly audiences = input(['fast teams', 'API platforms', 'on-call heroes', 'agencies']);
  readonly sub = input('Post an update once. Beacon sends it to your status page, email subscribers, Slack and RSS in the same second.');
  readonly incident = input('Elevated API latency');
  readonly updates = input<IncidentUpdate[]>([
    { state: 'Investigating', when: '14:02', msg: 'Some API requests are slower than usual. We are looking into it.' },
    { state: 'Identified', when: '14:09', msg: 'A database failover left one replica cold. Warming it now.' },
    { state: 'Monitoring', when: '14:21', msg: 'Latency is back to normal. Watching it for the next hour.' },
    { state: 'Resolved', when: '15:20', msg: 'All good. Full write-up to follow.' },
  ]);
  readonly ease = EASE_OUT;
}
