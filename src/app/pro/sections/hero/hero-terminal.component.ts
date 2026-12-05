import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { ProGradientTextComponent } from '../../components/gradient-text.component';
import { ProTypewriterComponent } from '../../components/typewriter.component';
import { EASE_OUT, NONE, PRESS, RISE_FROM, RISE_T, RISE_TO } from '../../shared/motion-presets';

/**
 * Developer hero. The command types itself into a terminal, then the output
 * prints line by line. The key phrase in the headline carries a moving
 * highlight.
 */
@Component({
  selector: 'pro-hero-terminal',
  imports: [MotionOneDirective, ProGradientTextComponent, ProTypewriterComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .inner { max-width: 880px; margin: 0 auto; padding: 112px 24px 96px; text-align: center; }
    h1 { font-size: clamp(40px, 6.4vw, 76px); line-height: 1.02; letter-spacing: -0.04em; font-weight: 600; }
    .sub { margin: 22px auto 0; max-width: 520px; font-size: 18px; line-height: 1.55; color: var(--pro-muted); }
    .term { margin: 48px auto 0; max-width: 640px; text-align: left; border-radius: 14px; border: 1px solid var(--pro-border); background: #0d0d0d;
      box-shadow: 0 40px 80px -40px rgba(0,0,0,.9); overflow: hidden; }
    .chrome { display: flex; gap: 6px; padding: 12px 14px; border-bottom: 1px solid var(--pro-border); }
    .chrome i { width: 10px; height: 10px; border-radius: 50%; background: #2a2a2a; }
    .chrome span { margin-left: auto; margin-right: auto; font-size: 12px; color: var(--pro-subtle); font-family: var(--pro-font-mono); transform: translateX(-24px); }
    pre { margin: 0; padding: 20px 20px 24px; font-family: var(--pro-font-mono); font-size: 14px; line-height: 1.8; color: var(--pro-muted); white-space: pre-wrap; min-height: 220px; }
    .p { color: var(--pro-subtle); }
    .cmd { color: var(--pro-fg); }
    .ok { color: #3ddc84; }
    .hl { color: var(--pro-accent); }
    .line { display: block; }
    .ctas { margin-top: 36px; display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
    .btn { display: inline-flex; align-items: center; height: 46px; padding: 0 22px; border-radius: 999px; font-size: 15px; font-weight: 500; }
    .primary { background: var(--pro-fg); color: var(--pro-bg) !important; }
    .secondary { border: 1px solid var(--pro-border-strong); font-family: var(--pro-font-mono); font-size: 14px; }
  `],
  template: `
    <div class="inner" motionone [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.1 }">
      <h1 motionone [initial]="rise" [animate]="risen" [transition]="riseT">
        One command to a<br><pro-gradient-text>public status page</pro-gradient-text>
      </h1>
      <p class="sub" motionone [initial]="rise" [animate]="risen" [transition]="riseT">
        Point Beacon at your health checks. It builds the page, watches the endpoints and posts incidents for you.
      </p>
      <div class="term" motionone [initial]="{ opacity: 0, y: 24, scale: 0.98 }" [animate]="{ opacity: 1, y: 0, scale: 1 }" [transition]="riseT">
        <div class="chrome" aria-hidden="true"><i></i><i></i><i></i><span>~/acme</span></div>
        <pre><span class="line"><span class="p">$ </span><span class="cmd"><pro-typewriter [words]="[command()]" [loop]="false" [speed]="45" /></span></span><span
          motionone [initial]="none" [animate]="none" [transition]="{ staggerChildren: 0.28, delayChildren: 1.6 }">@for (l of output; track $index) {<span class="line" motionone
            [initial]="{ opacity: 0, x: -6 }" [animate]="{ opacity: 1, x: 0 }" [transition]="{ duration: 0.3 }"><span [class]="l.cls">{{ l.mark }}</span> {{ l.text }}</span>}</span></pre>
      </div>
      <div class="ctas" motionone [initial]="rise" [animate]="risen" [transition]="riseT">
        <a class="btn primary" href="#" motionone [whileHover]="{ scale: 1.03 }" [whileTap]="{ scale: 0.97 }" [transition]="press">Read the quickstart</a>
        <a class="btn secondary" href="#">npm i -g beacon</a>
      </div>
    </div>
  `,
})
export class ProHeroTerminalComponent {
  readonly command = input('npx beacon init');

  readonly none = NONE;
  readonly rise = RISE_FROM;
  readonly risen = RISE_TO;
  readonly riseT = RISE_T;
  readonly press = PRESS;
  readonly ease = EASE_OUT;

  readonly output = [
    { mark: '✓', cls: 'ok', text: 'Found 4 health checks in beacon.config.ts' },
    { mark: '✓', cls: 'ok', text: 'Created page acme.beacon.page' },
    { mark: '✓', cls: 'ok', text: 'Connected #incidents in Slack' },
    { mark: '→', cls: 'hl', text: 'Live at https://status.acme.dev' },
  ];
}
