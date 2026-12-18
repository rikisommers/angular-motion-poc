import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MotionOneDirective } from '@hilux/ngx-motion';

type Piece = { text: string; letters: string[] };

/**
 * Masked text reveal. Splits text into words (or letters) that rise out of a
 * clipping mask one after another.
 *
 *   <h1><kit-split-text text="Ship it today" by="chars" /></h1>
 *
 * The full sentence is exposed to screen readers once; the animated pieces are
 * aria-hidden.
 */
@Component({
  selector: 'kit-split-text',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './split-text.component.scss',
  templateUrl: './split-text.component.html',
})
export class KitSplitTextComponent {
  readonly text = input.required<string>();
  /** Animate each word, or each letter. */
  readonly by = input<'words' | 'chars'>('words');
  /** Clip pieces so they rise from behind a line (true), or fade and blur in (false). */
  readonly mask = input(true);
  /** Seconds between pieces. */
  readonly stagger = input(0.05);
  /** Seconds before the first piece. */
  readonly delay = input(0);
  /** Play on page load, or the first time it scrolls into view. */
  readonly trigger = input<'load' | 'inView'>('load');

  readonly pieces = computed<Piece[]>(() =>
    this.text().split(/\s+/).filter(Boolean).map(w => ({ text: w, letters: w.split('') })));

  readonly orchestration = computed(() => ({ staggerChildren: this.stagger(), delayChildren: this.delay() }));
  readonly from = computed(() => this.mask()
    ? { y: '110%' }
    : { opacity: 0, y: 12, filter: 'blur(8px)' });
  readonly to = { opacity: 1, y: 0, filter: 'blur(0px)' };
  readonly spring = computed(() => this.mask()
    ? { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
    : { duration: 0.6, ease: 'easeOut' });
}
