import { RenderMode, ServerRoute } from '@angular/ssr';
import { STUDIO_PROJECTS } from './pro/templates/studio/studio-data';
import { PRODUCTS } from './pro/templates/shop/shop-data';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'templates/studio/work/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => STUDIO_PROJECTS.map(p => ({ slug: p.slug })),
  },
  {
    path: 'templates/shop/p/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => PRODUCTS.map(p => ({ slug: p.slug })),
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
