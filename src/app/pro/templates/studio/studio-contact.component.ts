import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MotionIfDirective, MotionOneDirective } from 'ngx-motion';
import { ProSplitTextComponent } from '../../components/split-text.component';
import { ProScrambleTextComponent } from '../../components/scramble-text.component';
import { ProButtonComponent, ProChoiceChipsComponent, ProEyebrowComponent, ProRevealDirective, ProSectionComponent } from '../../ui';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Contact: a big email link that decodes on hover, and a brief form built from
 * choice chips and plain fields. Sending swaps the form for a thank-you with an
 * exit-then-enter animation.
 */
@Component({
  selector: 'pro-studio-contact',
  imports: [
    MotionOneDirective, MotionIfDirective, ProSplitTextComponent, ProScrambleTextComponent, ProButtonComponent, ProChoiceChipsComponent,
    ProEyebrowComponent, ProRevealDirective, ProSectionComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    h1 { font-size: clamp(48px, 8vw, 128px); line-height: 0.95; letter-spacing: -0.055em; font-weight: 600; }
    .mail { display: inline-block; margin-top: 32px; font-size: clamp(22px, 3vw, 40px); letter-spacing: -0.02em; border-bottom: 2px solid var(--pro-fg); padding-bottom: 4px; }
    .cols { margin-top: 96px; display: grid; grid-template-columns: 0.35fr 0.65fr; gap: 48px; }
    .side p { margin-top: 16px; font-size: 16px; line-height: 1.6; color: var(--pro-muted); }
    form { display: grid; gap: 40px; }
    fieldset { border: 0; margin: 0; padding: 0; }
    legend { font-size: 22px; font-weight: 600; letter-spacing: -0.02em; margin-bottom: 16px; }
    label.field { display: grid; gap: 8px; font-size: 14px; color: var(--pro-muted); }
    input, textarea { font: inherit; font-size: 20px; color: var(--pro-fg); background: transparent; border: 0; border-bottom: 1px solid var(--pro-border-strong);
      padding: 10px 0; outline: 0; resize: vertical; }
    input:focus, textarea:focus { border-bottom-color: var(--pro-fg); }
    .two { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
    form [proButton] { justify-self: start; }
    .thanks h2 { font-size: clamp(36px, 5vw, 64px); letter-spacing: -0.045em; font-weight: 600; line-height: 1; }
    .thanks p { margin-top: 16px; font-size: 18px; color: var(--pro-muted); }
    @media (max-width: 900px) { .cols, .two { grid-template-columns: 1fr; } }
  `],
  template: `
    <section proSection width="wide" space="lg">
      <h1><pro-split-text text="Tell us what's broken." by="chars" [stagger]="0.025" [delay]="0.35" /></h1>
      <a class="mail" href="mailto:hello@fieldwork.example" proReveal [initial]="{ opacity: 0 }" [animate]="{ opacity: 1 }" [transition]="{ duration: 0.8, delay: 0.8 }">
        <pro-scramble-text text="hello@fieldwork.example" trigger="hover" [duration]="600" />
      </a>

      <div class="cols">
        <div class="side">
          <pro-eyebrow>Brief</pro-eyebrow>
          <p>Two or three sentences is plenty. We reply within two working days, usually with questions.</p>
        </div>

        <div aria-live="polite">
          <div *motionIf="!sent()">
            <form motionone [initial]="{ opacity: 0, y: 24 }" [animate]="{ opacity: 1, y: 0 }" [exit]="{ opacity: 0, y: -24, transition: { duration: 0.35 } }"
              [transition]="{ duration: 0.8, ease: ease, delay: 0.6 }" (submit)="$event.preventDefault(); sent.set(true)">
              <fieldset>
                <legend>What do you need?</legend>
                <pro-choice-chips label="What do you need?" [options]="needs" [(value)]="need" />
              </fieldset>
              <fieldset>
                <legend>Budget</legend>
                <pro-choice-chips label="Budget" [options]="budgets" [(value)]="budget" />
              </fieldset>
              <div class="two">
                <label class="field">Name<input name="name" autocomplete="name" required></label>
                <label class="field">Email<input name="email" type="email" autocomplete="email" required></label>
              </div>
              <label class="field">What are you working on?<textarea name="brief" rows="3" required></textarea></label>
              <button proButton="primary" size="lg" type="submit">Send brief</button>
            </form>
          </div>
          <div *motionIf="sent()">
            <div class="thanks" motionone [initial]="{ opacity: 0, y: 24 }" [animate]="{ opacity: 1, y: 0 }" [transition]="{ duration: 0.7, ease: ease, delay: 0.3 }">
              <h2>Thank you. It's with us.</h2>
              <p>We'll reply within two working days.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class StudioContactComponent {
  readonly ease = EASE;
  readonly sent = signal(false);
  readonly needs = ['Product design', 'Brand and web', 'Data visualisation', 'Motion', 'Not sure yet'];
  readonly budgets = ['< $50k', '$50–100k', '$100–250k', '$250k +'];
  readonly need = signal('Product design');
  readonly budget = signal('$50–100k');
}
