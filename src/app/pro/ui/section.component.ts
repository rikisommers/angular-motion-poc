import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Page section: vertical rhythm and a centred, max-width container.
 *
 *   <section proSection id="pricing" width="narrow">…</section>
 */
@Component({
  selector: '[proSection]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-width]': 'width()', '[attr.data-space]': 'space()' },
  template: `<div class="pro-container"><ng-content /></div>`,
  styles: [`
    :host { display: block; --pro-section-y: 96px; padding: var(--pro-section-y) 0; scroll-margin-top: 72px; }
    :host([data-space='sm']) { --pro-section-y: 64px; }
    :host([data-space='lg']) { --pro-section-y: 120px; }
    :host([data-space='none']) { --pro-section-y: 0px; }
    .pro-container { max-width: 1120px; margin: 0 auto; padding: 0 24px; }
    :host([data-width='narrow']) .pro-container { max-width: 880px; }
    :host([data-width='wide']) .pro-container { max-width: 1320px; }
    :host([data-width='full']) .pro-container { max-width: none; padding: 0; }
    @media (max-width: 700px) { :host { --pro-section-y: 72px; } :host([data-space='none']) { --pro-section-y: 0px; } }
  `],
})
export class ProSectionComponent {
  readonly width = input<'narrow' | 'default' | 'wide' | 'full'>('default');
  readonly space = input<'sm' | 'md' | 'lg' | 'none'>('md');
}
