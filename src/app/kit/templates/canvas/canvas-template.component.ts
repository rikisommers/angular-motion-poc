import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, Injector, afterNextRender, computed, inject, signal, viewChild,
} from '@angular/core';
import { MotionAnimationService, MotionMagneticDirective } from '@hilux/ngx-motion';
import { KitPageDirective, prefersReducedMotion } from '../../shared/kit-page';
import { InfiniteGridSelection, KitInfiniteGridComponent } from '../../components/infinite-grid.component';
import { KitBrandComponent, KitButtonComponent, KitEyebrowComponent, KitThemeToggleComponent } from '../../ui';
import { CanvasArtComponent } from './canvas-art.component';
import { EXHIBITION, WORKS, Work } from './canvas-data';

const SPRING = { type: 'spring', stiffness: 240, damping: 30, mass: 0.9 };

/**
 * "Canvas": an online exhibition on an endless grid. Pan in any direction
 * (wheel, trackpad, drag with inertia, arrow keys); the 30 works repeat
 * forever. Choosing one flies it from its tile into a detail view, and closing
 * flies it back to the nearest tile showing that work.
 */
@Component({
  selector: 'kit-canvas-template',
  imports: [
    KitPageDirective, MotionMagneticDirective, KitInfiniteGridComponent, KitBrandComponent, KitButtonComponent, KitEyebrowComponent, KitThemeToggleComponent,
    CanvasArtComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './canvas-template.component.scss',
  templateUrl: './canvas-template.component.html',
})
export class CanvasTemplateComponent {
  readonly works = WORKS;
  readonly exhibition = EXHIBITION;
  readonly describe = (w: Work) => `${w.title}, ${w.artist}`;

  private readonly motion = inject(MotionAnimationService);
  private readonly injector = inject(Injector);
  private readonly reduced = prefersReducedMotion();
  private readonly grid = viewChild.required(KitInfiniteGridComponent);
  private readonly frame = viewChild<ElementRef<HTMLElement>>('frame');
  private readonly info = viewChild<ElementRef<HTMLElement>>('info');
  private readonly backdrop = viewChild<ElementRef<HTMLElement>>('backdrop');
  private readonly closeBtn = viewChild<ElementRef<HTMLElement>>('closeBtn');

  /** The open work, and the tile it came from. */
  readonly open = signal<{ work: Work; index: number; from: DOMRect } | null>(null);
  /** Tile hidden while its work is "out" in the detail view. */
  readonly hiddenKey = signal<string | null>(null);
  private closing = false;

  private readonly width = signal(1440);
  readonly tile = computed(() => (this.width() < 640 ? { w: 150, h: 188, gap: 16 } : { w: 260, h: 325, gap: 28 }));

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const resize = () => this.width.set(window.innerWidth);
      resize();
      window.addEventListener('resize', resize);
      // Capture phase: handled before page-level shortcuts (Esc also returns to the template grid)
      const keys = (e: KeyboardEvent) => {
        if (!this.open()) return;
        const action = { Escape: () => this.close(), ArrowLeft: () => this.step(-1), ArrowRight: () => this.step(1) }[e.key];
        if (!action) return;
        e.preventDefault();
        e.stopPropagation();
        action();
      };
      document.addEventListener('keydown', keys, true);
      destroyRef.onDestroy(() => { window.removeEventListener('resize', resize); document.removeEventListener('keydown', keys, true); });
    });
  }

  pad(n: number) {
    return String(n).padStart(2, '0');
  }

  show(sel: InfiniteGridSelection<Work>) {
    if (this.open()) return;
    this.hiddenKey.set(sel.key);
    this.open.set({ work: sel.item, index: sel.index, from: sel.rect });
    afterNextRender(() => this.flyIn(sel.rect), { injector: this.injector });
  }

  step(dir: number) {
    const o = this.open();
    if (!o || this.closing) return;
    const index = (o.index + dir + this.works.length) % this.works.length;
    this.open.set({ ...o, work: this.works[index], index });
    afterNextRender(() => {
      const frame = this.frame()?.nativeElement;
      if (frame && !this.reduced) this.motion.animate(frame.firstElementChild, { opacity: [0, 1], scale: [1.04, 1] }, { duration: 0.45, ease: [0.22, 1, 0.36, 1] });
      this.revealInfo(0);
    }, { injector: this.injector });
  }

  async close() {
    const o = this.open();
    if (!o || this.closing) return;
    this.closing = true;
    const frame = this.frame()?.nativeElement;
    // Fly back to the nearest tile showing the work now on screen (it may have changed with prev/next)
    const target = this.grid().tileFor(o.index);
    if (target) this.hiddenKey.set(target.key);
    if (frame && !this.reduced) {
      const fade = { duration: 0.25, ease: 'easeOut' };
      this.motion.animate(this.info()!.nativeElement.children, { opacity: 0 }, fade);
      this.motion.animate(this.backdrop()!.nativeElement, { opacity: 0 }, { duration: 0.4, ease: 'easeOut' });
      this.motion.animate(this.closeBtn()!.nativeElement, { opacity: 0 }, fade);
      const flight = target
        ? this.motion.animate(frame, this.flip(target.rect, frame.getBoundingClientRect(), false), SPRING)
        : this.motion.animate(frame, { opacity: 0, scale: 0.9 }, { duration: 0.3 });
      await flight;
    }
    this.open.set(null);
    this.hiddenKey.set(null);
    this.closing = false;
    this.grid().focusHost();
  }

  private flyIn(from: DOMRect) {
    const frame = this.frame()?.nativeElement;
    if (!frame) return;
    this.closeBtn()?.nativeElement.focus({ preventScroll: true });
    if (this.reduced) return;
    this.motion.animate(frame, this.flip(from, frame.getBoundingClientRect(), true), SPRING);
    this.motion.animate(this.backdrop()!.nativeElement, { opacity: [0, 1] }, { duration: 0.4, ease: 'easeOut' });
    this.motion.animate(this.closeBtn()!.nativeElement, { opacity: [0, 1] }, { duration: 0.3, delay: 0.2 });
    this.revealInfo(0.15);
  }

  /** Keyframes moving the frame between a tile's rect and its own (FLIP: transform only). */
  private flip(tile: DOMRect, own: DOMRect, inward: boolean) {
    const out = { x: tile.left - own.left, y: tile.top - own.top, scaleX: tile.width / own.width, scaleY: tile.height / own.height };
    const home = { x: 0, y: 0, scaleX: 1, scaleY: 1 };
    const [a, b] = inward ? [out, home] : [home, out];
    return { x: [a.x, b.x], y: [a.y, b.y], scaleX: [a.scaleX, b.scaleX], scaleY: [a.scaleY, b.scaleY] };
  }

  private revealInfo(delay: number) {
    const info = this.info()?.nativeElement;
    if (!info || this.reduced) return;
    this.motion.animate(info.children, { opacity: [0, 1], y: [16, 0] },
      { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: this.motion.stagger(0.05, { startDelay: delay }) });
  }
}
