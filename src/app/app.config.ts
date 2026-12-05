import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { ActivatedRouteSnapshot, TitleStrategy, provideRouter, withViewTransitions } from '@angular/router';
import { SeoTitleStrategy } from './seo.strategy';

import { routes } from './app.routes';

function inRoutingExample(route: ActivatedRouteSnapshot): boolean {
  for (let r: ActivatedRouteSnapshot | null = route.root; r; r = r.firstChild) {
    if (r.routeConfig?.path === 'examples/routing' || r.routeConfig?.path === 'examples/routing-page') return true;
  }
  return false;
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withViewTransitions({
      // The routing example animates its own pages; a page-wide crossfade on top would fight it
      onViewTransitionCreated: ({ transition, from, to }) => {
        if (inRoutingExample(from) && inRoutingExample(to)) {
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
