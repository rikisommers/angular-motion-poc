import { Injectable, inject, signal } from '@angular/core';
import { CanDeactivateFn } from '@angular/router';

// Kept free of ngx-motion imports: app.routes.ts imports this eagerly.

/** The curtain the Studio shell registers: covers the page, then lifts off it. */
export interface StudioCurtain {
  cover(): Promise<void>;
  reveal(): void;
}

/** Page names shown on the curtain while the route changes. */
function labelFor(url: string): string {
  const path = url.split(/[?#]/)[0];
  const work = path.match(/\/work\/([^/]+)/);
  if (work) return work[1].split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
  if (path.endsWith('/about')) return 'Studio';
  if (path.endsWith('/contact')) return 'Say hello';
  if (path.endsWith('/studio')) return 'Work';
  return '';
}

@Injectable({ providedIn: 'root' })
export class StudioTransition {
  /** Text on the curtain: where you're going. */
  readonly label = signal('');
  curtain: StudioCurtain | null = null;
}

/**
 * canDeactivate for every Studio page: holds the navigation while the curtain
 * covers the page. The shell lifts it again once the new route has rendered.
 * Leaving the template entirely skips the curtain.
 */
export const studioCurtain: CanDeactivateFn<unknown> = async (_page, _route, _current, next) => {
  const state = inject(StudioTransition);
  if (!state.curtain || !next.url.includes('/templates/studio')) return true;
  state.label.set(labelFor(next.url));
  await state.curtain.cover();
  return true;
};
