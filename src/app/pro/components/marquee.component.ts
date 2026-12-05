import { ChangeDetectionStrategy, Component, TemplateRef, contentChild, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

/**
 * Seamless infinite marquee. The track is rendered twice and slides by exactly
 * one copy, so the loop has no seam. Pauses on hover and while focused, edges
 * fade out, and it holds still under reduced motion.
 *
 *   <pro-marquee [items]="logos" [duration]="30">
 *     <ng-template let-logo>{{ logo.name }}</ng-template>
 *   </pro-marquee>
 *
 * A plain CSS animation runs this one: a constant-speed loop that must pause on
 * hover is exactly what CSS animations do best.
 */
@Component({
  selector: 'pro-marquee',
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host {
      display: flex; overflow: hidden; --gap: 16px;
      -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
      mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
    }
    .track { display: flex; flex-shrink: 0; gap: var(--gap); padding-right: var(--gap); min-width: 100%; justify-content: space-around;
      animation: pro-marquee var(--duration) linear infinite; animation-direction: var(--direction); }
    :host(:hover) .track, :host(:focus-within) .track { animation-play-state: var(--hover-state); }
    @keyframes pro-marquee { to { transform: translateX(-100%); } }
    @media (prefers-reduced-motion: reduce) { .track { animation: none; } }
  `],
  host: {
    '[style.--duration]': 'duration() + "s"',
    '[style.--direction]': 'reverse() ? "reverse" : "normal"',
    '[style.--hover-state]': 'pauseOnHover() ? "paused" : "running"',
  },
  template: `
    @for (copy of [0, 1]; track copy) {
      <div class="track" [attr.aria-hidden]="copy === 1 ? 'true' : null">
        @for (item of items(); track $index) {
          <ng-container *ngTemplateOutlet="itemTemplate(); context: { $implicit: item }" />
        }
      </div>
    }
  `,
})
export class ProMarqueeComponent<T = unknown> {
  readonly items = input.required<T[]>();
  /** Seconds for one full loop. */
  readonly duration = input(30);
  readonly reverse = input(false);
  readonly pauseOnHover = input(true);
  readonly itemTemplate = contentChild.required(TemplateRef<{ $implicit: T }>);
}
