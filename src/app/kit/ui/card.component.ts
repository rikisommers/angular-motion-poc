import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

/**
 * Surface container. `<div kitCard>` / `<article kitCard interactive>`.
 * featured: accent border and a faint accent wash.
 */
@Component({
  selector: '[kitCard]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'kit-card', '[class.interactive]': 'interactive()', '[class.featured]': 'featured()', '[attr.data-pad]': 'pad()' },
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
})
export class KitCardComponent {
  readonly interactive = input(false, { transform: booleanAttribute });
  readonly featured = input(false, { transform: booleanAttribute });
  readonly pad = input<'md' | 'lg' | 'none'>('md');
}
