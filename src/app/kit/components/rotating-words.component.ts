import {
  ChangeDetectionStrategy, Component, DestroyRef, OnInit, PLATFORM_ID, inject, input, signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MotionOneDirective } from '@hilux/ngx-motion';
import { prefersReducedMotion } from '../shared/kit-page';

/**
 * Cycles through words in place: the current one rolls up and out while the
 * next rolls in from below.
 *
 *   Status pages for <kit-rotating-words [words]="['startups', 'platforms', 'agencies']" />
 *
 * All words share one grid cell, so the slot is as wide as the longest word and
 * nothing around it shifts.
 */
@Component({
  selector: 'kit-rotating-words',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './rotating-words.component.scss',
  templateUrl: './rotating-words.component.html',
})
export class KitRotatingWordsComponent implements OnInit {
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
