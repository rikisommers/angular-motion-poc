import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { ProEyebrowComponent } from './eyebrow.component';
import { RISE_FROM, RISE_T, RISE_TO } from '../shared/motion-presets';

/**
 * Eyebrow, heading and intro for a section, revealed in sequence when it scrolls
 * into view. Extra content (a switch, a link) goes in the slot below the intro.
 *
 *   <pro-section-header eyebrow="Pricing" title="Simple pricing" subtitle="…" align="center" />
 */
@Component({
  selector: 'pro-section-header',
  imports: [MotionOneDirective, ProEyebrowComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-align]': 'align()' },
  template: `
    <div class="stack" motionone runInView="once" [initial]="{}" [animate]="{}" [transition]="{ staggerChildren: 0.08 }">
      @if (eyebrow()) { <pro-eyebrow motionone [initial]="rise" [animate]="risen" [transition]="riseT">{{ eyebrow() }}</pro-eyebrow> }
      <h2 [id]="headingId() || null" motionone [initial]="rise" [animate]="risen" [transition]="riseT">{{ title() }}</h2>
      @if (subtitle()) { <p motionone [initial]="rise" [animate]="risen" [transition]="riseT">{{ subtitle() }}</p> }
      <div class="extra" motionone [initial]="rise" [animate]="risen" [transition]="riseT"><ng-content /></div>
    </div>
  `,
  styles: [`
    :host { display: block; }
    .stack { display: flex; flex-direction: column; gap: 14px; }
    :host([data-align='center']) .stack { align-items: center; text-align: center; }
    h2 { margin: 2px 0 0; font-size: clamp(32px, 4.6vw, 52px); line-height: 1.05; letter-spacing: -0.035em; font-weight: 600; max-width: 20ch; }
    p { margin: 0; color: var(--pro-muted); font-size: 17px; line-height: 1.55; max-width: 560px; }
    .extra:empty { display: none; }
    .extra { margin-top: 18px; }
  `],
})
export class ProSectionHeaderComponent {
  readonly eyebrow = input('');
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly align = input<'start' | 'center'>('start');
  readonly headingId = input('');
  readonly rise = RISE_FROM;
  readonly risen = RISE_TO;
  readonly riseT = RISE_T;
}
