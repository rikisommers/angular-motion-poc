import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import {
  ProCardComponent, ProEmailCaptureComponent, ProRevealDirective, ProRevealGroupDirective, ProSectionComponent,
} from '../../ui';

/** Newsletter / waitlist CTA on a card with a dot grid, built on pro-email-capture. */
@Component({
  selector: 'pro-cta-signup',
  imports: [ProCardComponent, ProEmailCaptureComponent, ProRevealDirective, ProRevealGroupDirective, ProSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .panel { overflow: hidden; padding: 72px 32px; text-align: center; border-radius: 24px; }
    .dots { position: absolute; inset: 0; pointer-events: none;
      background-image: radial-gradient(color-mix(in srgb, var(--pro-fg) 14%, transparent) 1px, transparent 1.2px); background-size: 20px 20px;
      -webkit-mask-image: radial-gradient(ellipse 60% 70% at 50% 50%, #000, transparent); mask-image: radial-gradient(ellipse 60% 70% at 50% 50%, #000, transparent); }
    .content { position: relative; display: flex; flex-direction: column; align-items: center; }
    h2 { font-size: clamp(30px, 4.4vw, 48px); line-height: 1.05; letter-spacing: -0.035em; font-weight: 600; }
    p { margin: 14px auto 0; max-width: 420px; color: var(--pro-muted); font-size: 16px; line-height: 1.5; }
    pro-email-capture { margin-top: 32px; width: 100%; }
  `],
  template: `
    <section proSection space="sm">
      <div proCard class="panel">
        <div class="dots" aria-hidden="true"></div>
        <div class="content" proRevealGroup>
          <h2 proReveal>{{ heading() }}</h2>
          <p proReveal>{{ sub() }}</p>
          <pro-email-capture proReveal variant="primary" cta="Join" placeholder="Email address" note="One email a month. Unsubscribe in one click."
            success="Thanks. Check your inbox to confirm." />
        </div>
      </div>
    </section>
  `,
})
export class ProCtaSignupComponent {
  readonly heading = input('Field notes on incidents');
  readonly sub = input('A monthly letter on writing status updates people trust, from teams who do it well.');
}
