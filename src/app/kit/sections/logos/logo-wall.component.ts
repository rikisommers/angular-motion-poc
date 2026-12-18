import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { KitRevealDirective, KitRevealGroupDirective, KitSectionComponent } from '../../ui';

export interface WallLogo { name: string; shape: 'circle' | 'square' | 'tri' | 'ring' | 'bars' | 'diamond'; style?: 'serif' | 'mono' | 'wide' | 'bold' }

/**
 * A wall of customer wordmarks that fades up, tile by tile, the first time it
 * scrolls into view. The logos here are invented placeholders.
 */
@Component({
  selector: 'kit-logo-wall',
  imports: [KitRevealDirective, KitRevealGroupDirective, KitSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './logo-wall.component.scss',
  templateUrl: './logo-wall.component.html',
})
export class KitLogoWallComponent {
  readonly label = input('Keeping customers in the loop at 2,000+ teams');
  readonly logos = input<WallLogo[]>([
    { name: 'Quarry', shape: 'square', style: 'bold' },
    { name: 'Vesper', shape: 'circle', style: 'serif' },
    { name: 'oxbow.io', shape: 'ring', style: 'mono' },
    { name: 'Fernway', shape: 'tri', style: 'wide' },
    { name: 'Lodestar', shape: 'diamond' },
    { name: 'Mirabel', shape: 'bars', style: 'serif' },
    { name: 'kiln', shape: 'circle', style: 'bold' },
    { name: 'Northcap', shape: 'square', style: 'wide' },
  ]);
}
