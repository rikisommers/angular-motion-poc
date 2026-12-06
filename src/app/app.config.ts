import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { ActivatedRouteSnapshot, TitleStrategy, provideRouter, withViewTransitions } from '@angular/router';
import { SeoTitleStrategy } from './seo.strategy';

import { routes } from './app.routes';

/**
 * The route in this chain that animates its own page changes: the routing
 * example, or a route with `data.ownTransitions` (multi-page templates).
 */
function transitionOwner(route: ActivatedRouteSnapshot): string | null {
  for (let r: ActivatedRouteSnapshot | null = route.root; r; r = r.firstChild) {
    const path = r.routeConfig?.path;
    if (path === 'examples/routing' || path === 'examples/routing-page') return 'examples/routing';
    if (r.routeConfig?.data?.['ownTransitions']) return path ?? null;
  }
  return null;
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withViewTransitions({
      // Within the routing example or a multi-page template, the pages animate
      // themselves; a page-wide crossfade on top would fight it
      onViewTransitionCreated: ({ transition, from, to }) => {
        const owner = transitionOwner(from);
        if (owner && owner === transitionOwner(to)) {
          // Make the page-wide crossfade instant (see styles.scss). skipTransition()
          // would reject promises the router itself awaits and log AbortErrors.
          const root = document.documentElement;
          root.classList.add('vt-instant');
          transition.finished.finally(() => root.classList.remove('vt-instant'));
        }
      }
    })),
    { provide: TitleStrategy, useClass: SeoTitleStrategy }
  ]
};
