import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionMagneticDirective } from '@hilux/ngx-motion';
import { KitSplitTextComponent } from '../../components/split-text.component';
import { KitButtonComponent, KitRevealDirective, KitRevealGroupDirective, KitSectionComponent } from '../../ui';

/**
 * Closing call to action on a solid accent panel. The panel scales up into
 * place as it enters the viewport and the headline rises word by word.
 *
 * The panel re-points the tokens for its contents (foreground = accent-fg,
 * background = accent), so the standard button variants read correctly on it
 * in both themes.
 */
@Component({
  selector: 'kit-cta-panel',
  imports: [MotionMagneticDirective, KitSplitTextComponent, KitButtonComponent, KitRevealDirective, KitRevealGroupDirective, KitSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './cta-panel.component.scss',
  templateUrl: './cta-panel.component.html',
})
export class KitCtaPanelComponent {
  readonly heading = input('Your next outage, handled calmly');
  readonly sub = input('Set up a status page in ten minutes. Free for one page, forever.');
  readonly primaryCta = input('Create your page');
  readonly secondaryCta = input('Book a demo');
}
