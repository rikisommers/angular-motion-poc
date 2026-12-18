import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Logo mark and wordmark. Swap the mark for your own SVG via the `mark` slot. */
@Component({
  selector: 'kit-brand',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './brand.component.html',
  styleUrl: './brand.component.scss',
})
export class KitBrandComponent {
  readonly name = input('Beacon');
}
