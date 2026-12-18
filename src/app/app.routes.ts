import { Routes } from '@angular/router';
import { animateLeave } from './examples/routing/route-guard';
import { studioCurtain } from './kit/templates/studio/studio-transition';
import { TEMPLATES } from './kit/templates.list';
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Framer Motion-style animations for Angular',
    data: { description: 'ngx-motion brings Framer Motion-style animation to Angular: springs, gestures, stagger, scroll and exit animations, declared in your templates. Angular 21+.' },
    loadComponent: () => import('./pages/landing/landing.component').then(m => m.LandingComponent)
  },
  {
    path: 'work',
    data: { noindex: true },
    loadComponent: () => import('./pages/work/work.component').then(m => m.WorkComponent)
  },
  {
    path: 'docs',
    title: 'Documentation',
    data: { description: 'How to install and use ngx-motion: declarative initial/animate/exit states, springs, gestures, stagger, scroll-triggered and exit animations for Angular 21+.' },
    loadComponent: () => import('./pages/docs/docs.component').then(m => m.DocsComponent)
  },
  {
    path: 'features',
    data: { noindex: true },
    loadComponent: () => import('./pages/features/features.component').then(m => m.FeaturesComponent)
  },
  {
    path: 'templates',
    title: 'Templates',
    data: { description: 'Free animated Angular page templates with full source, drop-in sections (heroes, pricing, FAQ, testimonials) and text-effect components.' },
    loadComponent: () => import('./pages/templates/templates.component').then(m => m.TemplatesComponent)
  },
  {
    path: 'templates/code/:id',
    title: r => `${TEMPLATES.find(t => t.id === r.paramMap.get('id'))?.title ?? 'Template'} template: source code`,
    data: { description: 'Complete source code for an animated Angular page template built with ngx-motion: every component, the design tokens and setup steps. Copy it or download it as a zip.' },
    loadComponent: () => import('./pages/templates/template-code.component').then(m => m.TemplateCodeComponent)
  },
  {
    path: 'templates/launch',
    title: 'Launch: SaaS landing template',
    data: { bare: true, description: 'Launch, an animated SaaS landing page template for Angular built with ngx-motion: masked hero reveal, bento features, pricing switch, testimonial marquee and FAQ.' },
    loadComponent: () => import('./kit/templates/launch/launch-template.component').then(m => m.LaunchTemplateComponent)
  },
  {
    path: 'templates/agent',
    title: 'Agent: AI product landing template',
    data: { bare: true, description: 'Agent, an AI product landing page template for Angular built with ngx-motion: a live chat demo, cursor-following light, magnetic buttons, 3D tilt cards, swipe-to-approve cards and a draggable carousel.' },
    loadComponent: () => import('./kit/templates/agent/agent-template.component').then(m => m.AgentTemplateComponent)
  },
  {
    path: 'templates/app',
    title: 'App: mobile app launch template',
    data: { bare: true, description: 'App, a mobile app launch page template for Angular built with ngx-motion: a phone with swipeable flashcards, a pinned scroll story whose phone turns as you scroll, a velocity marquee and a draggable screen tour.' },
    loadComponent: () => import('./kit/templates/app/app-template.component').then(m => m.AppTemplateComponent)
  },
  {
    path: 'templates/desk',
    title: 'Desk: playful portfolio template',
    data: { bare: true, description: 'Desk, a playful portfolio template for Angular built with ngx-motion: a desk of things you can drag and throw, scroll-driven horizontal work, tilt cards, a draggable quote carousel and a magnetic contact link.' },
    loadComponent: () => import('./kit/templates/desk/desk-template.component').then(m => m.DeskTemplateComponent)
  },
  {
    path: 'templates/board',
    title: 'Board: kanban template',
    data: { bare: true, description: 'Board, a kanban task board template for Angular built with ngx-motion: cards lift and tilt as you drag them, the others glide aside across columns, and they fly into place on release.' },
    loadComponent: () => import('./kit/templates/board/board-template.component').then(m => m.BoardTemplateComponent)
  },
  {
    path: 'templates/canvas',
    title: 'Canvas: infinite gallery template',
    data: { bare: true, description: 'Canvas, an infinite gallery template for Angular built with ngx-motion: an endless grid you pan in any direction, and works that fly from their tile into a detail view.' },
    loadComponent: () => import('./kit/templates/canvas/canvas-template.component').then(m => m.CanvasTemplateComponent)
  },
  {
    path: 'templates/album',
    title: 'Album: photo library template',
    data: { bare: true, description: 'Album, a photo library template for Angular built with ngx-motion: filters and grid sizes re-flow with layout animations, and photos grow out of the grid into a lightbox and fly back.' },
    loadComponent: () => import('./kit/templates/album/album-template.component').then(m => m.AlbumTemplateComponent)
  },
  {
    path: 'templates/dashboard',
    title: 'Pulse: analytics dashboard template',
    data: { bare: true, description: 'Pulse, an analytics dashboard template for Angular built with ngx-motion: numbers that count on springs, a chart whose line morphs point by point, lists that re-sort with layout animations, a live feed and a collapsible sidebar.' },
    loadComponent: () => import('./kit/templates/dashboard/dashboard-template.component').then(m => m.DashboardTemplateComponent)
  },
  {
    path: 'templates/shop',
    title: 'Shop: e-commerce template',
    data: { bare: true, ownTransitions: true, description: 'Shop, an e-commerce template for Angular built with ngx-motion: a catalog that re-flows as you filter, product images that carry over between pages, add to cart that flies to the cart, and a cart drawer.' },
    loadComponent: () => import('./kit/templates/shop/shop-shell.component').then(m => m.ShopShellComponent),
    children: [
      { path: '', loadComponent: () => import('./kit/templates/shop/shop-catalog.component').then(m => m.ShopCatalogComponent) },
      { path: 'p/:slug', loadComponent: () => import('./kit/templates/shop/shop-product.component').then(m => m.ShopProductComponent) },
    ]
  },
  {
    path: 'templates/studio',
    title: 'Studio: agency template',
    data: { bare: true, ownTransitions: true, description: 'Studio, a multi-page agency and portfolio template for Angular built with ngx-motion: curtain route transitions, project index with hover preview, case studies and an animated contact form.' },
    loadComponent: () => import('./kit/templates/studio/studio-shell.component').then(m => m.StudioShellComponent),
    children: [
      { path: '', canDeactivate: [studioCurtain], loadComponent: () => import('./kit/templates/studio/studio-home.component').then(m => m.StudioHomeComponent) },
      { path: 'work/:slug', canDeactivate: [studioCurtain], loadComponent: () => import('./kit/templates/studio/studio-project.component').then(m => m.StudioProjectComponent) },
      { path: 'about', canDeactivate: [studioCurtain], loadComponent: () => import('./kit/templates/studio/studio-about.component').then(m => m.StudioAboutComponent) },
      { path: 'contact', canDeactivate: [studioCurtain], loadComponent: () => import('./kit/templates/studio/studio-contact.component').then(m => m.StudioContactComponent) },
    ]
  },
  {
    path: 'examples',
    title: 'Examples',
    data: { description: 'Live examples of ngx-motion, the Framer Motion-style animation library for Angular: springs, stagger, gestures, in-view and exit animations.' },
    loadComponent: () => import('./pages/examples/examples.component').then(m => m.ExamplesComponent)
  },
  {
    path: 'examples/basic',
    title: 'Basic animation',
    data: { description: 'Fade, move and scale an element in Angular with ngx-motion: set [initial] and [animate] states on any element with the motionone directive.' },
    loadComponent: () => import('./examples/basic-animation/basic-animation-example.component').then(m => m.BasicAnimationExampleComponent)
  },
  {
    path: 'examples/hover',
    title: 'Hover animations',
    data: { description: "Spring-driven hover effects in Angular with ngx-motion's whileHover input: scale, lift, rotate and colour changes that animate back on leave." },
    loadComponent: () => import('./examples/hover/hover-example.component').then(m => m.HoverExampleComponent)
  },
  {
    path: 'examples/text-animation',
    title: 'Text animation',
    data: { description: 'Animate text letter by letter and word by word in Angular with ngx-motion, using staggered children and spring transitions.' },
    loadComponent: () => import('./examples/text-animation/text-animation-example.component').then(m => m.TextAnimationExampleComponent)
  },
  {
    path: 'examples/variants',
    title: 'Variants',
    data: { description: 'Reusable named animation states in Angular with ngx-motion variants: switch an element between states by name.' },
    loadComponent: () => import('./examples/variants/variants-example.component').then(m => m.VariantsExampleComponent)
  },
  {
    path: 'examples/easings',
    title: 'Easings',
    data: { description: 'Compare easing curves in Angular with ngx-motion: ease-in, ease-out, cubic-bezier arrays and spring physics side by side.' },
    loadComponent: () => import('./examples/easings/easings-example.component').then(m => m.EasingsExampleComponent)
  },
  {
    path: 'examples/timeline',
    title: 'Timeline animations',
    data: { description: 'Sequence multi-step animations on one element in Angular with the ngx-motion timeline input.' },
    loadComponent: () => import('./examples/timeline/timeline-example.component').then(m => m.TimelineExampleComponent)
  },
  {
    path: 'examples/whileinview',
    title: 'While in view',
    data: { description: "Animate elements in Angular while they are in the viewport with ngx-motion's whileInView input." },
    loadComponent: () => import('./examples/whileinview/whileinview-example.component').then(m => m.WhileinviewExampleComponent)
  },
  {
    path: 'examples/stagger',
    title: 'Stagger children',
    data: { description: 'Staggered list and grid animations in Angular with ngx-motion: staggerChildren, delayChildren and nested orchestration.' },
    loadComponent: () => import('./examples/stagger/stagger-example.component').then(m => m.StaggerExampleComponent)
  },
  {
    path: 'examples/repeat',
    title: 'Repeat and loop',
    data: { description: 'Infinite and repeating animations in Angular with ngx-motion: repeat, loop, reverse and mirror.' },
    loadComponent: () => import('./examples/repeat/repeat-example.component').then(m => m.RepeatExampleComponent)
  },
  {
    path: 'examples/focus-tap',
    title: 'Focus and tap',
    data: { description: "Press and focus feedback in Angular with ngx-motion's whileTap and whileFocus inputs." },
    loadComponent: () => import('./examples/focus-tap/focus-tap-example.component').then(m => m.FocusTapExampleComponent)
  },
  {
    path: 'examples/delay',
    title: 'Delay',
    data: { description: 'Control animation start times in Angular with ngx-motion delays and delayChildren.' },
    loadComponent: () => import('./examples/delay/delay-example.component').then(m => m.DelayExampleComponent)
  },
  {
    path: 'examples/spring',
    title: 'Spring animations',
    data: { description: 'Physics-based spring animations in Angular with ngx-motion: tune stiffness and damping for bounce and settle.' },
    loadComponent: () => import('./examples/spring/spring-example.component').then(m => m.SpringExampleComponent)
  },
  {
    path: 'examples/presence',
    title: 'Exit animations',
    data: { description: 'Animate elements out before Angular removes them, using ngx-motion *motionIf. Toggling back mid-exit animates them in again.' },
    loadComponent: () => import('./examples/presence/presence-example.component').then(m => m.PresenceExampleComponent)
  },
  {
    path: 'examples/presence-modes',
    title: 'Presence modes',
    data: { description: 'Swap content with exit and enter animations in Angular using ngx-motion *motionKey: wait, sync and popLayout modes, with lists that glide up as items leave.' },
    loadComponent: () => import('./examples/presence-modes/presence-modes-example.component').then(m => m.PresenceModesExampleComponent)
  },
  {
    path: 'examples/dynamic-list',
    title: 'Dynamic list',
    data: { description: 'Animate items in and out as an Angular @for list changes, with ngx-motion enter and exit animations.' },
    loadComponent: () => import('./examples/dynamic-list/dynamic-list-example.component').then(m => m.DynamicListExampleComponent)
  },
  {
    path: 'examples/in-view',
    title: 'Scroll-triggered animation',
    data: { description: 'Play animations when elements scroll into view in Angular with ngx-motion runInView: once, or every time they re-enter.' },
    loadComponent: () => import('./examples/in-view/in-view-example.component').then(m => m.InViewExampleComponent)
  },
  {
    path: 'examples/scroll',
    title: 'Scroll-linked animation',
    data: { description: 'Scroll-linked animation in Angular with ngx-motion motionScroll: progress bars, parallax and pinned sections driven by scroll position.' },
    loadComponent: () => import('./examples/scroll/scroll-example.component').then(m => m.ScrollExampleComponent)
  },
  {
    path: 'examples/pointer',
    title: 'Magnetic, tilt and cursor follow',
    data: { description: 'Pointer-driven animation in Angular with ngx-motion: magnetic buttons, 3D tilt cards with glare, and elements that follow the cursor on a spring.' },
    loadComponent: () => import('./examples/pointer/pointer-example.component').then(m => m.PointerExampleComponent)
  },
  {
    path: 'examples/drag',
    title: 'Drag',
    data: { description: 'Drag in Angular with ngx-motion motionDrag: constraints, elastic edges, momentum and snap points for carousels and sliders.' },
    loadComponent: () => import('./examples/drag/drag-example.component').then(m => m.DragExampleComponent)
  },
  {
    path: 'examples/gestures',
    title: 'Pan & Swipe',
    data: { description: 'Pan and swipe gestures in Angular with ngx-motion motionPan: offset, delta and velocity events, whilePan styles and swipe directions.' },
    loadComponent: () => import('./examples/gestures/gestures-example.component').then(m => m.GesturesExampleComponent)
  },
  {
    path: 'examples/reorder',
    title: 'Reorder',
    data: { description: 'Drag-to-reorder lists in Angular with ngx-motion: two-way bound order, items that glide into place, variable sizes and keyboard support.' },
    loadComponent: () => import('./examples/reorder/reorder-example.component').then(m => m.ReorderExampleComponent)
  },
  {
    path: 'examples/layout',
    title: 'Layout',
    data: { description: 'Layout animations in Angular with ngx-motion: motionLayout glides elements to their new place after any layout change, and motionLayoutId makes shared-element transitions like sliding tab pills.' },
    loadComponent: () => import('./examples/layout/layout-example.component').then(m => m.LayoutExampleComponent)
  },
  {
    path: 'examples/values',
    title: 'Motion Values',
    data: { description: 'Motion values as Angular signals with ngx-motion: map one value to many styles, smooth it with a spring, measure its speed or the scroll, and bind it to styles without change detection.' },
    loadComponent: () => import('./examples/values/values-example.component').then(m => m.ValuesExampleComponent)
  },
  {
    path: 'examples/draw',
    title: 'Line Drawing',
    data: { description: 'SVG line drawing in Angular with ngx-motion: animate pathLength on any SVG shape when it scrolls into view, staggered, as you scroll, or driven by a value on a spring, and when plain CSS is enough.' },
    loadComponent: () => import('./examples/draw/draw-example.component').then(m => m.DrawExampleComponent)
  },
  {
    path: 'examples/animate-code',
    title: 'Animate from Code',
    data: { description: 'Animate from TypeScript in Angular with ngx-motion: injectAnimate runs sequences, staggers and number animations from click handlers and after requests, scoped to the component and cleaned up on destroy.' },
    loadComponent: () => import('./examples/animate-code/animate-code-example.component').then(m => m.AnimateCodeExampleComponent)
  },
  {
    path: 'examples/routing',
    title: 'Route transitions: elements',
    data: { mode: 'elements', description: 'Animated route transitions in Angular with ngx-motion: a canDeactivate guard staggers each page\'s elements out before the router swaps it, and the next page\'s elements stagger in.' },
    loadComponent: () => import('./examples/routing/routing-example.component').then(m => m.RoutingExampleComponent),
    children: [
      { path: '', redirectTo: 'overview', pathMatch: 'full' },
      { path: 'overview', canDeactivate: [animateLeave], loadComponent: () => import('./examples/routing/routing-pages').then(m => m.RoutingOverviewPage) },
      { path: 'activity', canDeactivate: [animateLeave], loadComponent: () => import('./examples/routing/routing-pages').then(m => m.RoutingActivityPage) },
      { path: 'settings', canDeactivate: [animateLeave], loadComponent: () => import('./examples/routing/routing-pages').then(m => m.RoutingSettingsPage) },
    ]
  },
  {
    path: 'examples/routing-page',
    title: 'Route transitions: page',
    data: { mode: 'page', description: 'Page transitions in Angular with ngx-motion: a canDeactivate guard holds navigation while the page container animates out under a cover panel, the router swaps routes, then the new page is revealed and its elements stagger in.' },
    loadComponent: () => import('./examples/routing/routing-example.component').then(m => m.RoutingExampleComponent),
    children: [
      { path: '', redirectTo: 'overview', pathMatch: 'full' },
      { path: 'overview', canDeactivate: [animateLeave], loadComponent: () => import('./examples/routing/routing-pages').then(m => m.RoutingOverviewPage) },
      { path: 'activity', canDeactivate: [animateLeave], loadComponent: () => import('./examples/routing/routing-pages').then(m => m.RoutingActivityPage) },
      { path: 'settings', canDeactivate: [animateLeave], loadComponent: () => import('./examples/routing/routing-pages').then(m => m.RoutingSettingsPage) },
    ]
  },
  {
    path: 'examples/showcase',
    title: 'Showcase',
    data: { description: 'One scene combining everything ngx-motion does in Angular: nested stagger, per-letter springs, hover and tap gestures, animated selection and exit-then-replay.' },
    loadComponent: () => import('./examples/showcase/showcase-example.component').then(m => m.ShowcaseExampleComponent)
  },
  {
    path: 'tutorials',
    data: { noindex: true },
    loadComponent: () => import('./pages/tutorials/tutorials.component').then(m => m.TutorialsComponent)
  },
  {
    path: 'work',
    data: { noindex: true },
    loadComponent: () => import('./pages/work/work.component').then(m => m.WorkComponent)
  },
    {
      path: 'blog',
      data: { noindex: true },
      loadComponent: () => import('./pages/blog/blog.component').then(m => m.BlogComponent)
    },
    {
      path: 'timeline',
      data: { noindex: true },
      loadComponent: () => import('./pages/timeline/timeline.component').then(m => m.TimelineComponent)
    },
    {
      path: 'punch',
      data: { noindex: true },
      loadComponent: () => import('./pages/punch/punch.component').then(m => m.PunchComponent)
    },
    // Wildcard route to catch all routes
  {
    path: '**',
    redirectTo: ''
  }
];
