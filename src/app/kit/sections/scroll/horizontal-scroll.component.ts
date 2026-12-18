import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, computed, inject, input, signal, viewChild,
} from '@angular/core';
import { MotionScrollDirective, SCROLL_THROUGH } from '@hilux/ngx-motion';
import { prefersReducedMotion } from '../../shared/kit-page';
import { KitSectionHeaderComponent } from '../../ui';

export interface HorizontalItem { title: string; text: string; meta?: string; swatch?: string }

/**
 * Vertical scroll drives a horizontal track: the section pins and its cards
 * slide sideways, one pixel across for every pixel down. The section's height
 * is measured from the track, so any number of cards fits. Under reduced
 * motion the track is simply scrollable sideways.
 */
@Component({
  selector: 'kit-horizontal-scroll',
  imports: [MotionScrollDirective, KitSectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-static]': 'reduced' },
  styleUrl: './horizontal-scroll.component.scss',
  templateUrl: './horizontal-scroll.component.html',
})
export class KitHorizontalScrollComponent {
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
