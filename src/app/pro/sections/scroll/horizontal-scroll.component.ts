import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, computed, inject, input, signal, viewChild,
} from '@angular/core';
import { MotionScrollDirective, SCROLL_THROUGH } from 'ngx-motion';
import { prefersReducedMotion } from '../../shared/pro-page';
import { ProSectionHeaderComponent } from '../../ui';

export interface HorizontalItem { title: string; text: string; meta?: string; swatch?: string }

/**
 * Vertical scroll drives a horizontal track: the section pins and its cards
 * slide sideways, one pixel across for every pixel down. The section's height
 * is measured from the track, so any number of cards fits. Under reduced
 * motion the track is simply scrollable sideways.
 */
@Component({
  selector: 'pro-horizontal-scroll',
  imports: [MotionScrollDirective, ProSectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-static]': 'reduced' },
  styles: [`
    :host { display: block; }
    .wrap { position: relative; }
    .stage { position: sticky; top: 0; height: 100vh; max-height: 1000px; overflow: hidden; display: flex; flex-direction: column; justify-content: center;
      gap: 40px; padding: 64px 0 24px; box-sizing: border-box; }
    .head { width: 100%; max-width: 1180px; margin: 0 auto; padding: 0 24px; box-sizing: border-box; }
    .track { display: flex; gap: 20px; width: max-content; padding: 0 max(24px, calc((100% - 1132px) / 2)); }
    article { width: min(380px, 78vw); flex-shrink: 0; display: flex; flex-direction: column; border-radius: var(--pro-radius); overflow: hidden;
      border: 1px solid var(--pro-border); background: var(--pro-surface); }
    .swatch { height: clamp(160px, 28vh, 280px); background: var(--pro-surface-2); }
    .body { padding: 24px; }
    .meta { font-family: var(--pro-font-mono); font-size: 12px; color: var(--pro-subtle); }
    h3 { margin-top: 8px; font-size: 22px; font-weight: 600; letter-spacing: -0.02em; }
    p { margin-top: 8px; font-size: 15px; line-height: 1.55; color: var(--pro-muted); }
    :host(.is-static) .wrap { height: auto !important; }
    :host(.is-static) .stage { position: static; height: auto; max-height: none; overflow-x: auto; }
  `],
  template: `
    <div class="wrap" #wrap [style.height]="reduced ? null : 'calc(100vh + ' + shift() + 'px)'">
      <div class="stage" #stage>
        <pro-section-header class="head" [eyebrow]="eyebrow()" [title]="title()" [subtitle]="subtitle()" />
        <div class="track" #track [motionScroll]="keys()" [scrollTarget]="wrap" [scrollOffset]="through">
          @for (item of items(); track item.title) {
            <article>
              <div class="swatch" [style.background]="item.swatch || null" aria-hidden="true"></div>
              <div class="body">
                @if (item.meta) { <span class="meta">{{ item.meta }}</span> }
                <h3>{{ item.title }}</h3>
                <p>{{ item.text }}</p>
              </div>
            </article>
          }
        </div>
      </div>
    </div>
  `,
})
export class ProHorizontalScrollComponent {
  readonly eyebrow = input('Collection');
  readonly title = input('Scroll down, move across.');
  readonly subtitle = input('');
  readonly items = input<HorizontalItem[]>([
    { meta: '01', title: 'Pinned', text: 'The stage sticks while the section scrolls past.', swatch: 'linear-gradient(135deg, #fff312, #ffb45c)' },
    { meta: '02', title: 'Measured', text: 'Height comes from the track width, so any number of cards fits.', swatch: 'linear-gradient(135deg, #9db4ff, #10141f)' },
    { meta: '03', title: 'Scrubbed', text: 'One pixel across for every pixel down, and it reverses with you.', swatch: 'linear-gradient(135deg, #3ddc84, #1d3a34)' },
    { meta: '04', title: 'Accessible', text: 'Under reduced motion the track is just a sideways scroller.', swatch: 'linear-gradient(135deg, #e4572e, #f1e6d3)' },
    { meta: '05', title: 'Themed', text: 'Cards use the surface tokens, so they follow light and dark.', swatch: 'linear-gradient(135deg, #e9e4f5, #2a2340)' },
  ]);

  readonly through = SCROLL_THROUGH;
  readonly reduced = prefersReducedMotion();
  /** How far the track travels: its overflow beyond the stage. */
  readonly shift = signal(0);
  readonly keys = computed(() => (this.shift() > 0 ? { x: [0, -this.shift()] } : null));

  private readonly stage = viewChild.required<ElementRef<HTMLElement>>('stage');
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (this.reduced) return;
      const measure = () => this.shift.set(Math.max(0, this.track().nativeElement.scrollWidth - this.stage().nativeElement.clientWidth));
      const ro = new ResizeObserver(measure);
      ro.observe(this.stage().nativeElement);
      ro.observe(this.track().nativeElement);
      destroyRef.onDestroy(() => ro.disconnect());
    });
  }
}
