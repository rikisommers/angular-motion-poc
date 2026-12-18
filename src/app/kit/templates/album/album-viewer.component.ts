import { ChangeDetectionStrategy, Component, ElementRef, afterNextRender, effect, inject, input, output, signal, untracked, viewChild } from '@angular/core';
import { MotionAnimationService, MotionLayoutDirective, MotionPanDirective, PanInfo } from '@hilux/ngx-motion';
import { prefersReducedMotion } from '../../shared/kit-page';
import { AlbumPhotoComponent } from './album-photo.component';
import { Photo } from './album-data';

const GROW = { type: 'spring', stiffness: 260, damping: 30 };

/**
 * The lightbox. Its frame shares the photo's layout id with the grid cell, so
 * it grows out of the thumbnail and, when closed, the thumbnail flies back
 * from it. Swipe or drag sideways (or arrow keys, handled by the page) to
 * move through the photos; the picture slides inside the frame.
 */
@Component({
  selector: 'album-viewer',
  imports: [AlbumPhotoComponent, MotionLayoutDirective, MotionPanDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'dialog', 'aria-modal': 'true', '[attr.aria-label]': 'photo().title', '(click)': 'onBackdrop($event)' },
  styleUrl: './album-viewer.component.scss',
  templateUrl: './album-viewer.component.html',
})
export class AlbumViewerComponent {
  readonly photo = input.required<Photo>();
  readonly index = input(0);
  readonly total = input(0);
  readonly fav = input(false);
  /** Direction of the last step, so the new picture slides in from that side. */
  readonly direction = input(0);
  readonly closed = output<void>();
  readonly step = output<number>();
  readonly toggleFav = output<void>();

  protected readonly grow = GROW;
  protected readonly drag = signal(0);
  private readonly slide = viewChild.required<ElementRef<HTMLElement>>('slide');
  private readonly closeBtn = viewChild.required<ElementRef<HTMLElement>>('closeBtn');
  private readonly motion = inject(MotionAnimationService);
  private readonly reduced = prefersReducedMotion();

  constructor() {
    afterNextRender(() => this.closeBtn().nativeElement.focus({ preventScroll: true }));
    // A new photo slides in from the side it came from
    let first = true;
    effect(() => {
      this.photo();
      const dir = untracked(this.direction);
      if (first) { first = false; return; }
      this.drag.set(0);
      if (this.reduced || !dir) return;
      this.motion.animate(this.slide().nativeElement, { x: [dir * 80, 0], opacity: [0, 1] }, { type: 'spring', stiffness: 320, damping: 32 });
    });
  }

  protected onPan(e: PanInfo) { this.drag.set(e.offset.x); }

  protected onPanEnd(e: PanInfo) {
    const go = e.offset.x < -80 || e.velocity.x < -500 ? 1 : e.offset.x > 80 || e.velocity.x > 500 ? -1 : 0;
    this.drag.set(0);
    if (go) this.step.emit(go);
  }

  protected onBackdrop(e: MouseEvent) {
    if (e.target === e.currentTarget) this.closed.emit();
  }
}
