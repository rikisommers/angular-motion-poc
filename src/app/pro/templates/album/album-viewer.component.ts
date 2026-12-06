import { ChangeDetectionStrategy, Component, ElementRef, afterNextRender, effect, inject, input, output, signal, untracked, viewChild } from '@angular/core';
import { MotionAnimationService, MotionLayoutDirective, MotionPanDirective, PanInfo } from 'ngx-motion';
import { prefersReducedMotion } from '../../shared/pro-page';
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
  styles: [`
    :host { position: fixed; inset: 0; z-index: 60; display: grid; grid-template-columns: minmax(0, 1fr) 300px; align-items: center; gap: 32px;
      padding: 40px; color: #f4f4f5; }
    .stage { display: grid; place-items: center; min-width: 0; touch-action: pan-y; cursor: grab; }
    .stage.motion-panning { cursor: grabbing; }
    .frame { width: min(100%, calc((100vh - 80px) * 4 / 3)); aspect-ratio: 4 / 3; border-radius: 20px; overflow: hidden; background: #222;
      box-shadow: 0 40px 120px -20px rgba(0, 0, 0, .6); }
    .slide { width: 100%; height: 100%; transition: translate .35s cubic-bezier(.22, 1, .36, 1); }
    .motion-panning .slide { transition: none; }
    aside { display: flex; flex-direction: column; gap: 18px; animation: album-info .5s .15s both cubic-bezier(.22, 1, .36, 1); }
    @keyframes album-info { from { opacity: 0; translate: 16px 0; } }
    .pos { font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: #a1a1aa; }
    h2 { font-size: 30px; line-height: 1.1; font-weight: 600; letter-spacing: -.03em; }
    dl { display: grid; grid-template-columns: 72px 1fr; gap: 8px 12px; font-size: 14px; margin: 0; }
    dt { color: #a1a1aa; } dd { margin: 0; }
    .row { display: flex; gap: 8px; }
    button { height: 40px; padding: 0 16px; border-radius: 999px; border: 1px solid rgba(255, 255, 255, .16); background: rgba(255, 255, 255, .06);
      color: inherit; font-size: 14px; cursor: pointer; transition: background .2s; }
    button:hover { background: rgba(255, 255, 255, .14); }
    button[aria-pressed='true'] { background: #fb7185; border-color: #fb7185; color: #1a0b0f; }
    .close { position: absolute; top: 20px; right: 20px; width: 44px; padding: 0; font-size: 22px; }
    .keys { font-size: 12px; color: #71717a; }
    @media (max-width: 860px) {
      :host { grid-template-columns: 1fr; align-content: center; padding: 72px 16px 24px; gap: 20px; }
      .frame { width: 100%; }
      h2 { font-size: 22px; } dl, .keys { display: none; }
    }
    @media (prefers-reduced-motion: reduce) { aside { animation: none; } .slide { transition: none; } }
  `],
  template: `
    <div class="stage" motionPan="x" (pan)="onPan($event)" (panEnd)="onPanEnd($event)">
      <div class="frame" [motionLayoutId]="'photo-' + photo().id" [layoutTransition]="grow">
        <div #slide class="slide" [style.translate]="drag() ? drag() + 'px 0' : null"><album-photo [photo]="photo()" /></div>
      </div>
    </div>
    <aside>
      <span class="pos">{{ index() + 1 }} of {{ total() }} · {{ photo().place }}</span>
      <h2>{{ photo().title }}</h2>
      <dl>
        <dt>Where</dt><dd>{{ photo().where }}</dd>
        <dt>Taken</dt><dd>{{ photo().date }}</dd>
        <dt>Camera</dt><dd>{{ photo().camera }}</dd>
      </dl>
      <div class="row">
        <button type="button" aria-label="Previous photo" (click)="step.emit(-1)">←</button>
        <button type="button" aria-label="Next photo" (click)="step.emit(1)">→</button>
        <button type="button" [attr.aria-pressed]="fav()" (click)="toggleFav.emit()">{{ fav() ? '♥ Favourite' : '♡ Favourite' }}</button>
      </div>
      <span class="keys">← → or swipe to browse · Esc to close</span>
    </aside>
    <button #closeBtn class="close" type="button" aria-label="Close" (click)="closed.emit()">×</button>
  `,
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
