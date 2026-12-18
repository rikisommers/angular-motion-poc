import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MotionIfDirective, MotionOneDirective } from '@hilux/ngx-motion';
import { KitSplitTextComponent } from '../../components/split-text.component';
import { KitScrambleTextComponent } from '../../components/scramble-text.component';
import { KitButtonComponent, KitChoiceChipsComponent, KitEyebrowComponent, KitRevealDirective, KitSectionComponent } from '../../ui';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Contact: a big email link that decodes on hover, and a brief form built from
 * choice chips and plain fields. Sending swaps the form for a thank-you with an
 * exit-then-enter animation.
 */
@Component({
  selector: 'kit-studio-contact',
  imports: [
    MotionOneDirective, MotionIfDirective, KitSplitTextComponent, KitScrambleTextComponent, KitButtonComponent, KitChoiceChipsComponent,
    KitEyebrowComponent, KitRevealDirective, KitSectionComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './studio-contact.component.scss',
  templateUrl: './studio-contact.component.html',
})
export class StudioContactComponent {
  readonly ease = EASE;
  readonly sent = signal(false);
  readonly needs = ['Product design', 'Brand and web', 'Data visualisation', 'Motion', 'Not sure yet'];
  readonly budgets = ['< $50k', '$50–100k', '$100–250k', '$250k +'];
  readonly need = signal('Product design');
  readonly budget = signal('$50–100k');
}
