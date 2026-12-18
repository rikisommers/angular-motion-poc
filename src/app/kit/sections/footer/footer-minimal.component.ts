import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { KitBrandComponent, KitStatusDotComponent } from '../../ui';

/** Single-row footer: brand, links whose underline draws in on hover, a live status dot. */
@Component({
  selector: 'kit-footer-minimal',
  imports: [KitBrandComponent, KitStatusDotComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './footer-minimal.component.scss',
  templateUrl: './footer-minimal.component.html',
})
export class KitFooterMinimalComponent {
  readonly brand = input('Beacon');
  readonly links = input(['Pricing', 'Docs', 'Changelog', 'Privacy', 'Terms']);
  /** Status line with a live dot; empty to hide. */
  readonly note = input('All systems operational');
}
