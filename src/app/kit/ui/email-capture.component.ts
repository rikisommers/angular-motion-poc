import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { MotionIfDirective, MotionOneDirective } from '@hilux/ngx-motion';
import { KitButtonComponent, KitButtonVariant } from './button.component';

let nextId = 0;

/**
 * Inline email form. On submit it emits the address and swaps itself for the
 * success message (exit, then enter).
 *
 *   <kit-email-capture cta="Join" success="Check your inbox." (submitted)="save($event)" />
 */
@Component({
  selector: 'kit-email-capture',
  imports: [MotionOneDirective, MotionIfDirective, KitButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './email-capture.component.html',
  styleUrl: './email-capture.component.scss',
})
export class KitEmailCaptureComponent {
  readonly placeholder = input('you@company.com');
  readonly label = input('Email address');
  readonly cta = input('Get early access');
  readonly variant = input<KitButtonVariant>('accent');
  readonly note = input('');
  readonly success = input("You're on the list.");
  readonly submitted = output<string>();

  readonly id = `kit-email-${nextId++}`;
  readonly sent = signal(false);

  submit(e: Event, email: string) {
    e.preventDefault();
    this.submitted.emit(email);
    this.sent.set(true);
  }
}
