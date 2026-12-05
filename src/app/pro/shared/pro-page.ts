import { Directive, Injectable, OnDestroy, OnInit, PLATFORM_ID, computed, inject, input, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
// Motion's global switch. With skipAnimations on, every animation (including
// infinite loops) jumps straight to its final keyframe.
import { MotionGlobalConfig } from 'motion-utils';

export type ProTheme = 'dark' | 'light';

/** True in the browser when the visitor asked the OS for less motion. */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' &&
    !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

const STORAGE_KEY = 'pro-theme';

/**
 * The visitor's explicit light/dark choice, if they made one. Stored, and kept
 * in sync across tabs and iframes (the gallery's live thumbnails follow it).
 * With no choice, each page uses its own default (see proPage).
 */
@Injectable({ providedIn: 'root' })
export class ProThemeService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  readonly choice = signal<ProTheme | null>(null);

  constructor() {
    if (!this.isBrowser) return;
    this.choice.set(this.read());
    window.addEventListener('storage', e => { if (e.key === STORAGE_KEY) this.choice.set(this.read()); });
  }

  set(theme: ProTheme) {
    this.choice.set(theme);
    try { localStorage.setItem(STORAGE_KEY, theme); } catch { /* private mode */ }
  }

  private read(): ProTheme | null {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      return v === 'light' || v === 'dark' ? v : null;
    } catch { return null; }
  }
}

let scopes = 0;

/**
 * Put `proPage` on the root of a Pro page or preview. It:
 * - applies the `.pro` tokens and the theme (`proPage="light"` sets the page's
 *   default; the visitor's stored choice wins over it);
 * - while mounted, makes every ngx-motion animation land on its end state
 *   instantly when the visitor prefers reduced motion (timer-driven effects
 *   such as typewriter or scramble check prefersReducedMotion() themselves);
 * - keeps in-page links (`#pricing`) scrolling within the page instead of
 *   resolving against <base href> and leaving the route, and makes the
 *   template's placeholder `#` links inert.
 *
 * Descendants (e.g. pro-theme-toggle) inject it to read or flip the theme.
 */
@Directive({
  selector: '[proPage]',
  host: { class: 'pro', '[attr.data-pro-theme]': 'theme()', '(click)': 'onClick($event)' },
})
export class ProPageDirective implements OnInit, OnDestroy {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly themes = inject(ProThemeService);
  private active = false;

  /** This page's theme when the visitor hasn't chosen one. */
  readonly proPage = input<ProTheme | ''>('');
  /** Set false for chrome that must keep its own theme (the gallery page). */
  readonly followChoice = input(true);

  readonly defaultTheme = computed<ProTheme>(() => this.proPage() || 'dark');
  readonly theme = computed<ProTheme>(() =>
    (this.followChoice() ? this.themes.choice() : null) ?? this.defaultTheme());

  toggle() {
    this.themes.set(this.theme() === 'dark' ? 'light' : 'dark');
  }

  ngOnInit() {
    if (!this.isBrowser || !prefersReducedMotion()) return;
    this.active = true;
    scopes++;
    MotionGlobalConfig.skipAnimations = true;
  }

  onClick(event: MouseEvent) {
    const link = (event.target as Element | null)?.closest?.('a[href^="#"]');
    if (!link) return;
    event.preventDefault();
    const id = link.getAttribute('href')!.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  }

  ngOnDestroy() {
    if (!this.active) return;
    if (--scopes === 0) MotionGlobalConfig.skipAnimations = false;
  }
}

/** Runs `fn` once `el` first scrolls into view (browser only). Returns a disposer. */
export function onFirstInView(el: Element, fn: () => void, threshold = 0.3): () => void {
  if (typeof IntersectionObserver === 'undefined') { fn(); return () => {}; }
  const io = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting)) { io.disconnect(); fn(); }
  }, { threshold });
  io.observe(el);
  return () => io.disconnect();
}
