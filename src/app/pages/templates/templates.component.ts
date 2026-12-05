import {
  ChangeDetectionStrategy, Component, ElementRef, OnDestroy, PLATFORM_ID, afterNextRender, computed, inject, signal, viewChildren,
} from '@angular/core';
import { isPlatformBrowser, NgComponentOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { MotionOneDirective } from 'ngx-motion';
import { ProPageDirective, ProTheme, ProThemeService } from '../../pro/shared/pro-page';
import { ProBadgeComponent, ProButtonComponent, ProChoiceChipsComponent, ProSegment, ProSegmentedComponent } from '../../pro/ui';
import { ProWhenVisibleDirective } from '../../pro/shared/when-visible.directive';
import { COMPONENTS, ProBlock, SECTIONS, TEMPLATES } from '../../pro/registry';

type Tab = 'templates' | 'sections' | 'components';

/**
 * The Templates area: full page templates, drop-in sections and premium
 * components, all live. Pro items are tagged; nothing is gated yet.
 */
@Component({
  selector: 'app-templates',
  imports: [RouterLink, NgComponentOutlet, MotionOneDirective, ProPageDirective, ProWhenVisibleDirective,
    ProBadgeComponent, ProButtonComponent, ProChoiceChipsComponent, ProSegmentedComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './templates.component.html',
  styleUrl: './templates.component.scss',
})
export class TemplatesComponent implements OnDestroy {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly thumbs = viewChildren<ElementRef<HTMLElement>>('thumb');
  private resize?: ResizeObserver;
  private readonly sanitizer = inject(DomSanitizer);

  readonly themes = inject(ProThemeService);
  /**
   * Theme the previews render in. The gallery chrome stays dark; templates
   * and live thumbnails follow the same stored choice, so opening one keeps it.
   */
  readonly previewTheme = computed<ProTheme>(() => this.themes.choice() ?? 'dark');
  readonly themeOptions: ProSegment<ProTheme>[] = [{ value: 'dark', label: 'Dark' }, { value: 'light', label: 'Light' }];

  readonly templates = TEMPLATES;
  readonly components = COMPONENTS;
  readonly tabs: { id: Tab; label: string; count: number }[] = [
    { id: 'templates', label: 'Templates', count: TEMPLATES.length },
    { id: 'sections', label: 'Sections', count: SECTIONS.length },
    { id: 'components', label: 'Components', count: COMPONENTS.length },
  ];
  readonly tab = signal<Tab>('templates');
  readonly tabIndex = computed(() => this.tabs.findIndex(t => t.id === this.tab()));

  readonly categories = ['All', ...new Set(SECTIONS.map(s => s.category))];
  readonly category = signal('All');
  readonly sections = computed(() =>
    this.category() === 'All' ? SECTIONS : SECTIONS.filter(s => s.category === this.category()));

  /** Live thumbnails render the template at desktop width and scale it down. */
  readonly thumbScale = signal(0.5);
  readonly thumbWidth = 1440;

  /** Bumped to re-mount a component demo so it plays again. */
  readonly replays = signal<Record<string, number>>({});

  constructor() {
    afterNextRender(() => {
      this.resize = new ResizeObserver(entries => {
        const w = entries[0]?.contentRect.width;
        if (w) this.thumbScale.set(w / this.thumbWidth);
      });
      const first = this.thumbs()[0]?.nativeElement;
      if (first) this.resize.observe(first);
    });
  }

  select(tab: Tab) {
    this.tab.set(tab);
    if (tab === 'templates' && this.isBrowser) {
      // The thumbnail is re-created with the tab; observe the new one
      queueMicrotask(() => setTimeout(() => {
        const el = this.thumbs()[0]?.nativeElement;
        if (el && this.resize) { this.resize.disconnect(); this.resize.observe(el); }
      }));
    }
  }

  replay(block: ProBlock) {
    this.replays.update(r => ({ ...r, [block.id]: (r[block.id] ?? 0) + 1 }));
  }

  replayKey(block: ProBlock) {
    return this.replays()[block.id] ?? 0;
  }

  /** Same-origin route rendered live in the thumbnail. */
  readonly frameSrc: Record<string, SafeResourceUrl> = Object.fromEntries(
    TEMPLATES.map(t => [t.id, this.sanitizer.bypassSecurityTrustResourceUrl(t.route.replace(/^\//, ''))]));

  sectionTitles(ids: string[]) {
    return ids.map(id => SECTIONS.find(s => s.id === id)?.title ?? id);
  }

  ngOnDestroy() {
    this.resize?.disconnect();
  }
}
