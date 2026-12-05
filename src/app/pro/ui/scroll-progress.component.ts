import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MotionScrollDirective } from 'ngx-motion';

/**
 * Thin bar that fills with the page's scroll progress. Put it in a sticky
 * header (bottom edge) or at the top of the page. Tracks the nearest
 * scrollable ancestor, or the window.
 *
 *   <pro-scroll-progress />
 */
@Component({
  selector: 'pro-scroll-progress',
  imports: [MotionScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'presentation' },
  styles: [`
    :host { display: block; height: 2px; overflow: hidden; }
    i { display: block; height: 100%; background: var(--pro-accent); transform-origin: 0 50%; transform: scaleX(0); }
  `],
  // Informative rather than decorative, so it also runs under reduced motion
  template: `<i [motionScroll]="{ scaleX: [0, 1] }" scrollTarget="container" [respectReducedMotion]="false"></i>`,
})
export class ProScrollProgressComponent {}
