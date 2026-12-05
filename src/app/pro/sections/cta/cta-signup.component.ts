import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { MotionIfDirective, MotionOneDirective } from 'ngx-motion';
import { NONE, PRESS, RISE_FROM, RISE_T, RISE_TO } from '../../shared/motion-presets';

/**
 * Newsletter / waitlist CTA on a dark panel with a dot grid. Submitting swaps
 * the form for a confirmation using an exit-then-enter presence animation.
 */
@Component({
  selector: 'pro-cta-signup',
  imports: [MotionOneDirective, MotionIfDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .inner { max-width: 1120px; margin: 0 auto; padding: 64px 24px; }
    .panel { position: relative; overflow: hidden; border-radius: 24px; border: 1px solid var(--pro-border); background: var(--pro-surface); padding: 72px 32px; text-align: center; }
    .dots { position: absolute; inset: 0; pointer-events: none;
      background-image: radial-gradient(color-mix(in srgb, var(--pro-fg) 14%, transparent) 1px, transparent 1.2px); background-size: 20px 20px;
      -webkit-mask-image: radial-gradient(ellipse 60% 70% at 50% 50%, #000, transparent); mask-image: radial-gradient(ellipse 60% 70% at 50% 50%, #000, transparent); }
    .content { position: relative; }
    h2 { font-size: clamp(30px, 4.4vw, 48px); line-height: 1.05; letter-spacing: -0.035em; font-weight: 600; }
    p { margin: 14px auto 0; max-width: 420px; color: var(--pro-muted); font-size: 16px; line-height: 1.5; }
    .slot { margin: 32px auto 0; max-width: 420px; height: 56px; display: grid; }
    .slot > * { grid-area: 1 / 1; }
    form { display: flex; gap: 8px; padding: 6px; border-radius: 999px; border: 1px solid var(--pro-border-strong); background: var(--pro-bg); }
    input { flex: 1; min-width: 0; background: transparent; border: 0; outline: 0; padding: 0 16px; font-size: 15px; color: var(--pro-fg); }
    input::placeholder { color: var(--pro-subtle); }
    button { height: 42px; padding: 0 20px; border-radius: 999px; border: 0; background: var(--pro-fg); color: var(--pro-bg); font-weight: 600; font-size: 14px; cursor: pointer; }
    .done { display: flex; align-items: center; justify-content: center; gap: 10px; font-weight: 500; }
    .check { width: 28px; height: 28px; border-radius: 50%; background: var(--pro-accent); color: var(--pro-accent-fg); display: grid; place-items: center; }
    .fine { margin-top: 14px; font-size: 13px; color: var(--pro-subtle); }
  `],
  template: `
    <div class="inner">
      <div class="panel">
        <div class="dots" aria-hidden="true"></div>
        <div class="content" motionone runInView="once" [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.08 }">
          <h2 motionone [initial]="rise" [animate]="risen" [transition]="riseT">{{ heading() }}</h2>
          <p motionone [initial]="rise" [animate]="risen" [transition]="riseT">{{ sub() }}</p>
          <div class="slot" motionone [initial]="rise" [animate]="risen" [transition]="riseT" aria-live="polite">
            <div *motionIf="!sent()">
              <form motionone [initial]="{ opacity: 1 }" [animate]="{ opacity: 1, y: 0 }" [exit]="{ opacity: 0, y: -12, transition: { duration: 0.25 } }"
                (submit)="$event.preventDefault(); sent.set(true)">
                <label class="pro-sr" for="pro-cta-email">Email address</label>
                <input id="pro-cta-email" type="email" placeholder="Email address" autocomplete="email" required>
                <button type="submit" motionone [whileTap]="{ scale: 0.96 }" [transition]="press">Join</button>
              </form>
            </div>
            <div *motionIf="sent()">
              <div class="done" motionone [initial]="{ opacity: 0, y: 12 }" [animate]="{ opacity: 1, y: 0 }" [transition]="{ duration: 0.4, delay: 0.2 }">
                <span class="check" motionone [initial]="{ scale: 0 }" [animate]="{ scale: 1 }" [transition]="{ type: 'spring', stiffness: 400, damping: 15, delay: 0.3 }">
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M3 8.5l3 3 7-7" /></svg>
                </span>
                Thanks. Check your inbox to confirm.
              </div>
            </div>
          </div>
          <p class="fine" motionone [initial]="rise" [animate]="risen" [transition]="riseT">One email a month. Unsubscribe in one click.</p>
        </div>
      </div>
    </div>
  `,
})
export class ProCtaSignupComponent {
  readonly heading = input('Field notes on incidents');
  readonly sub = input('A monthly letter on writing status updates people trust, from teams who do it well.');

  readonly sent = signal(false);
  readonly none = NONE;
  readonly rise = RISE_FROM;
  readonly risen = RISE_TO;
  readonly riseT = RISE_T;
  readonly press = PRESS;
}
