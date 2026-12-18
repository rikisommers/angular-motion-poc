import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MotionScrollDirective } from '@hilux/ngx-motion';

/**
 * Thin bar that fills with the page's scroll progress. Put it in a sticky
 * header (bottom edge) or at the top of the page. Tracks the nearest
 * scrollable ancestor, or the window.
 *
 *   <kit-scroll-progress />
 */
@Component({
  selector: 'kit-scroll-progress',
  imports: [MotionScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'presentation' },
  styleUrl: './scroll-progress.component.scss',
  // Informative rather than decorative, so it also runs under reduced motion
  templateUrl: './scroll-progress.component.html',
})
export class KitScrollProgressComponent {}
