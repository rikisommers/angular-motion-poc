import { ChangeDetectionStrategy, Component, computed, input, viewChild } from '@angular/core';
import { MotionScrollDirective, SCROLL_THROUGH } from '@hilux/ngx-motion';
import { prefersReducedMotion } from '../../shared/kit-page';
import { KitEyebrowComponent } from '../../ui';

export interface StoryStep { title: string; text: string; meta?: string }

/**
 * Pinned scroll story. The section is several screens tall; its stage sticks
 * while you scroll through it, captions cross-fade step by step (scrubbed to
 * the scroll position) and a rail marks the current step. Project a visual and
 * drive it from the story's progress:
 *
 *   <kit-scroll-story #story [steps]="steps">
 *     <my-product [progress]="story.progress()" />
 *   </kit-scroll-story>
 *
 * Under reduced motion it becomes a plain list beside a static visual.
 */
@Component({
  selector: 'kit-scroll-story',
  exportAs: 'kitScrollStory',
  imports: [MotionScrollDirective, KitEyebrowComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './scroll-story.component.scss',
  host: { '[class.is-static]': 'reduced' },
  templateUrl: './scroll-story.component.html',
})
export class KitScrollStoryComponent {
  readonly eyebrow = input('');
  readonly steps = input<StoryStep[]>([
    { meta: '01', title: 'Pin the stage', text: 'The section is tall; this stage sticks while you scroll through it.' },
    { meta: '02', title: 'Scrub the captions', text: 'Each caption fades in and out with the scroll position, not on a timer.' },
    { meta: '03', title: 'Drive the visual', text: 'Bind anything to the story’s progress, from rotation to colour.' },
  ]);
  /** Scroll distance per step, in viewport heights. */
  readonly stepLength = input(90);

  readonly through = SCROLL_THROUGH;
  readonly reduced = prefersReducedMotion();
  private readonly tracker = viewChild('tracker', { read: MotionScrollDirective });

  /** Progress through the story, 0 → 1. */
  readonly progress = computed(() => this.tracker()?.progress() ?? 0);
  /** Index of the current step. */
  readonly active = computed(() => Math.min(this.steps().length - 1, Math.floor(this.progress() * this.steps().length)));

  /** Per-caption keyframes: each holds for its share of the scroll and cross-fades at the edges. */
  readonly captions = computed(() => {
    const n = this.steps().length;
    return this.steps().map((_, i) => {
      if (n < 2) return { keys: null, transition: undefined };
      const w = 1 / n, s = i * w, e = s + w, f = w * 0.2;
      if (i === 0) return { keys: { opacity: [1, 1, 0, 0], y: [0, 0, -24, -24] }, transition: { times: [0, e - f, e, 1] } };
      if (i === n - 1) return { keys: { opacity: [0, 0, 1, 1], y: [24, 24, 0, 0] }, transition: { times: [0, s, s + f, 1] } };
      return { keys: { opacity: [0, 0, 1, 1, 0, 0], y: [24, 24, 0, 0, -24, -24] }, transition: { times: [0, s, s + f, e - f, e, 1] } };
    });
  });
}
