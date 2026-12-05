import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { ProSplitTextComponent } from '../../components/split-text.component';
import { EASE_OUT, PRESS, RISE_FROM, RISE_T, RISE_TO } from '../../shared/motion-presets';

/**
 * Centred launch hero. Announcement pill, a headline that rises letter by
 * letter out of a mask, then the product: a status board whose uptime rows wipe
 * in one after another.
 */
@Component({
  selector: 'pro-hero-reveal',
  imports: [MotionOneDirective, ProSplitTextComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; position: relative; overflow: hidden; }
    .glow { position: absolute; inset: -20% 0 auto; height: 640px; pointer-events: none;
      background: radial-gradient(50% 50% at 50% 30%, color-mix(in srgb, var(--pro-accent) 12%, transparent), transparent 70%); }
    .inner { position: relative; max-width: 1120px; margin: 0 auto; padding: 96px 24px 0; display: flex; flex-direction: column; align-items: center; text-align: center; }
    .pill { display: inline-flex; align-items: center; gap: 10px; padding: 4px 12px 4px 4px; border-radius: 999px; border: 1px solid var(--pro-border);
      background: var(--pro-surface); font-size: 13px; color: var(--pro-muted); }
    .pill b { background: var(--pro-accent); color: var(--pro-accent-fg); font-weight: 600; font-size: 12px; padding: 2px 8px; border-radius: 999px; }
    h1 { margin-top: 28px; font-size: clamp(44px, 8vw, 92px); line-height: 0.98; letter-spacing: -0.045em; font-weight: 600; max-width: 14ch; }
    .sub { margin-top: 24px; max-width: 560px; font-size: 18px; line-height: 1.55; color: var(--pro-muted); }
    .ctas { margin-top: 36px; display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; }
    .btn { display: inline-flex; align-items: center; gap: 8px; height: 46px; padding: 0 22px; border-radius: 999px; font-size: 15px; font-weight: 500; }
    .primary { background: var(--pro-accent); color: var(--pro-accent-fg) !important; }
    .secondary { border: 1px solid var(--pro-border-strong); }
    .secondary:hover { background: var(--pro-surface); }

    .board { margin-top: 72px; width: 100%; max-width: 980px; border-radius: 20px 20px 0 0; border: 1px solid var(--pro-border); border-bottom: 0;
      background: linear-gradient(var(--pro-surface), var(--pro-bg)); padding: 28px 28px 48px; text-align: left; }
    .head { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; padding-bottom: 20px; border-bottom: 1px solid var(--pro-border); }
    .status { display: flex; align-items: center; gap: 10px; font-weight: 500; }
    .dot { position: relative; width: 10px; height: 10px; border-radius: 50%; background: #3ddc84; }
    .ring { position: absolute; inset: 0; border-radius: 50%; background: #3ddc84; }
    .meta { font-size: 13px; color: var(--pro-subtle); font-family: var(--pro-font-mono); }
    .row { display: grid; grid-template-columns: 160px 1fr 64px; align-items: center; gap: 20px; padding: 16px 0; border-bottom: 1px solid color-mix(in srgb, var(--pro-border) 60%, transparent); font-size: 14px; }
    .row:last-child { border-bottom: 0; }
    .name { color: var(--pro-fg); }
    .pct { text-align: right; color: var(--pro-muted); font-family: var(--pro-font-mono); font-size: 13px; }
    .bars { display: flex; gap: 3px; height: 28px; }
    .bars i { flex: 1; border-radius: 2px; background: #3ddc84; opacity: .85; }
    .bars i.warn { background: var(--pro-accent); opacity: 1; }
    .bars i.down { background: #ff5c5c; opacity: 1; }
    @media (max-width: 700px) {
      .row { grid-template-columns: 1fr 56px; }
      .bars { grid-column: 1 / -1; grid-row: 2; }
      .board { padding: 20px 16px 32px; }
    }
  `],
  template: `
    <div class="glow" aria-hidden="true"></div>
    <div class="inner">
      <a class="pill" href="#" motionone [initial]="rise" [animate]="risen" [transition]="riseT">
        <b>New</b> Scheduled maintenance windows <span aria-hidden="true">→</span>
      </a>
      <h1><pro-split-text [text]="headline()" by="chars" [stagger]="0.025" [delay]="0.15" /></h1>
      <p class="sub" motionone [initial]="rise" [animate]="risen" [transition]="{ duration: 0.8, ease: ease, delay: 0.5 }">{{ sub() }}</p>
      <div class="ctas" motionone [initial]="rise" [animate]="risen" [transition]="{ duration: 0.8, ease: ease, delay: 0.6 }">
        <a class="btn primary" href="#" motionone [whileHover]="{ scale: 1.03 }" [whileTap]="{ scale: 0.97 }" [transition]="press">Start free</a>
        <a class="btn secondary" href="#" motionone [whileTap]="{ scale: 0.97 }" [transition]="press">See a live page</a>
      </div>

      <div class="board" motionone [initial]="{ opacity: 0, y: 40 }" [animate]="{ opacity: 1, y: 0 }"
        [transition]="{ duration: 1, ease: ease, delay: 0.75 }" aria-label="Example status page" role="img">
        <div class="head">
          <span class="status">
            <span class="dot"><span class="ring" motionone [initial]="{ scale: 1, opacity: 0.6 }"
              [animate]="{ scale: 2.6, opacity: 0 }" [transition]="{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }"></span></span>
            All systems operational
          </span>
          <span class="meta">last 60 days</span>
        </div>
        @for (s of services; track s.name; let i = $index) {
          <div class="row">
            <span class="name">{{ s.name }}</span>
            <span class="bars" motionone [initial]="{ clipPath: 'inset(0 100% 0 0)' }" [animate]="{ clipPath: 'inset(0 0% 0 0)' }"
              [transition]="{ duration: 1.1, ease: ease, delay: 0.35 + i * 0.12 }">
              @for (b of s.bars; track $index) { <i [class.warn]="b === 1" [class.down]="b === 2"></i> }
            </span>
            <span class="pct">{{ s.uptime }}</span>
          </div>
        }
      </div>
    </div>
  `,
})
export class ProHeroRevealComponent {
  readonly headline = input('Status pages people actually trust');
  readonly sub = input('Tell customers what broke, what you are doing about it, and when it is fixed. Beacon keeps them posted while you keep shipping.');

  readonly Infinity = Infinity;
  readonly rise = RISE_FROM;
  readonly risen = RISE_TO;
  readonly riseT = RISE_T;
  readonly press = PRESS;
  readonly ease = EASE_OUT;

  /** 0 = up, 1 = degraded, 2 = outage. Deterministic so SSR and browser agree. */
  readonly services = [
    { name: 'API', uptime: '99.99%', bars: this.pattern(60, [41]) },
    { name: 'Dashboard', uptime: '99.97%', bars: this.pattern(60, [17, 18], [52]) },
    { name: 'Webhooks', uptime: '100%', bars: this.pattern(60, []) },
    { name: 'Email delivery', uptime: '99.95%', bars: this.pattern(60, [8, 33]) },
  ];

  private pattern(n: number, warn: number[], down: number[] = []) {
    return Array.from({ length: n }, (_, i) => (down.includes(i) ? 2 : warn.includes(i) ? 1 : 0));
  }
}
