import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MotionIfDirective, MotionLayoutDirective, MotionOneDirective } from '@hilux/ngx-motion';
import { KitPageDirective } from '../../shared/kit-page';
import { KitBrandComponent, KitThemeToggleComponent } from '../../ui';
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
  selector: 'kit-album-template',
  imports: [KitPageDirective, KitBrandComponent, KitThemeToggleComponent, MotionLayoutDirective, MotionIfDirective, MotionOneDirective,
    AlbumPhotoComponent, AlbumViewerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './album-template.component.scss',
  templateUrl: './album-template.component.html',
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
