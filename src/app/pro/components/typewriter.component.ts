import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, OnInit, PLATFORM_ID, computed, inject, input, signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MotionOneDirective } from 'ngx-motion';
import { onFirstInView, prefersReducedMotion } from '../shared/pro-page';

/**
 * Types each phrase, holds, deletes it, and moves to the next.
 *
 *   <pro-typewriter [words]="['deploys', 'incidents', 'launches']" />
 *
 * Starts when it first scrolls into view. Under reduced motion it shows the
 * first phrase and stays still.
 */
@Component({
  selector: 'pro-typewriter',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: inline; white-space: pre-wrap; }
    .caret { display: inline-block; width: 0.08em; min-width: 2px; height: 1em; margin-left: 0.06em; vertical-align: -0.12em; background: currentColor; }
  `],
  template: `
    <span class="pro-sr">{{ words().join(', ') }}</span>
    <span aria-hidden="true">{{ shown() }}</span><span class="caret" aria-hidden="true" motionone
      [initial]="{ opacity: 1 }" [animate]="{ opacity: [1, 1, 0, 0] }"
      [transition]="{ duration: 1, repeat: Infinity, ease: 'linear' }" [style.color]="caretColor()"></span>
  `,
})
export class ProTypewriterComponent implements OnInit {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly destroyRef = inject(DestroyRef);

  readonly words = input.required<string[]>();
  /** Milliseconds per typed character. Deleting runs twice as fast. */
  readonly speed = input(60);
  /** Milliseconds a finished phrase stays on screen. */
  readonly hold = input(1600);
  readonly loop = input(true);
  readonly caretColor = input<string | null>(null);

  readonly Infinity = Infinity;
  private readonly index = signal(0);
  private readonly length = signal<number | null>(null);
  /** Server render and reduced motion: the whole first phrase. */
  readonly shown = computed(() => {
    const word = this.words()[this.index()] ?? '';
    const n = this.length();
    return n === null ? word : word.slice(0, n);
  });

  private timer: ReturnType<typeof setTimeout> | undefined;

  ngOnInit() {
    if (!this.isBrowser || prefersReducedMotion()) return;
    this.length.set(0);
    const stop = onFirstInView(this.host.nativeElement, () => this.tick(1));
    this.destroyRef.onDestroy(() => { stop(); clearTimeout(this.timer); });
  }

  private tick(dir: 1 | -1) {
    const word = this.words()[this.index()] ?? '';
    const n = (this.length() ?? 0) + dir;
    this.length.set(n);
    if (dir === 1 && n >= word.length) {
      const last = this.index() === this.words().length - 1;
      if (last && !this.loop()) return;
      this.timer = setTimeout(() => this.tick(-1), this.hold());
    } else if (dir === -1 && n <= 0) {
      this.index.set((this.index() + 1) % this.words().length);
      this.timer = setTimeout(() => this.tick(1), this.speed() * 4);
    } else {
      this.timer = setTimeout(() => this.tick(dir), dir === 1 ? this.speed() : this.speed() / 2);
    }
  }
}
