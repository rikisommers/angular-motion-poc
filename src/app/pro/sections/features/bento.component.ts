import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionOneDirective, MotionTiltDirective } from 'ngx-motion';
import { ProNumberTickerComponent } from '../../components/number-ticker.component';
import { ProScrambleTextComponent } from '../../components/scramble-text.component';
import { ProMarqueeComponent } from '../../components/marquee.component';
import { EASE_OUT } from '../../shared/motion-presets';
import {
  ProAvatarComponent, ProCardComponent, ProRevealDirective, ProRevealGroupDirective, ProSectionComponent, ProSectionHeaderComponent,
  ProStatusDotComponent,
} from '../../ui';

/**
 * Six-cell feature bento. Cells rise in as the grid scrolls into view, each
 * with a small live illustration: response bars, a ticking number, stacking
 * avatars, a domain that decodes, an event log, a marquee of integrations.
 */
@Component({
  selector: 'pro-bento',
  imports: [
    MotionOneDirective, MotionTiltDirective, ProNumberTickerComponent, ProScrambleTextComponent, ProMarqueeComponent, ProAvatarComponent, ProCardComponent,
    ProRevealDirective, ProRevealGroupDirective, ProSectionComponent, ProSectionHeaderComponent, ProStatusDotComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .grid { margin-top: 48px; display: grid; grid-template-columns: repeat(6, 1fr); gap: 16px; }
    .cell { grid-column: span 2; display: flex; flex-direction: column; min-height: 280px; overflow: hidden; }
    .wide { grid-column: span 4; }
    .full { grid-column: span 6; min-height: 0; }
    .art { flex: 1; display: flex; align-items: center; justify-content: center; min-height: 140px; }
    .full .art { min-height: 96px; margin: 0 -24px; }
    h3 { font-size: 17px; font-weight: 600; letter-spacing: -0.01em; }
    .cell p { margin-top: 6px; font-size: 14px; line-height: 1.5; color: var(--pro-muted); max-width: 40ch; }
    .bars { display: flex; align-items: flex-end; gap: 6px; height: 120px; width: 100%; }
    .bars i { flex: 1; height: 100%; border-radius: 4px 4px 1px 1px; background: var(--pro-border-strong); transform-origin: bottom; }
    .bars i.now { background: var(--pro-accent); }
    .big { font-size: 64px; font-weight: 600; letter-spacing: -0.05em; text-align: center; }
    .big small { display: block; font-size: 13px; letter-spacing: 0; font-weight: 400; color: var(--pro-subtle); }
    .faces { display: flex; }
    .faces pro-avatar { margin-left: -12px; border: 3px solid var(--pro-surface); color: var(--pro-accent-fg); }
    .faces pro-avatar:first-child { margin-left: 0; }
    .domain { font-family: var(--pro-font-mono); font-size: 18px; padding: 12px 16px; border-radius: 10px; border: 1px solid var(--pro-border); background: var(--pro-bg); }
    .chip { display: inline-flex; align-items: center; height: 40px; padding: 0 16px; border-radius: 999px; border: 1px solid var(--pro-border); background: var(--pro-bg);
      font-size: 14px; color: var(--pro-muted); white-space: nowrap; }
    .log { width: 100%; display: flex; flex-direction: column; gap: 8px; }
    .log div { display: flex; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 10px; background: var(--pro-bg); border: 1px solid var(--pro-border); font-size: 13px; }
    .log span { color: var(--pro-subtle); margin-left: auto; font-family: var(--pro-font-mono); font-size: 12px; }
    @media (max-width: 900px) { .cell, .wide, .full { grid-column: span 6; } }
  `],
  template: `
    <section proSection id="features">
      <pro-section-header [eyebrow]="eyebrow()" [title]="title()" />

      <div class="grid" proRevealGroup>
        <div proCard interactive [motionTilt]="4" [tiltScale]="1" class="pro-glare cell wide" proReveal [initial]="cellFrom">
          <div class="art">
            <div class="bars" aria-hidden="true">
              @for (h of history; track $index; let last = $last) {
                <i [class.now]="last" motionone [initial]="{ scaleY: 0.05 }" [animate]="{ scaleY: h }" [transition]="{ duration: 0.9, ease: ease, delay: 0.3 + $index * 0.03 }"></i>
              }
            </div>
          </div>
          <h3>Response times, in public</h3>
          <p>Every check is charted on your page, so customers can see a slowdown is real before they open a ticket.</p>
        </div>

        <div proCard interactive [motionTilt]="4" [tiltScale]="1" class="pro-glare cell" proReveal [initial]="cellFrom">
          <div class="art"><div class="big"><pro-number-ticker [value]="99.99" [decimals]="2" suffix="%" /><small>uptime SLA, tracked for you</small></div></div>
          <h3>SLA reports</h3>
          <p>Monthly uptime per component, ready to send.</p>
        </div>

        <div proCard interactive [motionTilt]="4" [tiltScale]="1" class="pro-glare cell" proReveal [initial]="cellFrom">
          <div class="art">
            <div class="faces" aria-hidden="true">
              @for (f of faces; track f.name; let i = $index) {
                <pro-avatar [name]="f.name" [color]="f.color" [size]="48" motionone [initial]="{ opacity: 0, x: -16, scale: 0.8 }" [animate]="{ opacity: 1, x: 0, scale: 1 }"
                  [transition]="{ type: 'spring', stiffness: 300, damping: 20, delay: 0.4 + i * 0.08 }" />
              }
            </div>
          </div>
          <h3>Subscribers</h3>
          <p>Email, SMS, Slack, Teams, webhooks and RSS. People choose which components they follow.</p>
        </div>

        <div proCard interactive [motionTilt]="4" [tiltScale]="1" class="pro-glare cell" proReveal [initial]="cellFrom">
          <div class="art"><span class="domain"><pro-scramble-text text="status.acme.dev" trigger="hover" [duration]="700" /></span></div>
          <h3>Your domain</h3>
          <p>Custom domain and TLS in a minute. Hover the address.</p>
        </div>

        <div proCard interactive [motionTilt]="4" [tiltScale]="1" class="pro-glare cell" proReveal [initial]="cellFrom">
          <div class="art">
            <div class="log" motionone [initial]="{}" [animate]="{}" [transition]="{ staggerChildren: 0.2, delayChildren: 0.5 }">
              @for (e of events; track e.t) {
                <div motionone [initial]="{ opacity: 0, y: 8 }" [animate]="{ opacity: 1, y: 0 }" [transition]="{ duration: 0.4 }">
                  <pro-status-dot [tone]="e.tone" [pulse]="false" [size]="8" />{{ e.t }}<span>{{ e.when }}</span>
                </div>
              }
            </div>
          </div>
          <h3>Automatic incidents</h3>
          <p>A failing check opens an incident. A passing one proposes the fix message.</p>
        </div>

        <div proCard interactive [motionTilt]="4" [tiltScale]="1" class="pro-glare cell full" proReveal [initial]="cellFrom">
          <div class="art">
            <pro-marquee [items]="integrations" [duration]="24" style="width: 100%">
              <ng-template let-name><span class="chip">{{ name }}</span></ng-template>
            </pro-marquee>
          </div>
          <h3>Plays well with your stack</h3>
          <p>Thirty integrations, and an API for the rest.</p>
        </div>
      </div>
    </section>
  `,
})
export class ProBentoComponent {
  readonly eyebrow = input('Product');
  readonly title = input("Everything an incident needs, nothing it doesn't.");
  readonly ease = EASE_OUT;
  readonly cellFrom = { opacity: 0, y: 24 };

  /** Response-time history, 0..1. Fixed so the server and browser match. */
  readonly history = [0.42, 0.38, 0.45, 0.4, 0.36, 0.5, 0.44, 0.39, 0.41, 0.9, 0.62, 0.43, 0.37, 0.4, 0.35, 0.38, 0.42, 0.36, 0.39, 0.34, 0.37, 0.4, 0.33, 0.55];
  readonly faces = [
    { name: 'Ana Kim', color: '#fff312' }, { name: 'Mo Jones', color: '#e4e4e7' }, { name: 'Rui Silva', color: '#a1a1aa' },
    { name: 'Tia Ngata', color: '#fde047' }, { name: '+8', color: '#d4d4d8' },
  ];
  readonly events: { t: string; when: string; tone: 'danger' | 'accent' | 'success' }[] = [
    { t: 'Checkout API timing out', when: '02:14', tone: 'danger' },
    { t: 'Incident opened', when: '02:14', tone: 'accent' },
    { t: 'Check passing again', when: '02:31', tone: 'success' },
  ];
  readonly integrations = ['Slack', 'PagerDuty', 'Datadog', 'GitHub', 'Opsgenie', 'Teams', 'Grafana', 'Webhooks', 'Linear', 'Sentry'];
}
