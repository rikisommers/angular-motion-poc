import { RenderMode, ServerRoute } from '@angular/ssr';
import { STUDIO_PROJECTS } from './kit/templates/studio/studio-data';
import { PRODUCTS } from './kit/templates/shop/shop-data';
import { TEMPLATES } from './kit/templates.list';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'templates/code/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => TEMPLATES.map(t => ({ id: t.id })),
  },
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
