import { ChangeDetectionStrategy, Component, TemplateRef, contentChild, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

/**
 * Seamless infinite marquee. The track is rendered twice and slides by exactly
 * one copy, so the loop has no seam. Pauses on hover and while focused, edges
 * fade out, and it holds still under reduced motion.
 *
 *   <kit-marquee [items]="logos" [duration]="30">
 *     <ng-template let-logo>{{ logo.name }}</ng-template>
 *   </kit-marquee>
 *
 * A plain CSS animation runs this one: a constant-speed loop that must pause on
 * hover is exactly what CSS animations do best.
 */
@Component({
  selector: 'kit-marquee',
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './marquee.component.scss',
  host: {
    '[style.--duration]': 'duration() + "s"',
    '[style.--direction]': 'reverse() ? "reverse" : "normal"',
    '[style.--hover-state]': 'pauseOnHover() ? "paused" : "running"',
  },
  templateUrl: './marquee.component.html',
})
export class KitMarqueeComponent<T = unknown> {
  readonly items = input.required<T[]>();
  /** Seconds for one full loop. */
  readonly duration = input(30);
  readonly reverse = input(false);
  readonly pauseOnHover = input(true);
  readonly itemTemplate = contentChild.required(TemplateRef<{ $implicit: T }>);
}
