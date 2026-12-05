import { ChangeDetectionStrategy, Component, DestroyRef, effect, inject, input, signal } from '@angular/core';
import { MotionScrollDirective } from 'ngx-motion';
import { ProMarqueeComponent } from '../../components/marquee.component';
import { prefersReducedMotion } from '../../shared/pro-page';

/**
 * Oversized marquee rows that lean into the scroll: scroll fast and the text
 * skews with your speed, then settles back when you stop.
 */
@Component({
  selector: 'pro-velocity-marquee',
  imports: [ProMarqueeComponent],
  hostDirectives: [MotionScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; padding: 72px 0; overflow: hidden; border-block: 1px solid var(--pro-border); }
    .lean { transition: transform .35s cubic-bezier(.22, 1, .36, 1); }
    .row + .row { margin-top: 8px; }
    span { font-size: clamp(48px, 9vw, 128px); font-weight: 650; letter-spacing: -0.05em; line-height: 1.05; white-space: nowrap; }
    .row:nth-child(2) span { color: transparent; -webkit-text-stroke: 1px var(--pro-border-strong); }
    i { font-style: normal; color: var(--pro-accent-ink); padding: 0 0.3em; }
  `],
  template: `
    <div class="lean" [style.transform]="'skewX(' + skew() + 'deg)'">
      <pro-marquee class="row" [items]="words()" [duration]="duration()" [pauseOnHover]="false">
        <ng-template let-w><span>{{ w }}<i>✦</i></span></ng-template>
      </pro-marquee>
      <pro-marquee class="row" [items]="words()" [duration]="duration() * 1.2" [reverse]="true" [pauseOnHover]="false" aria-hidden="true">
        <ng-template let-w><span>{{ w }}<i>✦</i></span></ng-template>
      </pro-marquee>
    </div>
  `,
})
export class ProVelocityMarqueeComponent {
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
