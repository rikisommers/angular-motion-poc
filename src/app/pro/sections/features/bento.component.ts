import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { ProNumberTickerComponent } from '../../components/number-ticker.component';
import { ProScrambleTextComponent } from '../../components/scramble-text.component';
import { ProMarqueeComponent } from '../../components/marquee.component';
import { EASE_OUT, NONE, RISE_FROM, RISE_T, RISE_TO } from '../../shared/motion-presets';

/**
 * Six-cell feature bento. Cells rise in as the grid scrolls into view, each
 * with a small live illustration: uptime bars wiping in, a ticking number,
 * stacking avatars, a domain that decodes, a marquee of integrations.
 */
@Component({
  selector: 'pro-bento',
  imports: [MotionOneDirective, ProNumberTickerComponent, ProScrambleTextComponent, ProMarqueeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .inner { max-width: 1120px; margin: 0 auto; padding: 96px 24px; }
    .eyebrow { font-family: var(--pro-font-mono); font-size: 12px; letter-spacing: .16em; text-transform: uppercase; color: var(--pro-subtle); }
    h2 { margin-top: 16px; font-size: clamp(32px, 4.6vw, 52px); line-height: 1.05; letter-spacing: -0.035em; font-weight: 600; max-width: 18ch; }
    .grid { margin-top: 48px; display: grid; grid-template-columns: repeat(6, 1fr); gap: 16px; }
    .cell { grid-column: span 2; position: relative; overflow: hidden; display: flex; flex-direction: column; min-height: 280px; padding: 24px;
      border-radius: var(--pro-radius); border: 1px solid var(--pro-border); background: var(--pro-surface); transition: border-color .25s; }
    .cell:hover { border-color: var(--pro-border-strong); }
    .wide { grid-column: span 4; }
    .full { grid-column: span 6; min-height: 0; }
    .full .art { min-height: 96px; }
    .art { flex: 1; display: flex; align-items: center; justify-content: center; min-height: 140px; }
    h3 { font-size: 17px; font-weight: 600; letter-spacing: -0.01em; }
    .cell p { margin-top: 6px; font-size: 14px; line-height: 1.5; color: var(--pro-muted); max-width: 40ch; }

    .bars { display: flex; align-items: flex-end; gap: 6px; height: 120px; width: 100%; }
    .bars i { flex: 1; height: 100%; border-radius: 4px 4px 1px 1px; background: var(--pro-border-strong); transform-origin: bottom; }
    .bars i.now { background: var(--pro-accent); }
    .big { font-size: 64px; font-weight: 600; letter-spacing: -0.05em; }
    .big small { display: block; font-size: 13px; letter-spacing: 0; font-weight: 400; color: var(--pro-subtle); text-align: center; }
    .faces { display: flex; }
    .faces span { width: 48px; height: 48px; border-radius: 50%; margin-left: -12px; border: 3px solid var(--pro-surface); display: grid; place-items: center;
      font-size: 14px; font-weight: 600; color: var(--pro-accent-fg); }
    .faces span:first-child { margin-left: 0; }
    .domain { font-family: var(--pro-font-mono); font-size: 18px; padding: 12px 16px; border-radius: 10px; border: 1px solid var(--pro-border); background: var(--pro-bg); }
    .domain b { color: var(--pro-accent); font-weight: 400; }
    .chip { display: inline-flex; align-items: center; height: 40px; padding: 0 16px; border-radius: 999px; border: 1px solid var(--pro-border); background: var(--pro-bg);
      font-size: 14px; color: var(--pro-muted); white-space: nowrap; }
    .log { width: 100%; display: flex; flex-direction: column; gap: 8px; }
    .log div { display: flex; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 10px; background: var(--pro-bg); border: 1px solid var(--pro-border); font-size: 13px; }
    .log i { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
    .log span { color: var(--pro-subtle); margin-left: auto; font-family: var(--pro-font-mono); font-size: 12px; }
    @media (max-width: 900px) { .cell, .wide, .full { grid-column: span 6; } }
  `],
  template: `
    <div class="inner" id="features">
      <div motionone runInView="once" [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.08 }">
        <p class="eyebrow" motionone [initial]="rise" [animate]="risen" [transition]="riseT">Product</p>
        <h2 motionone [initial]="rise" [animate]="risen" [transition]="riseT">Everything an incident needs, nothing it doesn't.</h2>
      </div>

      <div class="grid" motionone runInView="once" [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.08 }">
        <div class="cell wide" motionone [initial]="cellFrom" [animate]="cellTo" [transition]="riseT">
          <div class="art">
            <div class="bars" aria-hidden="true">
              @for (h of history; track $index; let last = $last) {
                <i [class.now]="last" motionone [initial]="{ scaleY: 0.05 }" [animate]="{ scaleY: h }"
                  [transition]="{ duration: 0.9, ease: ease, delay: 0.3 + $index * 0.03 }"></i>
              }
            </div>
          </div>
          <h3>Response times, in public</h3>
          <p>Every check is charted on your page, so customers can see a slowdown is real before they open a ticket.</p>
        </div>

        <div class="cell" motionone [initial]="cellFrom" [animate]="cellTo" [transition]="riseT">
          <div class="art"><div class="big"><pro-number-ticker [value]="99.99" [decimals]="2" suffix="%" /><small>uptime SLA, tracked for you</small></div></div>
          <h3>SLA reports</h3>
          <p>Monthly uptime per component, ready to send.</p>
        </div>

        <div class="cell" motionone [initial]="cellFrom" [animate]="cellTo" [transition]="riseT">
          <div class="art">
            <div class="faces" aria-hidden="true">
              @for (f of faces; track f.l; let i = $index) {
                <span [style.background]="f.c" motionone [initial]="{ opacity: 0, x: -16, scale: 0.8 }" [animate]="{ opacity: 1, x: 0, scale: 1 }"
                  [transition]="{ type: 'spring', stiffness: 300, damping: 20, delay: 0.4 + i * 0.08 }">{{ f.l }}</span>
              }
            </div>
          </div>
          <h3>Subscribers</h3>
          <p>Email, SMS, Slack, Teams, webhooks and RSS. People choose which components they follow.</p>
        </div>

        <div class="cell" motionone [initial]="cellFrom" [animate]="cellTo" [transition]="riseT">
          <div class="art"><span class="domain"><pro-scramble-text text="status.acme.dev" trigger="hover" [duration]="700" /></span></div>
          <h3>Your domain</h3>
          <p>Custom domain and TLS in a minute. Hover the address.</p>
        </div>

        <div class="cell" motionone [initial]="cellFrom" [animate]="cellTo" [transition]="riseT">
          <div class="art">
            <div class="log" motionone [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.2, delayChildren: 0.5 }">
              @for (e of events; track e.t) {
                <div motionone [initial]="{ opacity: 0, y: 8 }" [animate]="{ opacity: 1, y: 0 }" [transition]="{ duration: 0.4 }">
                  <i [style.background]="e.c" aria-hidden="true"></i>{{ e.t }}<span>{{ e.when }}</span>
                </div>
              }
            </div>
          </div>
          <h3>Automatic incidents</h3>
          <p>A failing check opens an incident. A passing one proposes the fix message.</p>
        </div>

        <div class="cell full" motionone [initial]="cellFrom" [animate]="cellTo" [transition]="riseT">
          <div class="art" style="width: calc(100% + 48px); margin: 0 -24px;">
            <pro-marquee [items]="integrations" [duration]="24" style="width: 100%">
              <ng-template let-name><span class="chip">{{ name }}</span></ng-template>
            </pro-marquee>
          </div>
          <h3>Plays well with your stack</h3>
          <p>Thirty integrations, and an API for the rest.</p>
        </div>
      </div>
    </div>
  `,
})
export class ProBentoComponent {
  readonly none = NONE;
  readonly rise = RISE_FROM;
  readonly risen = RISE_TO;
  readonly riseT = RISE_T;
  readonly ease = EASE_OUT;
  readonly cellFrom = { opacity: 0, y: 24 };
  readonly cellTo = { opacity: 1, y: 0 };

  /** Response-time history, 0..1. Fixed so the server and browser match. */
  readonly history = [0.42, 0.38, 0.45, 0.4, 0.36, 0.5, 0.44, 0.39, 0.41, 0.9, 0.62, 0.43, 0.37, 0.4, 0.35, 0.38, 0.42, 0.36, 0.39, 0.34, 0.37, 0.4, 0.33, 0.55];
  readonly faces = [
    { l: 'AK', c: '#fff312' }, { l: 'MJ', c: '#e4e4e7' }, { l: 'RS', c: '#a1a1aa' }, { l: 'TN', c: '#fde047' }, { l: '+8', c: '#3f3f46' },
  ];
  readonly events = [
    { t: 'Checkout API timing out', when: '02:14', c: '#ff5c5c' },
    { t: 'Incident opened', when: '02:14', c: '#fff312' },
    { t: 'Check passing again', when: '02:31', c: '#3ddc84' },
  ];
  readonly integrations = ['Slack', 'PagerDuty', 'Datadog', 'GitHub', 'Opsgenie', 'Teams', 'Grafana', 'Webhooks', 'Linear', 'Sentry'];
}
