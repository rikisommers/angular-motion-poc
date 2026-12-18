import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Page section: vertical rhythm and a centred, max-width container.
 *
 *   <section kitSection id="pricing" width="narrow">…</section>
 */
@Component({
  selector: '[kitSection]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-width]': 'width()', '[attr.data-space]': 'space()' },
  templateUrl: './section.component.html',
  styleUrl: './section.component.scss',
})
export class KitSectionComponent {
  readonly width = input<'narrow' | 'default' | 'wide' | 'full'>('default');
  readonly space = input<'sm' | 'md' | 'lg' | 'none'>('md');
}
