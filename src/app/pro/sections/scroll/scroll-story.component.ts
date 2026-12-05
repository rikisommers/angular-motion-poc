import { ChangeDetectionStrategy, Component, computed, input, viewChild } from '@angular/core';
import { MotionScrollDirective, SCROLL_THROUGH } from 'ngx-motion';
import { prefersReducedMotion } from '../../shared/pro-page';
import { ProEyebrowComponent } from '../../ui';

export interface StoryStep { title: string; text: string; meta?: string }

/**
 * Pinned scroll story. The section is several screens tall; its stage sticks
 * while you scroll through it, captions cross-fade step by step (scrubbed to
 * the scroll position) and a rail marks the current step. Project a visual and
 * drive it from the story's progress:
 *
 *   <pro-scroll-story #story [steps]="steps">
 *     <my-product [progress]="story.progress()" />
 *   </pro-scroll-story>
 *
 * Under reduced motion it becomes a plain list beside a static visual.
 */
@Component({
  selector: 'pro-scroll-story',
  exportAs: 'proScrollStory',
  imports: [MotionScrollDirective, ProEyebrowComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .track { position: relative; }
    .stage { position: sticky; top: 0; height: 100vh; max-height: 1000px; display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 48px; align-items: center;
      max-width: 1180px; margin: 0 auto; padding: 64px 24px 24px; box-sizing: border-box; }
    .stack { display: grid; margin-top: 24px; }
    .caption { grid-area: 1 / 1; }
    .caption:not(:first-child) { opacity: 0; }
    .meta { font-family: var(--pro-font-mono); font-size: 13px; color: var(--pro-accent-ink); }
    h3 { margin-top: 12px; font-size: clamp(32px, 4.4vw, 56px); line-height: 1; letter-spacing: -0.04em; font-weight: 650; }
    p { margin-top: 16px; max-width: 440px; font-size: 18px; line-height: 1.6; color: var(--pro-muted); }
    ol { list-style: none; margin: 40px 0 0; padding: 0; display: flex; gap: 8px; }
    li { height: 3px; width: 32px; border-radius: 2px; background: var(--pro-border-strong); transition: background .3s, width .3s; }
    li.on { width: 56px; background: var(--pro-fg); }
    .visual { position: relative; height: 100%; max-height: 640px; display: grid; place-items: center; }
    .story-ring { width: min(320px, 70%); transform: rotate(-90deg); }
    .story-ring circle { fill: none; stroke: var(--pro-border); stroke-width: 6; }
    .story-ring .fill { stroke: var(--pro-accent); stroke-dasharray: 1; stroke-linecap: round; }
    .story-ring text { transform: rotate(90deg); transform-origin: 100px 100px; font-size: 44px; font-weight: 650; fill: var(--pro-fg); letter-spacing: -0.04em; }
    :host(.is-static) .track { height: auto !important; }
    :host(.is-static) .stage { position: static; height: auto; max-height: none; }
    :host(.is-static) .stack { gap: 40px; }
    :host(.is-static) .caption { grid-area: auto; opacity: 1; }
    :host(.is-static) ol { display: none; }
    @media (max-width: 860px) {
      .stage { grid-template-columns: 1fr; grid-template-rows: auto 1fr; gap: 16px; padding-top: 88px; align-items: start; }
      .visual { order: -1; max-height: 44vh; }
      h3 { font-size: 30px; } p { font-size: 16px; }
    }
  `],
  host: { '[class.is-static]': 'reduced' },
  template: `
    <div class="track" #track motionScroll #tracker="motionScroll" [scrollOffset]="through" [style.height.vh]="steps().length * stepLength()">
      <div class="stage">
        <div>
          @if (eyebrow()) { <pro-eyebrow>{{ eyebrow() }}</pro-eyebrow> }
          <div class="stack">
            @for (s of steps(); track s.title; let i = $index) {
              <div class="caption" [motionScroll]="captions()[i].keys" [scrollTransition]="captions()[i].transition"
                [scrollTarget]="track" [scrollOffset]="through">
                @if (s.meta) { <span class="meta">{{ s.meta }}</span> }
                <h3>{{ s.title }}</h3>
                <p>{{ s.text }}</p>
              </div>
            }
          </div>
          <ol aria-hidden="true">
            @for (s of steps(); track s.title; let i = $index) { <li [class.on]="i === active()"></li> }
          </ol>
        </div>
        <div class="visual">
          <ng-content>
            <!-- Shown when nothing is projected: a ring that fills with the story -->
            <svg class="story-ring" viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="90" pathLength="1" />
              <circle class="fill" cx="100" cy="100" r="90" pathLength="1" [style.stroke-dashoffset]="1 - progress()" />
              <text x="100" y="114" text-anchor="middle">0{{ active() + 1 }}</text>
            </svg>
          </ng-content>
        </div>
      </div>
    </div>
  `,
})
export class ProScrollStoryComponent {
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
