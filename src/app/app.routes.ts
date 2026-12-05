import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
export const routes: Routes = [
  {
    path: '',
    redirectTo: 'docs', // Redirects to the 'home' path
    pathMatch: 'full'
  },
  {
    path: 'work',
    loadComponent: () => import('./pages/work/work.component').then(m => m.WorkComponent)
  },
  {
    path: 'docs',
    loadComponent: () => import('./pages/docs/docs.component').then(m => m.DocsComponent)
  },
  {
    path: 'features',
    loadComponent: () => import('./pages/features/features.component').then(m => m.FeaturesComponent)
  },
  {
    path: 'examples',
    loadComponent: () => import('./pages/examples/examples.component').then(m => m.ExamplesComponent)
  },
  {
    path: 'examples/basic',
    loadComponent: () => import('./examples/basic-animation/basic-animation-example.component').then(m => m.BasicAnimationExampleComponent)
  },
  {
    path: 'examples/hover',
    loadComponent: () => import('./examples/hover/hover-example.component').then(m => m.HoverExampleComponent)
  },
  {
    path: 'examples/text-animation',
    loadComponent: () => import('./examples/text-animation/text-animation-example.component').then(m => m.TextAnimationExampleComponent)
  },
  {
    path: 'examples/variants',
    loadComponent: () => import('./examples/variants/variants-example.component').then(m => m.VariantsExampleComponent)
  },
  {
    path: 'examples/easings',
    loadComponent: () => import('./examples/easings/easings-example.component').then(m => m.EasingsExampleComponent)
  },
  {
    path: 'examples/timeline',
    loadComponent: () => import('./examples/timeline/timeline-example.component').then(m => m.TimelineExampleComponent)
  },
  {
    path: 'examples/whileinview',
    loadComponent: () => import('./examples/whileinview/whileinview-example.component').then(m => m.WhileinviewExampleComponent)
  },
  {
    path: 'examples/stagger',
    loadComponent: () => import('./examples/stagger/stagger-example.component').then(m => m.StaggerExampleComponent)
  },
  {
    path: 'examples/repeat',
    loadComponent: () => import('./examples/repeat/repeat-example.component').then(m => m.RepeatExampleComponent)
  },
  {
    path: 'examples/focus-tap',
    loadComponent: () => import('./examples/focus-tap/focus-tap-example.component').then(m => m.FocusTapExampleComponent)
  },
  {
    path: 'examples/delay',
    loadComponent: () => import('./examples/delay/delay-example.component').then(m => m.DelayExampleComponent)
  },
  {
    path: 'examples/spring',
    loadComponent: () => import('./examples/spring/spring-example.component').then(m => m.SpringExampleComponent)
  },
  {
    path: 'examples/presence',
    loadComponent: () => import('./examples/presence/presence-example.component').then(m => m.PresenceExampleComponent)
  },
  {
    path: 'examples/dynamic-list',
    loadComponent: () => import('./examples/dynamic-list/dynamic-list-example.component').then(m => m.DynamicListExampleComponent)
  },
  {
    path: 'examples/in-view',
    loadComponent: () => import('./examples/in-view/in-view-example.component').then(m => m.InViewExampleComponent)
  },
  {
    path: 'examples/showcase',
    loadComponent: () => import('./examples/showcase/showcase-example.component').then(m => m.ShowcaseExampleComponent)
  },
  {
    path: 'tutorials',
    loadComponent: () => import('./pages/tutorials/tutorials.component').then(m => m.TutorialsComponent)
  },
  {
    path: 'work',
    loadComponent: () => import('./pages/work/work.component').then(m => m.WorkComponent)
  },
    {
      path: 'blog',
      loadComponent: () => import('./pages/blog/blog.component').then(m => m.BlogComponent)
    },

    {
      path: 'flashcards',
      component: AppComponent
    },
    {
      path: 'timeline',
      loadComponent: () => import('./pages/timeline/timeline.component').then(m => m.TimelineComponent)
    },
    {
      path: 'punch',
      loadComponent: () => import('./pages/punch/punch.component').then(m => m.PunchComponent)
    },
    // Wildcard route to catch all routes
  {
    path: '**',
    redirectTo: ''
  }
];
