import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { ProRotatingWordsComponent } from '../../components/rotating-words.component';
import { ProNumberTickerComponent } from '../../components/number-ticker.component';
import { EASE_OUT, NONE, PRESS, RISE_FROM, RISE_T, RISE_TO } from '../../shared/motion-presets';

/**
 * Split hero: copy and an email capture on the left, a live incident timeline
 * on the right whose updates post one by one. The headline's last word rotates.
 */
@Component({
  selector: 'pro-hero-rotating',
  imports: [MotionOneDirective, ProRotatingWordsComponent, ProNumberTickerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .inner { max-width: 1180px; margin: 0 auto; padding: 112px 24px 96px; display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 64px; align-items: center; }
    .eyebrow { font-family: var(--pro-font-mono); font-size: 12px; letter-spacing: .16em; text-transform: uppercase; color: var(--pro-subtle); }
    h1 { margin-top: 20px; font-size: clamp(40px, 6vw, 72px); line-height: 1.02; letter-spacing: -0.04em; font-weight: 600; }
    h1 .accent { color: var(--pro-accent); }
    .sub { margin-top: 20px; font-size: 18px; line-height: 1.55; color: var(--pro-muted); max-width: 480px; }
    form { margin-top: 32px; display: flex; gap: 8px; max-width: 440px; padding: 6px; border-radius: 999px; border: 1px solid var(--pro-border); background: var(--pro-surface); }
    form:focus-within { border-color: var(--pro-border-strong); }
    input { flex: 1; min-width: 0; background: transparent; border: 0; outline: 0; padding: 0 14px; font-size: 15px; color: var(--pro-fg); }
    input::placeholder { color: var(--pro-subtle); }
    button { height: 42px; padding: 0 20px; border-radius: 999px; border: 0; background: var(--pro-accent); color: var(--pro-accent-fg); font-weight: 600; font-size: 14px; cursor: pointer; white-space: nowrap; }
    .note { margin-top: 14px; font-size: 13px; color: var(--pro-subtle); min-height: 20px; }
    .note.ok { color: var(--pro-fg); }

    .card { border-radius: var(--pro-radius); border: 1px solid var(--pro-border); background: var(--pro-surface); padding: 24px; }
    .card-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
    .card-title { font-weight: 500; }
    .badge { font-size: 12px; padding: 3px 10px; border-radius: 999px; background: color-mix(in srgb, #3ddc84 16%, transparent); color: #3ddc84; }
    ol { list-style: none; margin: 20px 0 0; padding: 0; position: relative; }
    ol::before { content: ''; position: absolute; left: 5px; top: 6px; bottom: 6px; width: 1px; background: var(--pro-border); }
    li { position: relative; padding: 0 0 18px 28px; }
    li:last-child { padding-bottom: 0; }
    li i { position: absolute; left: 0; top: 4px; width: 11px; height: 11px; border-radius: 50%; border: 2px solid var(--pro-surface); background: var(--pro-subtle); }
    li.done i { background: #3ddc84; }
    .state { font-size: 14px; font-weight: 500; }
    .when { font-family: var(--pro-font-mono); font-size: 12px; color: var(--pro-subtle); margin-left: 8px; }
    .msg { margin-top: 4px; font-size: 14px; color: var(--pro-muted); line-height: 1.5; }
    .stats { margin-top: 16px; display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .stat { border-radius: var(--pro-radius); border: 1px solid var(--pro-border); background: var(--pro-surface); padding: 20px; }
    .stat b { display: block; font-size: 32px; font-weight: 600; letter-spacing: -0.03em; }
    .stat span { font-size: 13px; color: var(--pro-subtle); }
    @media (max-width: 900px) { .inner { grid-template-columns: 1fr; padding-top: 72px; } }
  `],
  template: `
    <div class="inner">
      <div motionone [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.1 }">
        <p class="eyebrow" motionone [initial]="rise" [animate]="risen" [transition]="riseT">Incident communication</p>
        <h1 motionone [initial]="rise" [animate]="risen" [transition]="riseT">
          Status pages for<br><span class="accent"><pro-rotating-words [words]="audiences()" /></span>
        </h1>
        <p class="sub" motionone [initial]="rise" [animate]="risen" [transition]="riseT">
          Post an update once. Beacon sends it to your status page, email subscribers, Slack and RSS in the same second.
        </p>
        <div motionone [initial]="rise" [animate]="risen" [transition]="riseT">
          <form (submit)="$event.preventDefault(); submitted.set(true)">
            <label class="pro-sr" for="pro-hero-email">Work email</label>
            <input id="pro-hero-email" type="email" placeholder="you@company.com" autocomplete="email" required>
            <button type="submit" motionone [whileHover]="{ scale: 1.03 }" [whileTap]="{ scale: 0.96 }" [transition]="press">Get early access</button>
          </form>
          <p class="note" [class.ok]="submitted()" aria-live="polite">
            @if (submitted()) { You're on the list. We'll be in touch. } @else { Free for one page. No card needed. }
          </p>
        </div>
      </div>

      <div motionone [initial]="{ opacity: 0, x: 24 }" [animate]="{ opacity: 1, x: 0 }" [transition]="{ duration: 0.9, ease: ease, delay: 0.3 }">
        <div class="card">
          <div class="card-head">
            <span class="card-title">Elevated API latency</span>
            <span class="badge">Resolved</span>
          </div>
          <ol motionone [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.45, delayChildren: 0.5 }">
            @for (u of updates; track u.state) {
              <li [class.done]="u.state === 'Resolved'" motionone [initial]="{ opacity: 0, y: 10 }" [animate]="{ opacity: 1, y: 0 }" [transition]="{ duration: 0.5, ease: ease }">
                <i aria-hidden="true"></i>
                <span class="state">{{ u.state }}</span><span class="when">{{ u.when }}</span>
                <p class="msg">{{ u.msg }}</p>
              </li>
            }
          </ol>
        </div>
        <div class="stats">
          <div class="stat"><b><pro-number-ticker [value]="99.98" [decimals]="2" suffix="%" /></b><span>Uptime, 90 days</span></div>
          <div class="stat"><b><pro-number-ticker [value]="12480" /></b><span>Subscribers notified</span></div>
        </div>
      </div>
    </div>
  `,
})
export class ProHeroRotatingComponent {
  readonly audiences = input(['fast teams', 'API platforms', 'on-call heroes', 'agencies']);

  readonly submitted = signal(false);
  readonly none = NONE;
  readonly rise = RISE_FROM;
  readonly risen = RISE_TO;
  readonly riseT = RISE_T;
  readonly press = PRESS;
  readonly ease = EASE_OUT;

  readonly updates = [
    { state: 'Investigating', when: '14:02', msg: 'Some API requests are slower than usual. We are looking into it.' },
    { state: 'Identified', when: '14:09', msg: 'A database failover left one replica cold. Warming it now.' },
    { state: 'Monitoring', when: '14:21', msg: 'Latency is back to normal. Watching it for the next hour.' },
    { state: 'Resolved', when: '15:20', msg: 'All good. Full write-up to follow.' },
  ];
}
