import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionScrollDirective, ScrollOffset } from 'ngx-motion';
import { ProSplitTextComponent } from '../../components/split-text.component';
import { ProButtonComponent, ProEyebrowComponent, ProRevealDirective, ProRevealGroupDirective } from '../../ui';

/** From "hero top at viewport top" to "hero bottom at viewport top": the hero scrolling away. */
const LEAVING: ScrollOffset = ['start start', 'end start'];

/**
 * Full-height hero in layers that leave at different speeds: the copy rises
 * and fades fastest, the visual sinks and shrinks, the glow behind it swells.
 * Put your product art in the `visual` slot.
 *
 *   <pro-hero-parallax headline="…"><img visual src="…"></pro-hero-parallax>
 */
@Component({
  selector: 'pro-hero-parallax',
  imports: [MotionScrollDirective, ProSplitTextComponent, ProButtonComponent, ProEyebrowComponent, ProRevealDirective, ProRevealGroupDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .hero { position: relative; min-height: min(calc(100vh - 64px), 980px); display: grid; grid-template-rows: auto 1fr; justify-items: center; overflow: hidden;
      padding: 88px 24px 0; text-align: center; }
    .glow { position: absolute; left: 50%; bottom: -30%; width: 120%; aspect-ratio: 1; translate: -50% 0; border-radius: 50%; pointer-events: none;
      background: radial-gradient(closest-side, color-mix(in srgb, var(--pro-accent) 22%, transparent), transparent); }
    .copy { position: relative; z-index: 1; display: grid; justify-items: center; gap: 20px; max-width: 900px; }
    h1 { font-size: clamp(44px, 7vw, 96px); line-height: 0.95; letter-spacing: -0.05em; font-weight: 650; }
    p { max-width: 560px; font-size: 19px; line-height: 1.55; color: var(--pro-muted); }
    .ctas { display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; margin-top: 8px; }
    .visual { position: relative; align-self: end; width: min(380px, 70%, 30vh); margin-top: 16px; }
    .visual > div { transform-origin: 50% 100%; }
  `],
  template: `
    <section class="hero" #hero>
      <div class="glow" aria-hidden="true" [motionScroll]="{ scale: [1, 1.5], opacity: [1, 0.2] }" [scrollTarget]="hero" [scrollOffset]="leaving"></div>
      <div class="copy" [motionScroll]="{ y: [0, -180], opacity: [1, 0] }" [scrollTarget]="hero" [scrollOffset]="leaving">
        <div class="copy" proRevealGroup runInView="never" [transition]="{ staggerChildren: 0.1, delayChildren: 0.2 }">
          @if (eyebrow()) { <pro-eyebrow proReveal>{{ eyebrow() }}</pro-eyebrow> }
          <h1><pro-split-text [text]="headline()" [stagger]="0.05" [delay]="0.25" /></h1>
          <p proReveal>{{ sub() }}</p>
          <div class="ctas" proReveal>
            <a proButton="accent" size="lg" href="#">{{ primaryCta() }}</a>
            @if (secondaryCta()) { <a proButton="secondary" size="lg" href="#">{{ secondaryCta() }}</a> }
          </div>
        </div>
      </div>
      <div class="visual" [motionScroll]="{ y: [0, 140], scale: [1, 0.86] }" [scrollTarget]="hero" [scrollOffset]="leaving">
        <div proReveal [initial]="{ opacity: 0, y: 60 }" [transition]="{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.5 }">
          <ng-content select="[visual]" />
        </div>
      </div>
    </section>
  `,
})
export class ProHeroParallaxComponent {
  readonly eyebrow = input('Introducing Orbit');
  readonly headline = input('Made to be looked at.');
  readonly sub = input('Every layer of this hero leaves at its own pace as you scroll. Swap in your product shot and copy.');
  readonly primaryCta = input('Pre-order');
  readonly secondaryCta = input('Watch the film');
  readonly leaving = LEAVING;
}
