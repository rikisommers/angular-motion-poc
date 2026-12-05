import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, OnInit, PLATFORM_ID, inject, input, signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { onFirstInView, prefersReducedMotion } from '../shared/pro-page';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=<>/';

/**
 * Text that decodes from random glyphs, left to right.
 *
 *   <pro-scramble-text text="ALL SYSTEMS NORMAL" trigger="hover" />
 *
 * The final text is laid out invisibly underneath, so the width never jumps.
 */
@Component({
  selector: 'pro-scramble-text',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(mouseenter)': "trigger() === 'hover' && play()", '(focusin)': "trigger() === 'hover' && play()" },
  styles: [`
    :host { display: inline-grid; font-variant-numeric: tabular-nums; }
    .layer { grid-area: 1 / 1; white-space: pre; }
    .ghost { visibility: hidden; }
  `],
  template: `
    <span class="layer ghost">{{ text() }}</span>
    <span class="layer" aria-hidden="true">{{ shown() }}</span>
    <span class="pro-sr">{{ text() }}</span>
  `,
})
export class ProScrambleTextComponent implements OnInit {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly destroyRef = inject(DestroyRef);

  readonly text = input.required<string>();
  /** Milliseconds for the whole text to resolve. */
  readonly duration = input(900);
  /** When it plays: once in view, or every hover/focus (it also plays in view first). */
  readonly trigger = input<'inView' | 'hover'>('inView');

  readonly shown = signal('');
  private frame = 0;

  ngOnInit() {
    this.shown.set(this.text());
    if (!this.isBrowser) return;
    const stop = onFirstInView(this.host.nativeElement, () => this.play());
    this.destroyRef.onDestroy(() => { stop(); cancelAnimationFrame(this.frame); });
  }

  play() {
    if (prefersReducedMotion()) return;
    cancelAnimationFrame(this.frame);
    const target = this.text();
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / this.duration());
      const settled = Math.floor(t * target.length);
      let out = '';
      for (let i = 0; i < target.length; i++) {
        const c = target[i];
        out += i < settled || c === ' ' ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      this.shown.set(out);
      if (t < 1) this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  }
}
