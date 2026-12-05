import { RenderMode, ServerRoute } from '@angular/ssr';
import { STUDIO_PROJECTS } from './pro/templates/studio/studio-data';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'templates/studio/work/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => STUDIO_PROJECTS.map(p => ({ slug: p.slug })),
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
