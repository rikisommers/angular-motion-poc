import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionOneDirective } from '@hilux/ngx-motion';
import { KitEyebrowComponent } from './eyebrow.component';
import { RISE_FROM, RISE_T, RISE_TO } from '../shared/motion-presets';

/**
 * Eyebrow, heading and intro for a section, revealed in sequence when it scrolls
 * into view. Extra content (a switch, a link) goes in the slot below the intro.
 *
 *   <kit-section-header eyebrow="Pricing" title="Simple pricing" subtitle="…" align="center" />
 */
@Component({
  selector: 'kit-section-header',
  imports: [MotionOneDirective, KitEyebrowComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-align]': 'align()' },
  templateUrl: './section-header.component.html',
  styleUrl: './section-header.component.scss',
})
export class KitSectionHeaderComponent {
  readonly eyebrow = input('');
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly align = input<'start' | 'center'>('start');
  readonly headingId = input('');
  readonly rise = RISE_FROM;
  readonly risen = RISE_TO;
  readonly riseT = RISE_T;
}
