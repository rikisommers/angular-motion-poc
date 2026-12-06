import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionMagneticDirective } from 'ngx-motion';
import { ProSplitTextComponent } from '../../components/split-text.component';
import { ProButtonComponent, ProRevealDirective, ProRevealGroupDirective, ProSectionComponent } from '../../ui';

/**
 * Closing call to action on a solid accent panel. The panel scales up into
 * place as it enters the viewport and the headline rises word by word.
 *
 * The panel re-points the tokens for its contents (foreground = accent-fg,
 * background = accent), so the standard button variants read correctly on it
 * in both themes.
 */
@Component({
  selector: 'pro-cta-panel',
  imports: [MotionMagneticDirective, ProSplitTextComponent, ProButtonComponent, ProRevealDirective, ProRevealGroupDirective, ProSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .panel { position: relative; overflow: hidden; border-radius: 28px; padding: 88px 48px; text-align: center;
      --pro-fg: var(--pro-accent-fg); --pro-bg: var(--pro-accent); --pro-border-strong: color-mix(in srgb, var(--pro-accent-fg) 30%, transparent);
      --pro-surface-2: color-mix(in srgb, var(--pro-accent-fg) 8%, transparent);
      background: var(--pro-bg); color: var(--pro-fg); }
    .rings { position: absolute; inset: 0; pointer-events: none; opacity: .5;
      background: repeating-radial-gradient(circle at 50% 120%, transparent 0 46px, color-mix(in srgb, var(--pro-fg) 10%, transparent) 46px 47px); }
    h2 { position: relative; font-size: clamp(36px, 6vw, 72px); line-height: 1; letter-spacing: -0.045em; font-weight: 600; max-width: 14ch; margin: 0 auto; }
    p { position: relative; margin: 20px auto 0; max-width: 440px; font-size: 17px; line-height: 1.5; opacity: .75; }
    .ctas { position: relative; margin-top: 36px; display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
    @media (max-width: 600px) { .panel { padding: 64px 24px; border-radius: 20px; } }
  `],
  template: `
    <section proSection space="sm">
      <div proRevealGroup>
        <div class="panel" proReveal [initial]="{ opacity: 0, scale: 0.94 }" [animate]="{ opacity: 1, scale: 1 }" [transition]="{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }">
          <div class="rings" aria-hidden="true"></div>
          <h2><pro-split-text [text]="heading()" trigger="inView" [delay]="0.2" [stagger]="0.06" /></h2>
          <p>{{ sub() }}</p>
          <div class="ctas">
            <a proButton="primary" size="lg" href="#" motionMagnetic>{{ primaryCta() }}</a>
            <a proButton="secondary" size="lg" href="#" [motionMagnetic]="0.2">{{ secondaryCta() }}</a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ProCtaPanelComponent {
  readonly heading = input('Your next outage, handled calmly');
  readonly sub = input('Set up a status page in ten minutes. Free for one page, forever.');
  readonly primaryCta = input('Create your page');
  readonly secondaryCta = input('Book a demo');
}
