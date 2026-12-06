import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, Injector, afterNextRender, computed, inject, signal, viewChild,
} from '@angular/core';
import { MotionAnimationService, MotionMagneticDirective } from 'ngx-motion';
import { ProPageDirective, prefersReducedMotion } from '../../shared/pro-page';
import { InfiniteGridSelection, ProInfiniteGridComponent } from '../../components/infinite-grid.component';
import { ProBrandComponent, ProButtonComponent, ProEyebrowComponent, ProThemeToggleComponent } from '../../ui';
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
  selector: 'pro-canvas-template',
  imports: [
    ProPageDirective, MotionMagneticDirective, ProInfiniteGridComponent, ProBrandComponent, ProButtonComponent, ProEyebrowComponent, ProThemeToggleComponent,
    CanvasArtComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .canvas { position: relative; height: 100vh; overflow: hidden; }
    pro-infinite-grid { position: absolute; inset: 0; }
    .tile-art { display: block; position: relative; width: 100%; height: 100%; }
    .cap { position: absolute; left: 0; right: 0; bottom: 0; padding: 28px 14px 12px; display: grid; gap: 2px; text-align: left; font-size: 13px; color: #fff;
      background: linear-gradient(transparent, rgba(0, 0, 0, .55)); opacity: 0; transform: translateY(6px); transition: opacity .3s, transform .3s; }
    .cap b { font-size: 15px; font-weight: 600; }
    .tile-art:hover .cap { opacity: 1; transform: none; }

    .top { position: absolute; inset: 0 0 auto; z-index: 5; display: flex; align-items: center; gap: 16px; padding: 20px 24px 40px; pointer-events: none;
      background: linear-gradient(var(--pro-bg) 30%, transparent); }
    .top > * { pointer-events: auto; }
    .sub { font-size: 13px; color: var(--pro-muted); }
    .top pro-theme-toggle { margin-left: auto; }
    .hint { position: absolute; left: 50%; bottom: 28px; z-index: 5; translate: -50% 0; padding: 10px 16px; border-radius: 999px; font-size: 13px; pointer-events: none;
      background: var(--pro-fg); color: var(--pro-bg); box-shadow: var(--pro-shadow); animation: hint 6s ease forwards; white-space: nowrap; }
    @keyframes hint { 0%, 8% { opacity: 0; transform: translateY(8px); } 14%, 80% { opacity: 1; transform: none; } 100% { opacity: 0; } }

    .detail { position: absolute; inset: 0; z-index: 10; }
    .backdrop { position: absolute; inset: 0; background: color-mix(in srgb, var(--pro-bg) 92%, transparent); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
    .layout { position: relative; height: 100%; display: grid; grid-template-columns: auto minmax(0, 380px); gap: 56px; align-items: center; justify-content: center;
      padding: 88px 48px 48px; box-sizing: border-box; pointer-events: none; }
    .layout > * { pointer-events: auto; }
    .frame { width: min(44vw, calc((100vh - 160px) * 0.8)); aspect-ratio: 4 / 5; border-radius: 12px; overflow: hidden; box-shadow: var(--pro-shadow);
      transform-origin: 0 0; }
    .info { display: grid; gap: 16px; }
    .info h2 { font-size: clamp(36px, 4vw, 56px); line-height: 1; letter-spacing: -0.04em; font-weight: 650; }
    .artist { font-size: 18px; color: var(--pro-muted); }
    dl { margin: 8px 0 0; display: grid; grid-template-columns: auto 1fr; gap: 6px 20px; font-size: 14px; }
    dt { color: var(--pro-subtle); } dd { margin: 0; }
    .note { font-size: 16px; line-height: 1.6; color: var(--pro-muted); }
    .nav { display: flex; gap: 8px; margin-top: 8px; }
    .close { position: absolute; top: 20px; right: 24px; z-index: 2; width: 44px; height: 44px; border-radius: 50%; border: 1px solid var(--pro-border-strong);
      background: var(--pro-surface); color: var(--pro-fg); font-size: 22px; line-height: 1; cursor: pointer; display: grid; place-items: center; }
    .close:hover { border-color: var(--pro-fg); }
    @media (max-width: 820px) {
      .layout { grid-template-columns: 1fr; align-content: start; justify-items: center; gap: 24px; padding: 80px 24px 96px; overflow-y: auto; }
      .frame { width: min(72vw, 46vh); }
      .info { max-width: 420px; }
      .sub { display: none; }
    }
  `],
  template: `
    <div class="canvas" proPage="light">
      <header class="top">
        <pro-brand [name]="exhibition" />
        <span class="sub">{{ works.length }} works · drag or scroll in any direction</span>
        <pro-theme-toggle />
      </header>

      <pro-infinite-grid label="Exhibition" [items]="works" [describe]="describe" [activeKey]="hiddenKey()" [locked]="!!open()"
        [tileWidth]="tile().w" [tileHeight]="tile().h" [gap]="tile().gap" (select)="show($event)">
        <ng-template let-work>
          <span class="tile-art"><canvas-art [work]="work" /><span class="cap"><b>{{ work.title }}</b>{{ work.artist }}</span></span>
        </ng-template>
      </pro-infinite-grid>

      <div class="hint" aria-hidden="true">Drag, scroll or use the arrow keys</div>

      @if (open(); as o) {
        <div class="detail" role="dialog" aria-modal="true" aria-labelledby="canvas-work-title">
          <div class="backdrop" #backdrop (click)="close()"></div>
          <button class="close" #closeBtn type="button" aria-label="Close" (click)="close()" [motionMagnetic]="0.4">×</button>
          <div class="layout">
            <div class="frame" #frame>
              @for (w of [o.work]; track w.id) { <canvas-art [work]="w" /> }
            </div>
            <div class="info" #info>
              @for (w of [o.work]; track w.id) {
                <pro-eyebrow>{{ pad(o.index + 1) }} / {{ works.length }}</pro-eyebrow>
                <h2 id="canvas-work-title">{{ w.title }}</h2>
                <span class="artist">{{ w.artist }}</span>
                <dl><dt>Year</dt><dd>{{ w.year }}</dd><dt>Medium</dt><dd>{{ w.medium }}</dd></dl>
                <p class="note">{{ w.note }}</p>
                <div class="nav">
                  <button proButton="secondary" size="sm" type="button" (click)="step(-1)" [motionMagnetic]="0.25">← Previous</button>
                  <button proButton="secondary" size="sm" type="button" (click)="step(1)" [motionMagnetic]="0.25">Next →</button>
                </div>
              }
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class CanvasTemplateComponent {
  readonly works = WORKS;
  readonly exhibition = EXHIBITION;
  readonly describe = (w: Work) => `${w.title}, ${w.artist}`;

  private readonly motion = inject(MotionAnimationService);
  private readonly injector = inject(Injector);
  private readonly reduced = prefersReducedMotion();
  private readonly grid = viewChild.required(ProInfiniteGridComponent);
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
