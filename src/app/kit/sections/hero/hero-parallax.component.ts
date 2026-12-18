import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionScrollDirective, ScrollOffset } from '@hilux/ngx-motion';
import { KitSplitTextComponent } from '../../components/split-text.component';
import { KitButtonComponent, KitEyebrowComponent, KitRevealDirective, KitRevealGroupDirective } from '../../ui';

/** From "hero top at viewport top" to "hero bottom at viewport top": the hero scrolling away. */
const LEAVING: ScrollOffset = ['start start', 'end start'];

/**
 * Full-height hero in layers that leave at different speeds: the copy rises
 * and fades fastest, the visual sinks and shrinks, the glow behind it swells.
 * Put your product art in the `visual` slot.
 *
 *   <kit-hero-parallax headline="…"><img visual src="…"></kit-hero-parallax>
 */
@Component({
  selector: 'kit-hero-parallax',
  imports: [MotionScrollDirective, KitSplitTextComponent, KitButtonComponent, KitEyebrowComponent, KitRevealDirective, KitRevealGroupDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './hero-parallax.component.scss',
  templateUrl: './hero-parallax.component.html',
})
export class KitHeroParallaxComponent {
  readonly eyebrow = input('Introducing Orbit');
  readonly headline = input('Made to be looked at.');
  readonly sub = input('Every layer of this hero leaves at its own pace as you scroll. Swap in your product shot and copy.');
  readonly primaryCta = input('Pre-order');
  readonly secondaryCta = input('Watch the film');
  readonly leaving = LEAVING;
}
