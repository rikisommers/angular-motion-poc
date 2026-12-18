import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import {
  KitCardComponent, KitEmailCaptureComponent, KitRevealDirective, KitRevealGroupDirective, KitSectionComponent,
} from '../../ui';

/** Newsletter / waitlist CTA on a card with a dot grid, built on kit-email-capture. */
@Component({
  selector: 'kit-cta-signup',
  imports: [KitCardComponent, KitEmailCaptureComponent, KitRevealDirective, KitRevealGroupDirective, KitSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './cta-signup.component.scss',
  templateUrl: './cta-signup.component.html',
})
export class KitCtaSignupComponent {
  readonly heading = input('Field notes on incidents');
  readonly sub = input('A monthly letter on writing status updates people trust, from teams who do it well.');
}
