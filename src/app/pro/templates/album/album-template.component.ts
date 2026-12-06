import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MotionIfDirective, MotionLayoutDirective, MotionOneDirective } from 'ngx-motion';
import { ProPageDirective } from '../../shared/pro-page';
import { ProBrandComponent, ProThemeToggleComponent } from '../../ui';
import { AlbumPhotoComponent } from './album-photo.component';
import { AlbumViewerComponent } from './album-viewer.component';
import { PHOTOS, PLACES, Photo, Place } from './album-data';

type Filter = 'All' | Place | 'Favourites';
type Density = 'S' | 'M' | 'L';
const COLUMNS: Record<Density, [desktop: number, phone: number]> = { S: [6, 3], M: [4, 2], L: [3, 1] };
const SPRING = { type: 'spring', stiffness: 300, damping: 32 };

/**
 * "Album": a photo library. Filters and grid density re-flow the grid with
 * motionLayout (cells glide and resize, corners stay round); the selected
 * filter's pill slides with motionLayoutId. Open a photo and it grows out of
 * its cell into the lightbox (a shared motionLayoutId); browse with arrows or
 * a swipe, and on close it flies back into the grid.
 */
@Component({
  selector: 'pro-album-template',
  imports: [ProPageDirective, ProBrandComponent, ProThemeToggleComponent, MotionLayoutDirective, MotionIfDirective, MotionOneDirective,
    AlbumPhotoComponent, AlbumViewerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    .page { min-height: 100vh; --pro-accent: #fb7185; --pro-accent-fg: #1a0b0f; }
    header { position: sticky; top: 0; z-index: 10; display: flex; align-items: center; gap: 16px; padding: 16px 32px;
      background: color-mix(in srgb, var(--pro-bg) 85%, transparent); backdrop-filter: blur(12px); }
    .spacer { flex: 1; }
    .intro { padding: 32px 32px 8px; display: flex; align-items: flex-end; gap: 24px; flex-wrap: wrap; }
    h1 { font-size: clamp(32px, 5vw, 56px); line-height: 1; font-weight: 650; letter-spacing: -.04em; }
    .sub { color: var(--pro-muted); font-size: 15px; margin-top: 10px; }
    .tools { display: flex; align-items: center; gap: 12px; padding: 16px 32px; flex-wrap: wrap; }
    .chips, .density { display: flex; gap: 4px; padding: 4px; border-radius: 999px; background: var(--pro-surface); overflow-x: auto; }
    .chips button, .density button { position: relative; height: 34px; padding: 0 14px; border: 0; border-radius: 999px; background: none;
      color: var(--pro-muted); font-size: 14px; white-space: nowrap; cursor: pointer; transition: color .2s; }
    .chips button[aria-pressed='true'], .density button[aria-pressed='true'] { color: var(--pro-bg); }
    .pill { position: absolute; inset: 0; border-radius: 999px; background: var(--pro-fg); }
    .chips span, .density span { position: relative; }
    .density { margin-left: auto; }
    .grid { display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); gap: 12px; padding: 8px 32px 64px; }
    .cell { position: relative; aspect-ratio: 4 / 3; border-radius: 14px; overflow: hidden; background: var(--pro-surface);
      animation: album-in .5s cubic-bezier(.22, 1, .36, 1) both; animation-delay: var(--delay, 0s); }
    .cell.motion-layout-animating { z-index: 2; }
    @keyframes album-in { from { opacity: 0; scale: .92; } }
    .open { display: block; width: 100%; height: 100%; padding: 0; border: 0; background: none; cursor: zoom-in; }
    .open:focus-visible { outline: 3px solid var(--pro-accent); outline-offset: -3px; }
    .cap { position: absolute; left: 0; right: 0; bottom: 0; padding: 28px 12px 10px; font-size: 13px; color: #fff; pointer-events: none;
      background: linear-gradient(transparent, rgba(0, 0, 0, .55)); opacity: 0; transition: opacity .25s; }
    .cell:hover .cap, .cell:focus-within .cap { opacity: 1; }
    .fav { position: absolute; top: 8px; right: 8px; width: 32px; height: 32px; border-radius: 50%; border: 0; font-size: 16px; cursor: pointer;
      background: rgba(0, 0, 0, .35); color: #fff; opacity: 0; transition: opacity .2s, transform .2s; }
    .cell:hover .fav, .fav:focus-visible, .fav[aria-pressed='true'] { opacity: 1; }
    .fav[aria-pressed='true'] { color: #fb7185; }
    .fav:active { transform: scale(.85); }
    .empty { grid-column: 1 / -1; padding: 64px 0; text-align: center; color: var(--pro-muted); }
    .backdrop { position: fixed; inset: 0; z-index: 50; background: rgba(9, 9, 11, .94); }
    @media (max-width: 640px) {
      header, .intro, .tools { padding-left: 16px; padding-right: 16px; }
      .grid { --cols: var(--cols-phone) !important; gap: 6px; padding: 8px 16px 48px; }
      .cell { border-radius: 10px; }
      .density { margin-left: 0; }
    }
    @media (prefers-reduced-motion: reduce) { .cell { animation: none; } }
  `],
  template: `
    <div class="page" proPage="dark">
      <header>
        <pro-brand name="Album" />
        <span class="spacer"></span>
        <pro-theme-toggle />
      </header>

      <section class="intro">
        <div>
          <h1>Library</h1>
          <p class="sub">{{ shown().length }} {{ shown().length === 1 ? 'photo' : 'photos' }} · Aotearoa, 2026</p>
        </div>
      </section>

      <div class="tools">
        <div class="chips" role="group" aria-label="Filter photos">
          @for (f of filters; track f) {
            <button type="button" [attr.aria-pressed]="filter() === f" (click)="filter.set(f)">
              @if (filter() === f) { <i class="pill" motionLayoutId="album-filter" [layoutTransition]="spring"></i> }
              <span>{{ f === 'Favourites' ? '♥ ' + f : f }}</span>
            </button>
          }
        </div>
        <div class="density" role="group" aria-label="Grid size">
          @for (d of densities; track d) {
            <button type="button" [attr.aria-pressed]="density() === d" [attr.aria-label]="label(d)" (click)="density.set(d)">
              @if (density() === d) { <i class="pill" motionLayoutId="album-density" [layoutTransition]="spring"></i> }
              <span>{{ d }}</span>
            </button>
          }
        </div>
      </div>

      <div class="grid" [style.--cols]="cols()[0]" [style.--cols-phone]="cols()[1]">
        @for (p of shown(); track p.id; let i = $index) {
          <div class="cell" [motionLayoutId]="'photo-' + p.id" [layoutTransition]="spring" [style.--delay]="entering() ? i * 0.03 + 's' : null">
            <button class="open" type="button" [attr.data-id]="p.id" [attr.aria-label]="'Open ' + p.title" (click)="open(p)">
              <album-photo [photo]="p" />
            </button>
            <span class="cap" motionLayoutCorrect>{{ p.title }}</span>
            <button class="fav" type="button" motionLayoutCorrect [attr.aria-pressed]="favs().has(p.id)"
              [attr.aria-label]="(favs().has(p.id) ? 'Remove ' : 'Add ') + p.title + (favs().has(p.id) ? ' from' : ' to') + ' favourites'"
              (click)="toggleFav(p.id)">{{ favs().has(p.id) ? '♥' : '♡' }}</button>
          </div>
        } @empty {
          <p class="empty">No photos here yet. Tap ♡ on a photo to add it.</p>
        }
      </div>

      <div *motionIf="!!current()">
        <div class="backdrop" motionone [initial]="{ opacity: 0 }" [animate]="{ opacity: 1 }" [exit]="{ opacity: 0 }"
          [transition]="{ duration: 0.3 }"></div>
      </div>
      @if (current(); as p) {
        <album-viewer [photo]="p" [index]="index()" [total]="shown().length" [fav]="favs().has(p.id)" [direction]="dir()"
          (closed)="close()" (step)="step($event)" (toggleFav)="toggleFav(p.id)" />
      }
    </div>
  `,
})
export class AlbumTemplateComponent {
  protected readonly filters: Filter[] = ['All', ...PLACES, 'Favourites'];
  protected readonly densities: Density[] = ['S', 'M', 'L'];
  protected readonly spring = SPRING;

  protected readonly filter = signal<Filter>('All');
  protected readonly density = signal<Density>('M');
  protected readonly favs = signal(new Set(['p2', 'p7', 'p11', 'p16', 'p21']));
  protected readonly current = signal<Photo | null>(null);
  protected readonly dir = signal(0);
  /** Stagger the cells in on the first visit only. */
  protected readonly entering = signal(true);

  protected readonly cols = computed(() => COLUMNS[this.density()]);
  protected readonly shown = computed(() => {
    const f = this.filter(), favs = this.favs();
    return PHOTOS.filter(p => f === 'All' || (f === 'Favourites' ? favs.has(p.id) : p.place === f));
  });
  protected readonly index = computed(() => this.shown().findIndex(p => p.id === this.current()?.id));

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    setTimeout(() => this.entering.set(false), 1500);
    // Keys while the lightbox is open; capture, so the template pager doesn't also take Esc
    const keys = (e: KeyboardEvent) => {
      if (!this.current()) return;
      const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (e.key !== 'Escape' && !step) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (step) this.step(step); else this.close();
    };
    window.addEventListener('keydown', keys, true);
    inject(DestroyRef).onDestroy(() => window.removeEventListener('keydown', keys, true));
  }

  protected label(d: Density) { return { S: 'Small tiles', M: 'Medium tiles', L: 'Large tiles' }[d]; }

  protected open(p: Photo) { this.dir.set(0); this.current.set(p); }

  protected close() {
    const id = this.current()?.id;
    this.current.set(null);
    // Back to the photo's cell
    setTimeout(() => this.host.querySelector<HTMLElement>(`.open[data-id="${id}"]`)?.focus({ preventScroll: true }));
  }

  protected step(by: number) {
    const list = this.shown();
    if (!list.length) return;
    const i = (this.index() + by + list.length) % list.length;
    this.dir.set(by);
    this.current.set(list[i]);
  }

  protected toggleFav(id: string) {
    this.favs.update(s => {
      const next = new Set(s);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }
}
