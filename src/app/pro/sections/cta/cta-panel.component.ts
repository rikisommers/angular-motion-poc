import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { ProSplitTextComponent } from '../../components/split-text.component';
import { PRESS } from '../../shared/motion-presets';

/**
 * Closing call to action on a solid accent panel. The panel scales up into
 * place as it enters the viewport and the headline rises word by word.
 */
@Component({
  selector: 'pro-cta-panel',
  imports: [MotionOneDirective, ProSplitTextComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .inner { max-width: 1120px; margin: 0 auto; padding: 64px 24px; }
    .panel { position: relative; overflow: hidden; border-radius: 28px; background: var(--pro-accent); color: var(--pro-accent-fg); padding: 88px 48px; text-align: center; }
    .rings { position: absolute; inset: 0; pointer-events: none; opacity: .5;
      background: repeating-radial-gradient(circle at 50% 120%, transparent 0 46px, color-mix(in srgb, var(--pro-accent-fg) 10%, transparent) 46px 47px); }
    h2 { position: relative; font-size: clamp(36px, 6vw, 72px); line-height: 1; letter-spacing: -0.045em; font-weight: 600; max-width: 14ch; margin: 0 auto; }
    p { position: relative; margin: 20px auto 0; max-width: 440px; font-size: 17px; line-height: 1.5; opacity: .75; }
    .ctas { position: relative; margin-top: 36px; display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
    a { display: inline-flex; align-items: center; height: 48px; padding: 0 24px; border-radius: 999px; font-weight: 600; font-size: 15px; }
    .dark { background: var(--pro-accent-fg); color: var(--pro-accent) !important; }
    .line { border: 1.5px solid color-mix(in srgb, var(--pro-accent-fg) 30%, transparent); }
    .pro :focus-visible, a:focus-visible { outline-color: var(--pro-accent-fg); }
    @media (max-width: 600px) { .panel { padding: 64px 24px; border-radius: 20px; } }
  `],
  template: `
    <div class="inner">
      <div class="panel" motionone runInView="once" [initial]="{ opacity: 0, scale: 0.94 }" [animate]="{ opacity: 1, scale: 1 }"
        [transition]="{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }">
        <div class="rings" aria-hidden="true"></div>
        <h2><pro-split-text [text]="heading()" trigger="inView" [delay]="0.2" [stagger]="0.06" /></h2>
        <p>{{ sub() }}</p>
        <div class="ctas">
          <a class="dark" href="#" motionone [whileHover]="{ scale: 1.04 }" [whileTap]="{ scale: 0.96 }" [transition]="press">Create your page</a>
          <a class="line" href="#" motionone [whileTap]="{ scale: 0.96 }" [transition]="press">Book a demo</a>
        </div>
      </div>
    </div>
  `,
})
export class ProCtaPanelComponent {
  readonly heading = input('Your next outage, handled calmly');
  readonly sub = input('Set up a status page in ten minutes. Free for one page, forever.');
  readonly press = PRESS;
}
