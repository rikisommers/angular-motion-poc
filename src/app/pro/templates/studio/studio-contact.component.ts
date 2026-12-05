import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MotionIfDirective, MotionOneDirective } from 'ngx-motion';
import { ProSplitTextComponent } from '../../components/split-text.component';
import { ProScrambleTextComponent } from '../../components/scramble-text.component';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Contact: a big email link that decodes on hover, and a brief form whose
 * option chips spring a highlight between choices. Sending swaps the form for
 * a thank-you with an exit-then-enter animation.
 */
@Component({
  selector: 'pro-studio-contact',
  imports: [MotionOneDirective, MotionIfDirective, ProSplitTextComponent, ProScrambleTextComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .wrap { max-width: 1320px; margin: 0 auto; padding: 0 32px 120px; }
    h1 { padding: 120px 0 32px; font-size: clamp(48px, 8vw, 128px); line-height: 0.95; letter-spacing: -0.055em; font-weight: 600; }
    .mail { display: inline-block; font-size: clamp(22px, 3vw, 40px); letter-spacing: -0.02em; border-bottom: 2px solid var(--pro-fg); padding-bottom: 4px; }
    .cols { margin-top: 96px; display: grid; grid-template-columns: 0.35fr 0.65fr; gap: 48px; }
    .label { font-family: var(--pro-font-mono); font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: var(--pro-subtle); }
    .side p { margin-top: 16px; font-size: 16px; line-height: 1.6; color: var(--pro-muted); }
    form { display: grid; gap: 40px; }
    fieldset { border: 0; margin: 0; padding: 0; }
    legend { font-size: 22px; font-weight: 600; letter-spacing: -0.02em; margin-bottom: 16px; }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; }
    .chip { position: relative; height: 44px; padding: 0 20px; border-radius: 999px; border: 1px solid var(--pro-border-strong); background: transparent;
      cursor: pointer; font-size: 15px; color: var(--pro-fg); overflow: hidden; isolation: isolate; }
    .chip .fill { position: absolute; inset: 0; border-radius: inherit; background: var(--pro-fg); z-index: -1; }
    .chip.on { color: var(--pro-bg); border-color: var(--pro-fg); transition: color .2s; }
    label.field { display: grid; gap: 8px; font-size: 14px; color: var(--pro-muted); }
    input, textarea { font: inherit; font-size: 20px; color: var(--pro-fg); background: transparent; border: 0; border-bottom: 1px solid var(--pro-border-strong);
      padding: 10px 0; outline: 0; resize: vertical; }
    input:focus, textarea:focus { border-bottom-color: var(--pro-fg); }
    .two { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
    .send { justify-self: start; height: 56px; padding: 0 32px; border-radius: 999px; border: 0; background: var(--pro-fg); color: var(--pro-bg); font-size: 16px; font-weight: 600; cursor: pointer; }
    .thanks h2 { font-size: clamp(36px, 5vw, 64px); letter-spacing: -0.045em; font-weight: 600; line-height: 1; }
    .thanks p { margin-top: 16px; font-size: 18px; color: var(--pro-muted); }
    @media (max-width: 900px) { .wrap { padding: 0 20px 96px; } h1 { padding-top: 72px; } .cols, .two { grid-template-columns: 1fr; } }
  `],
  template: `
    <div class="wrap">
      <h1><pro-split-text text="Tell us what's broken." by="chars" [stagger]="0.025" [delay]="0.35" /></h1>
      <a class="mail" href="mailto:hello@fieldwork.example" motionone [initial]="{ opacity: 0 }" [animate]="{ opacity: 1 }" [transition]="{ duration: 0.8, delay: 0.8 }">
        <pro-scramble-text text="hello@fieldwork.example" trigger="hover" [duration]="600" />
      </a>

      <div class="cols">
        <div class="side">
          <p class="label">Brief</p>
          <p>Two or three sentences is plenty. We reply within two working days, usually with questions.</p>
        </div>

        <div aria-live="polite">
          <div *motionIf="!sent()">
            <form motionone [initial]="{ opacity: 0, y: 24 }" [animate]="{ opacity: 1, y: 0 }" [exit]="{ opacity: 0, y: -24, transition: { duration: 0.35 } }"
              [transition]="{ duration: 0.8, ease: ease, delay: 0.6 }" (submit)="$event.preventDefault(); sent.set(true)">
              @for (g of groups; track g.key) {
                <fieldset>
                  <legend>{{ g.legend }}</legend>
                  <div class="chips" role="radiogroup" [attr.aria-label]="g.legend">
                    @for (o of g.options; track o) {
                      <button type="button" class="chip" role="radio" [class.on]="choice()[g.key] === o" [attr.aria-checked]="choice()[g.key] === o"
                        (click)="pick(g.key, o)">
                        <span class="fill" motionone [initial]="{ scale: 0, opacity: 0 }"
                          [animate]="choice()[g.key] === o ? on : off" [transition]="{ type: 'spring', stiffness: 400, damping: 30 }"></span>
                        {{ o }}
                      </button>
                    }
                  </div>
                </fieldset>
              }
              <div class="two">
                <label class="field">Name<input name="name" autocomplete="name" required></label>
                <label class="field">Email<input name="email" type="email" autocomplete="email" required></label>
              </div>
              <label class="field">What are you working on?<textarea name="brief" rows="3" required></textarea></label>
              <button class="send" type="submit" motionone [whileHover]="{ scale: 1.03 }" [whileTap]="{ scale: 0.97 }" [transition]="{ type: 'spring', stiffness: 400, damping: 25 }">Send brief</button>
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
    </div>
  `,
})
export class StudioContactComponent {
  readonly ease = EASE;
  readonly sent = signal(false);
  readonly on = { scale: 1, opacity: 1 };
  readonly off = { scale: 0, opacity: 0 };
  readonly groups = [
    { key: 'type', legend: 'What do you need?', options: ['Product design', 'Brand and web', 'Data visualisation', 'Motion', 'Not sure yet'] },
    { key: 'budget', legend: 'Budget', options: ['< $50k', '$50–100k', '$100–250k', '$250k +'] },
  ];
  readonly choice = signal<Record<string, string>>({ type: 'Product design', budget: '$50–100k' });

  pick(key: string, value: string) {
    this.choice.update(c => ({ ...c, [key]: value }));
  }
}
