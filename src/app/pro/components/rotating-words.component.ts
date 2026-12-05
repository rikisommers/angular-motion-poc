import {
  ChangeDetectionStrategy, Component, DestroyRef, OnInit, PLATFORM_ID, inject, input, signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MotionOneDirective } from 'ngx-motion';
import { prefersReducedMotion } from '../shared/pro-page';

/**
 * Cycles through words in place: the current one rolls up and out while the
 * next rolls in from below.
 *
 *   Status pages for <pro-rotating-words [words]="['startups', 'platforms', 'agencies']" />
 *
 * All words share one grid cell, so the slot is as wide as the longest word and
 * nothing around it shifts.
 */
@Component({
  selector: 'pro-rotating-words',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: inline-grid; overflow: hidden; vertical-align: bottom; padding-bottom: 0.1em; margin-bottom: -0.1em; }
    .word { grid-area: 1 / 1; white-space: nowrap; will-change: transform; }
  `],
  template: `
    <span class="pro-sr">{{ words().join(', ') }}</span>
    @for (word of words(); track $index; let i = $index) {
      <span class="word" aria-hidden="true" motionone
        [style.text-align]="align()"
        [initial]="i === 0 ? shownState : belowState"
        [animate]="state(i)"
        [transition]="{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }">{{ word }}</span>
    }
  `,
})
export class ProRotatingWordsComponent implements OnInit {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly destroyRef = inject(DestroyRef);

  readonly words = input.required<string[]>();
  /** Milliseconds each word stays. */
  readonly interval = input(2200);
  readonly align = input<'left' | 'center' | 'right'>('left');

  readonly index = signal(0);
  private readonly previous = signal(-1);

  readonly shownState = { y: '0%', opacity: 1 };
  readonly belowState = { y: '100%', opacity: 0 };
  private readonly aboveState = { y: '-100%', opacity: 0 };

  state(i: number) {
    if (i === this.index()) return this.shownState;
    // Only the word that just left travels upward; the rest wait below
    return i === this.previous() ? this.aboveState : this.belowState;
  }

  ngOnInit() {
    if (!this.isBrowser || prefersReducedMotion()) return;
    const id = setInterval(() => {
      this.previous.set(this.index());
      this.index.set((this.index() + 1) % this.words().length);
    }, this.interval());
    this.destroyRef.onDestroy(() => clearInterval(id));
  }
}
