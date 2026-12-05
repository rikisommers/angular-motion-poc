import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { MotionIfDirective, MotionOneDirective } from 'ngx-motion';
import { ProButtonComponent, ProButtonVariant } from './button.component';

let nextId = 0;

/**
 * Inline email form. On submit it emits the address and swaps itself for the
 * success message (exit, then enter).
 *
 *   <pro-email-capture cta="Join" success="Check your inbox." (submitted)="save($event)" />
 */
@Component({
  selector: 'pro-email-capture',
  imports: [MotionOneDirective, MotionIfDirective, ProButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="slot" aria-live="polite">
      <div *motionIf="!sent()">
        <form motionone [initial]="{ opacity: 1 }" [animate]="{ opacity: 1, y: 0 }" [exit]="{ opacity: 0, y: -12, transition: { duration: 0.25 } }"
          (submit)="submit($event, email.value)">
          <label class="pro-sr" [for]="id">{{ label() }}</label>
          <input #email [id]="id" type="email" [placeholder]="placeholder()" autocomplete="email" required>
          <button type="submit" [proButton]="variant()">{{ cta() }}</button>
        </form>
      </div>
      <div *motionIf="sent()">
        <p class="done" motionone [initial]="{ opacity: 0, y: 12 }" [animate]="{ opacity: 1, y: 0 }" [transition]="{ duration: 0.4, delay: 0.2 }">
          <span class="check" motionone [initial]="{ scale: 0 }" [animate]="{ scale: 1 }" [transition]="{ type: 'spring', stiffness: 400, damping: 15, delay: 0.3 }">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M3 8.5l3 3 7-7" /></svg>
          </span>
          {{ success() }}
        </p>
      </div>
    </div>
    @if (note() && !sent()) { <p class="note">{{ note() }}</p> }
  `,
  styles: [`
    :host { display: block; max-width: 440px; }
    .slot { display: grid; min-height: 56px; }
    .slot > * { grid-area: 1 / 1; }
    form { display: flex; gap: 8px; padding: 6px; border-radius: 999px; border: 1px solid var(--pro-border-strong); background: var(--pro-surface); }
    form:focus-within { border-color: var(--pro-fg); }
    input { flex: 1; min-width: 0; background: transparent; border: 0; outline: 0; padding: 0 14px; font-size: 15px; color: var(--pro-fg); }
    input::placeholder { color: var(--pro-subtle); }
    button { height: 42px; }
    .done { display: flex; align-items: center; gap: 10px; min-height: 56px; font-weight: 500; }
    .check { width: 28px; height: 28px; border-radius: 50%; background: var(--pro-accent); color: var(--pro-accent-fg); display: grid; place-items: center; flex-shrink: 0; }
    .note { margin-top: 12px; font-size: 13px; color: var(--pro-subtle); }
  `],
})
export class ProEmailCaptureComponent {
  readonly placeholder = input('you@company.com');
  readonly label = input('Email address');
  readonly cta = input('Get early access');
  readonly variant = input<ProButtonVariant>('accent');
  readonly note = input('');
  readonly success = input("You're on the list.");
  readonly submitted = output<string>();

  readonly id = `pro-email-${nextId++}`;
  readonly sent = signal(false);

  submit(e: Event, email: string) {
    e.preventDefault();
    this.submitted.emit(email);
    this.sent.set(true);
  }
}
