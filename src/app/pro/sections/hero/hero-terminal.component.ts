import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { ProGradientTextComponent } from '../../components/gradient-text.component';
import { ProTypewriterComponent } from '../../components/typewriter.component';
import { ProButtonComponent, ProRevealDirective, ProRevealGroupDirective } from '../../ui';

export interface TerminalLine { mark: string; tone: 'ok' | 'hl'; text: string }

/**
 * Developer hero. The command types itself into a terminal, then the output
 * prints line by line. The key phrase in the headline carries a moving
 * highlight. The terminal is always dark: it sets data-pro-theme="dark", so
 * it keeps dark tokens inside a light page.
 */
@Component({
  selector: 'pro-hero-terminal',
  imports: [MotionOneDirective, ProGradientTextComponent, ProTypewriterComponent, ProButtonComponent, ProRevealDirective, ProRevealGroupDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .inner { max-width: 880px; margin: 0 auto; padding: 112px 24px 96px; text-align: center; }
    h1 { font-size: clamp(40px, 6.4vw, 76px); line-height: 1.02; letter-spacing: -0.04em; font-weight: 600; }
    .sub { margin: 22px auto 0; max-width: 520px; font-size: 18px; line-height: 1.55; color: var(--pro-muted); }
    .term { margin: 48px auto 0; max-width: 640px; text-align: left; border-radius: 14px; border: 1px solid var(--pro-border); background: var(--pro-bg);
      box-shadow: var(--pro-shadow); overflow: hidden; }
    .chrome { display: flex; gap: 6px; padding: 12px 14px; border-bottom: 1px solid var(--pro-border); }
    .chrome i { width: 10px; height: 10px; border-radius: 50%; background: var(--pro-border-strong); }
    .chrome span { margin: 0 auto; font-size: 12px; color: var(--pro-subtle); font-family: var(--pro-font-mono); transform: translateX(-24px); }
    pre { margin: 0; padding: 20px 20px 24px; font-family: var(--pro-font-mono); font-size: 14px; line-height: 1.8; color: var(--pro-muted); white-space: pre-wrap; min-height: 220px; }
    .p { color: var(--pro-subtle); }
    .cmd { color: var(--pro-fg); }
    .ok { color: var(--pro-success); }
    .hl { color: var(--pro-accent-ink); }
    .line { display: block; }
    .ctas { margin-top: 36px; display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
    .mono { font-family: var(--pro-font-mono); font-size: 14px; }
  `],
  template: `
    <div class="inner" proRevealGroup runInView="never" [transition]="{ staggerChildren: 0.1 }">
      <h1 proReveal>{{ headline() }}<br><pro-gradient-text [highlight]="'var(--pro-accent-ink)'">{{ highlight() }}</pro-gradient-text></h1>
      <p class="sub" proReveal>{{ sub() }}</p>
      <div class="term" data-pro-theme="dark" proReveal [initial]="{ opacity: 0, y: 24, scale: 0.98 }" [animate]="{ opacity: 1, y: 0, scale: 1 }">
        <div class="chrome" aria-hidden="true"><i></i><i></i><i></i><span>~/acme</span></div>
        <pre><span class="line"><span class="p">$ </span><span class="cmd"><pro-typewriter [words]="[command()]" [loop]="false" [speed]="45" /></span></span><span
          motionone [initial]="{}" [animate]="{}" [transition]="{ staggerChildren: 0.28, delayChildren: 1.6 }">@for (l of output(); track $index) {<span class="line" motionone
            [initial]="{ opacity: 0, x: -6 }" [animate]="{ opacity: 1, x: 0 }" [transition]="{ duration: 0.3 }"><span [class]="l.tone">{{ l.mark }}</span> {{ l.text }}</span>}</span></pre>
      </div>
      <div class="ctas" proReveal>
        <a proButton="primary" href="#">{{ cta() }}</a>
        <a proButton="secondary" class="mono" href="#">{{ install() }}</a>
      </div>
    </div>
  `,
})
export class ProHeroTerminalComponent {
  readonly headline = input('One command to a');
  readonly highlight = input('public status page');
  readonly sub = input('Point Beacon at your health checks. It builds the page, watches the endpoints and posts incidents for you.');
  readonly command = input('npx beacon init');
  readonly cta = input('Read the quickstart');
  readonly install = input('npm i -g beacon');
  readonly output = input<TerminalLine[]>([
    { mark: '✓', tone: 'ok', text: 'Found 4 health checks in beacon.config.ts' },
    { mark: '✓', tone: 'ok', text: 'Created page acme.beacon.page' },
    { mark: '✓', tone: 'ok', text: 'Connected #incidents in Slack' },
    { mark: '→', tone: 'hl', text: 'Live at https://status.acme.dev' },
  ]);
}
