import { ChangeDetectionStrategy, Component, DestroyRef, effect, inject, input, signal } from '@angular/core';
import { MotionScrollDirective } from '@hilux/ngx-motion';
import { KitMarqueeComponent } from '../../components/marquee.component';
import { prefersReducedMotion } from '../../shared/kit-page';

/**
 * Oversized marquee rows that lean into the scroll: scroll fast and the text
 * skews with your speed, then settles back when you stop.
 */
@Component({
  selector: 'kit-velocity-marquee',
  imports: [KitMarqueeComponent],
  hostDirectives: [MotionScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './velocity-marquee.component.scss',
  templateUrl: './velocity-marquee.component.html',
})
export class KitVelocityMarqueeComponent {
  readonly words = input(['Scroll faster', 'Lean in', 'Settle back']);
  readonly duration = input(28);
  /** Skew in degrees at full speed. */
  readonly maxSkew = input(12);

  /** Current lean, from scroll velocity; returns to 0 shortly after scrolling stops. */
  readonly skew = signal(0);

  constructor() {
    const scroll = inject(MotionScrollDirective);
    const reduced = prefersReducedMotion();
    let settle: ReturnType<typeof setTimeout> | undefined;
    inject(DestroyRef).onDestroy(() => clearTimeout(settle));
    effect(() => {
      const v = scroll.velocity();
      if (reduced) return;
      const max = this.maxSkew();
      this.skew.set(Math.max(-max, Math.min(max, -v / 150)));
      clearTimeout(settle);
      settle = setTimeout(() => this.skew.set(0), 140);
    });
  }
}
