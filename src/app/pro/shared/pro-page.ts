import { Directive, OnDestroy, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
// Motion's global switch. With skipAnimations on, every animation (including
// infinite loops) jumps straight to its final keyframe.
import { MotionGlobalConfig } from 'motion-utils';

/** True in the browser when the visitor asked the OS for less motion. */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' &&
    !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

let scopes = 0;

/**
 * Put `proPage` on the root of a Pro page or preview. It:
 * - applies the `.pro` theme tokens;
 * - while mounted, makes every ngx-motion animation land on its end state
 *   instantly when the visitor prefers reduced motion (timer-driven effects
 *   such as typewriter or scramble check prefersReducedMotion() themselves);
 * - keeps in-page links (`#pricing`) scrolling within the page instead of
 *   resolving against <base href> and leaving the route, and makes the
 *   template's placeholder `#` links inert.
 */
@Directive({
  selector: '[proPage]',
  host: { class: 'pro', '(click)': 'onClick($event)' },
})
export class ProPageDirective implements OnInit, OnDestroy {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private active = false;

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
